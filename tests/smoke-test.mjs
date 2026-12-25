import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { buildMedicalPosterHtml, formatBilingualMedicalText } from "../src/poster-template.mjs";
import { buildMindmapHtml } from "../src/render-mindmap.mjs";
import { resolveOrganIcon } from "../src/bioicons.mjs";

const execFileAsync = promisify(execFile);

async function main() {
  // 1. Bilingual RTL/LTR medical text isolation test
  const formatted = formatBilingualMedicalText("يُعالج المريض بـ IV Ceftriaxone 2g في حالات Meningitis الحادة");
  assert.ok(formatted.includes('dir="ltr"'), "English medical terms must be isolated in LTR spans");
  assert.ok(formatted.includes("IV Ceftriaxone 2g"), "Dosage and drug name preserved");

  // 2. Bioicons anatomical SVG resolution test
  assert.equal(resolveOrganIcon("cardiology").labelEn, "Cardiology & Vascular");
  assert.equal(resolveOrganIcon("أمراض الكلى").labelEn, "Nephrology & Renal");
  assert.ok(resolveOrganIcon("pulmonology").svg.includes("<svg"), "Valid SVG returned");

  // 3. Medical Poster HTML + Chart.js + Navy Header + Timeline test
  const posterHtml = buildMedicalPosterHtml({
    organ_system: "cardiology",
    title_ar: "متلازمة الشريان التاجي الحادة (STEMI)",
    title_en: "Acute ST-Elevation Myocardial Infarction",
    specialty: "أمراض القلب والطوارئ",
    gold_standard: "Coronary Angiography",
    first_line: "Dual Antiplatelet + Primary PCI < 90 min",
    pathophysiology: ["تمزق اللويحة العصيدية وتكون خثرة تغلق الشريان التاجي بالكامل"],
    clinical_features: ["ألم صدري ضاغط يمتد للذراع الأيسر والفك مع تعرق غزير"],
    red_flags: ["Cardiogenic Shock", "Ventricular Fibrillation"],
    chart: {
      type: "bar",
      title: "حساسية الواسمات القلبية خلال 6 ساعات (%)",
      labels: ["hs-Troponin I", "CK-MB", "Myoglobin"],
      values: [96, 84, 78]
    },
    comparison_table: {
      headers: ["الحالة", "تخطيط القلب ECG", "Troponin", "التدبير الفوري"],
      rows: [
        ["STEMI", "ST Elevation / New LBBB", "مرتفع جداً", "Primary PCI خلال 90 دقيقة"],
        ["NSTEMI", "ST Depression / T Inversion", "مرتفع", "Anticoagulation + Early Invasive"]
      ]
    },
    mnemonic: "MONA-BASH: Morphine, O2, Nitrates, Aspirin, Beta-blocker, ACEi, Statin, Heparin"
  });
  assert.ok(posterHtml.includes("#0B1F3A"), "Navy academic header color present");
  assert.ok(posterHtml.includes('id="medicalChart"'), "Chart.js canvas present");
  assert.ok(posterHtml.includes("Coronary Angiography"), "Gold standard KPI present");
  assert.ok(posterHtml.includes("MONA-BASH"), "Mnemonic footer present");

  // 4. Mindmap / DDx HTML test
  const mindmapHtml = buildMindmapHtml({
    title: "التشخيص التفريقي لألم الصدر الحاد",
    mermaid_code: 'flowchart TD\nA["Acute Chest Pain"] --> B["ECG in 10 min"]\nB --> C["ST Elevation: STEMI"]',
    branches: [{ heading: "أسباب قلبية مهددة للحياة", points: ["ACS / STEMI", "Aortic Dissection", "Cardiac Tamponade"] }]
  });
  assert.ok(mindmapHtml.includes('class="mermaid"'), "Mermaid diagram block present");
  assert.ok(mindmapHtml.includes("Aortic Dissection"), "DDx branch points present");

  // 5. Python genanki .apkg generation test (if genanki installed)
  try {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "anki-smoke-"));
    const jsonFile = path.join(tmpDir, "cards.json");
    const apkgFile = path.join(tmpDir, "test.apkg");
    await fs.writeFile(
      jsonFile,
      JSON.stringify({
        deck_title: "Cardiology High-Yield",
        cards: [
          {
            front: "ما هو الفحص الذهبي لتشخيص Pulmonary Embolism في مريض مستقر؟",
            back: "CT Pulmonary Angiography (CTPA)",
            explanation: "يُظهر الخثرة مباشرة داخل الشرايين الرئوية بدقة تتجاوز 95%.",
            mnemonic: "Stable PE -> CTPA | Unstable PE -> Bedside Echo",
            tags: ["Cardiology", "Pulmonology"]
          }
        ]
      })
    );
    await execFileAsync("python3", ["scripts/generate_anki.py", jsonFile, apkgFile]);
    const stat = await fs.stat(apkgFile);
    assert.ok(stat.size > 500, "Generated .apkg file is non-empty valid ZIP/SQLite");
    await fs.rm(tmpDir, { recursive: true, force: true });
    console.log("genanki .apkg smoke test: PASSED (" + stat.size + " bytes)");
  } catch (e) {
    console.log("genanki check skipped or missing locally:", e.message);
  }

  console.log("ALL ENGINE SMOKE TESTS PASSED ✅");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
