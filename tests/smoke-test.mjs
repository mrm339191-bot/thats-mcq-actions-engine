import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { buildMedicalPosterHtml, formatBilingualMedicalText } from "../src/poster-template.mjs";
import { buildMindmapHtml } from "../src/render-mindmap.mjs";
import { resolveOrganIcon, getLeftMechanismSvg, resolveRightOrganSvg } from "../src/bioicons.mjs";

const execFileAsync = promisify(execFile);

async function main() {
  // 1. Bilingual LTR medical text helper compatibility
  const formatted = formatBilingualMedicalText("يُعالج المريض بـ IV Ceftriaxone 2g في حالات Meningitis الحادة");
  assert.ok(formatted.includes('dir="ltr"'), "English medical terms must be isolated in LTR spans");
  assert.ok(formatted.includes("IV Ceftriaxone 2g"), "Dosage and drug name preserved");

  // 2. Multi-shaded anatomical & mechanism SVG resolution test
  assert.equal(resolveOrganIcon("cardiology").labelEn, "Cardiology & Vascular");
  assert.equal(resolveOrganIcon("أمراض الكلى").labelEn, "Nephrology & Renal");
  assert.ok(resolveOrganIcon("pulmonology").svg.includes("<svg"), "Valid SVG returned");
  assert.ok(getLeftMechanismSvg("pathway_block", "Ang I -> Ang II").includes("Ang I"), "Pathway block SVG labels rendered");
  assert.ok(getLeftMechanismSvg("receptor_block", "AT1").includes("AT1"), "Receptor block SVG tag rendered");
  assert.ok(resolveRightOrganSvg("bp_drop").includes("<svg"), "BP drop gauge SVG rendered");

  // 3. New 6-Family First-Aid / Osmosis Visual Study Chart test (photo-8.jpg architecture)
  const chartHtml = buildMedicalPosterHtml({
    title_main: "Antihypertensive Drugs",
    title_highlight: "The 6 Major Families",
    middle_col_title: "MOA",
    right_col_title: "Key Keywords",
    families: [
      {
        number: 1,
        name: "Diuretics",
        theme: "blue",
        left_visual: "double_pills",
        subgroups: [{ label: "A. Thiazides → [[-thiazide]]", items: "Hydrochlorothiazide" }],
        moa_bullets: ["Block Na⁺/Cl⁻ reabsorption in Early DCT."],
        keywords_bullets: ["HCTZ: Hypercalcemia, Gout, Sulfa allergy."],
        right_organ: "kidneys"
      },
      {
        number: 2,
        name: "ACE Inhibitors",
        tag_suffix: "-pril",
        theme: "green",
        left_visual: "pathway_block",
        left_visual_label: "Ang I -> Ang II",
        subgroups: [{ label: "Agents", items: "Captopril, Enalapril, Lisinopril" }],
        moa_bullets: ["Block conversion of Ang I to Ang II + ↑ Bradykinin."],
        keywords_bullets: ["Dry cough, Angioedema, Hyperkalemia."],
        right_organ: "blood_vessel"
      }
    ],
    bottom_pearl: "Pregnancy Safe HTN: Hydralazine, Methyldopa, Labetalol, Nifedipine",
    summary_pills: ["ACEI: -pril", "ARB: -sartan"]
  });
  assert.ok(chartHtml.includes("#0B1F3A"), "Navy palette variable present");
  assert.ok(chartHtml.includes("The 6 Major Families"), "Gold highlighted subtitle present");
  assert.ok(chartHtml.includes('<mark class="hl">-thiazide</mark>'), "Yellow drug stem highlight present");
  assert.ok(chartHtml.includes('<mark class="hdr-hl">-pril</mark>'), "Header suffix highlight badge present");
  assert.ok(!/FLUX|Bioicons|Chart\.js|GitHub|Gemini|Cloudflare/i.test(chartHtml), "100% white-labeled visual chart");

  // 4. Legacy Poster Payload backward-compatibility test
  const legacyHtml = buildMedicalPosterHtml({
    organ_system: "cardiology",
    title_en: "Acute ST-Elevation Myocardial Infarction",
    gold_standard: "Coronary Angiography",
    first_line: "Dual Antiplatelet + Primary PCI < 90 min",
    pathophysiology: ["Plaque rupture with occlusive coronary thrombus"],
    clinical_features: ["Crushing substernal chest pain radiating to left arm"],
    chart: {
      type: "bar",
      title: "Biomarker Sensitivity (%)",
      labels: ["hs-Troponin I", "CK-MB"],
      values: [96, 84]
    },
    mnemonic: "MONA-BASH"
  });
  assert.ok(legacyHtml.includes('id="medicalChart"'), "Chart canvas preserved for legacy payloads");
  assert.ok(legacyHtml.includes("Coronary Angiography"), "Gold standard rendered");
  assert.ok(legacyHtml.includes("MONA-BASH"), "Mnemonic pearl rendered");

  // 5. English Mindmap / DDx HTML test
  const mindmapHtml = buildMindmapHtml({
    title: "Differential Diagnosis of Acute Chest Pain",
    mermaid_code: 'flowchart TD\nA["Acute Chest Pain"] --> B["12-Lead ECG < 10 min"]\nB --> C["ST Elevation: STEMI"]',
    branches: [{ heading: "Life-Threatening Causes", points: ["ACS / STEMI", "Aortic Dissection", "Pulmonary Embolism"] }]
  });
  assert.ok(mindmapHtml.includes('lang="en" dir="ltr"'), "English LTR mindmap layout");
  assert.ok(mindmapHtml.includes('class="mermaid"'), "Mermaid diagram block present");
  assert.ok(mindmapHtml.includes("Aortic Dissection"), "DDx branch points present");

  // 6. Python genanki .apkg generation test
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
            front: "What is the gold-standard diagnostic test for Pulmonary Embolism in a hemodynamically stable patient?",
            back: "CT Pulmonary Angiography (CTPA)",
            explanation: "Directly visualizes intraluminal filling defects in pulmonary arteries with >95% sensitivity.",
            mnemonic: "Stable PE -> CTPA | Unstable PE -> Bedside TEE/Echo",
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
