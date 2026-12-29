import {
  HEADER_HEART_ECG_SVG,
  HEADER_BP_GAUGE_SVG,
  getLeftMechanismSvg,
  resolveRightOrganSvg,
  resolveOrganIcon
} from "./bioicons.mjs";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Preserved export for bilingual LTR run isolation compatibility.
 */
export function formatBilingualMedicalText(rawText) {
  const safe = escapeHtml(String(rawText ?? "").trim());
  if (!safe) return "";
  const hasArabic = /[\u0600-\u06FF]/.test(safe);
  if (!hasArabic) return `<span dir="ltr" class="ltr-block">${safe}</span>`;
  return safe.replace(
    /([A-Za-z][A-Za-z0-9_+/%.,:;()\- ]*[A-Za-z0-9)%+])/g,
    '<span class="ltr-run" dir="ltr">$1</span>'
  );
}

/**
 * Formats rich inline medical English text:
 * - Converts `[[term]]` or explicit `highlightTerm` into yellow highlighter `<mark class="hl">...</mark>`
 * - Auto-highlights drug stem suffixes like `-> -thiazide`, `-> -dipine`, `-> -olol`
 * - Bolds `Lead Term:` at the start of bullets
 */
function formatMedicalRichHtml(rawText, highlightTerm = "", boldLead = false) {
  let text = escapeHtml(String(rawText ?? "").trim());
  if (!text) return "";

  // Explicit [[highlight]] markers from structured LLM output
  text = text.replace(/\[\[([^\]]{1,42})\]\]/g, '<mark class="hl">$1</mark>');

  // Explicit highlightTerm if provided and not yet highlighted
  const cleanHl = escapeHtml(String(highlightTerm || "").trim());
  if (cleanHl && !text.includes('<mark class="hl">') && text.includes(cleanHl)) {
    text = text.replace(cleanHl, `<mark class="hl">${cleanHl}</mark>`);
  }

  // Auto-highlight stem suffixes after arrows (e.g. `→ -thiazide` or `-> -olol`)
  text = text
    .replace(/\s*-&gt;\s*/g, " → ")
    .replace(/(→\s*)(-[a-zA-Z0-9]{3,14})\b/g, '$1<mark class="hl">$2</mark>');

  if (boldLead && !text.startsWith("<strong>")) {
    text = text.replace(/^([^:]{2,42}:)\s+/, "<strong>$1</strong> ");
  }

  return text;
}

const BAND_THEMES = [
  { key: "blue", header: "#0E4D8A", border: "#185A9D", bg: "#EAF4FC", subDivider: "#BDD8F1" },
  { key: "green", header: "#0F5E36", border: "#186A3B", bg: "#ECF8F0", subDivider: "#BCE3C8" },
  { key: "purple", header: "#411E72", border: "#512888", bg: "#F3EFFB", subDivider: "#D7C8F0" },
  { key: "teal", header: "#0A626A", border: "#0E747E", bg: "#E9F7F8", subDivider: "#B8E3E6" },
  { key: "emerald", header: "#145A32", border: "#1D6F40", bg: "#EEF8EF", subDivider: "#C1E4C7" },
  { key: "plum", header: "#4C216E", border: "#5E2B85", bg: "#F5EFFA", subDivider: "#DBC7EE" }
];

function resolveBandTheme(themeName, index) {
  const found = BAND_THEMES.find((t) => t.key === String(themeName || "").toLowerCase());
  return found || BAND_THEMES[index % BAND_THEMES.length];
}

/**
 * Converts legacy poster payloads (when `payload.families` is absent) into crisp
 * 4-band visual chart rows so both new and legacy callers render in the `photo-8.jpg` style.
 */
function buildFallbackFamiliesFromLegacy(payload = {}) {
  const families = [];

  families.push({
    number: 1,
    name: "Core Classification & Diagnostic Gold Standard",
    tag_suffix: payload.gold_standard ? String(payload.gold_standard).slice(0, 26) : "",
    theme: "blue",
    left_visual: "double_pills",
    subgroups: [
      {
        label: "A. Gold Standard Test",
        highlight: payload.gold_standard || "",
        items: payload.gold_standard || "Definitive diagnostic confirmation"
      },
      {
        label: "B. First-Line Therapy",
        highlight: "",
        items: payload.first_line || "Evidence-based primary regimen"
      }
    ],
    moa_bullets: Array.isArray(payload.pathophysiology) && payload.pathophysiology.length
      ? payload.pathophysiology.slice(0, 3)
      : ["Primary pathophysiological cascade and cellular mechanism."],
    keywords_bullets: Array.isArray(payload.clinical_features) && payload.clinical_features.length
      ? payload.clinical_features.slice(0, 3)
      : ["Classic clinical presentation and physical examination hallmarks."],
    right_organ: payload.organ_system || "heart"
  });

  if (Array.isArray(payload.comparison_table?.rows) && payload.comparison_table.rows.length) {
    payload.comparison_table.rows.slice(0, 3).forEach((row, idx) => {
      const cells = Array.isArray(row) ? row : [];
      families.push({
        number: families.length + 1,
        name: String(cells[0] || `Clinical Category ${idx + 2}`),
        tag_suffix: "",
        theme: BAND_THEMES[(idx + 1) % BAND_THEMES.length].key,
        left_visual: idx === 0 ? "pathway_block" : idx === 1 ? "receptor_block" : "single_caplet",
        left_visual_label: String(cells[0] || "RX").slice(0, 8),
        subgroups: [
          {
            label: "A. Key Feature",
            items: String(cells[1] || "Characteristic finding")
          }
        ],
        moa_bullets: [String(cells[2] || "Diagnostic / mechanistic criterion")],
        keywords_bullets: [
          String(cells[3] || "Immediate clinical management"),
          ...(idx === 0 && Array.isArray(payload.red_flags) ? payload.red_flags.slice(0, 2) : [])
        ],
        right_organ: idx % 2 === 0 ? "blood_vessel" : payload.organ_system || "kidneys"
      });
    });
  }

  return families;
}

function renderFamilyBand(band, idx, middleColTitle, rightColTitle) {
  const theme = resolveBandTheme(band.theme, idx);
  const num = band.number || idx + 1;
  const bandName = escapeHtml(band.name || `Category ${num}`);
  const tagSuffix = String(band.tag_suffix || "").trim();

  const subgroups = Array.isArray(band.subgroups) ? band.subgroups.slice(0, 4) : [];
  const leftBullets = Array.isArray(band.left_bullets) ? band.left_bullets.slice(0, 4) : [];
  const isMultiGridLeft = subgroups.length >= 3 && !band.left_visual_force;

  const leftSvg = isMultiGridLeft
    ? ""
    : getLeftMechanismSvg(band.left_visual || "double_pills", band.left_visual_label || tagSuffix || "");

  let leftBodyInner = "";
  if (isMultiGridLeft) {
    leftBodyInner = `<div class="sub-multi-grid">
      ${subgroups
        .map(
          (sg) => `<div class="sub-multi-cell">
            <div class="sg-title">${formatMedicalRichHtml(sg.label, sg.highlight || "", false)}</div>
            <div class="sg-items">${formatMedicalRichHtml(sg.items, "", false)}</div>
          </div>`
        )
        .join("")}
    </div>`;
  } else if (subgroups.length > 0) {
    leftBodyInner = `<div class="left-split">
      <div class="subgroups-stack" style="--sub-div: ${theme.subDivider};">
        ${subgroups
          .map(
            (sg) => `<div class="sg-block">
              <div class="sg-title">${formatMedicalRichHtml(sg.label, sg.highlight || "", false)}</div>
              ${sg.items ? `<div class="sg-items">${formatMedicalRichHtml(sg.items, "", false)}</div>` : ""}
            </div>`
          )
          .join("")}
      </div>
      ${leftSvg ? `<div class="left-art">${leftSvg}</div>` : ""}
    </div>`;
  } else {
    const items = leftBullets.length ? leftBullets : [band.summary || bandName];
    leftBodyInner = `<div class="left-split">
      <ul class="red-bullets">
        ${items.map((b) => `<li>${formatMedicalRichHtml(b, "", true)}</li>`).join("")}
      </ul>
      ${leftSvg ? `<div class="left-art">${leftSvg}</div>` : ""}
    </div>`;
  }

  const moaList = Array.isArray(band.moa_bullets) && band.moa_bullets.length
    ? band.moa_bullets.slice(0, 4)
    : [band.moa || "Core clinical mechanism of action."];
  const moaInner =
    moaList.length === 1
      ? `<div class="moa-single">${formatMedicalRichHtml(moaList[0], "", false)}</div>`
      : `<ul class="red-bullets moa-list">
          ${moaList.map((m) => `<li>${formatMedicalRichHtml(m, "", true)}</li>`).join("")}
        </ul>`;

  const kwList = Array.isArray(band.keywords_bullets) && band.keywords_bullets.length
    ? band.keywords_bullets.slice(0, 5)
    : ["High-yield clinical indications, pearls, and adverse effects."];
  const rightOrganSvg = resolveRightOrganSvg(band.right_organ || "heart");

  const gridCols = isMultiGridLeft ? "1.82fr 0.88fr 1.48fr" : "1.52fr 0.90fr 1.72fr";

  return `<section class="family-row" style="grid-template-columns: ${gridCols}; --hdr: ${theme.header}; --bdr: ${theme.border}; --bg: ${theme.bg};">
    <!-- Column 1: Family / Subtypes / Agents -->
    <div class="col-card">
      <div class="col-hdr col-hdr-left">
        <span class="band-title-txt">${num}. ${bandName}</span>
        ${tagSuffix ? `<span class="hdr-sep">—</span> <mark class="hdr-hl">${escapeHtml(tagSuffix)}</mark>` : ""}
      </div>
      <div class="col-body">
        ${leftBodyInner}
      </div>
    </div>

    <!-- Column 2: MOA / Pathophysiology -->
    <div class="col-card">
      <div class="col-hdr col-hdr-center">${escapeHtml(band.moa_heading || middleColTitle)}</div>
      <div class="col-body col-body-moa">
        ${moaInner}
      </div>
    </div>

    <!-- Column 3: Key Keywords / Clinical Pearls + 3D Organ SVG -->
    <div class="col-card">
      <div class="col-hdr col-hdr-center">${escapeHtml(band.keywords_heading || rightColTitle)}</div>
      <div class="col-body col-body-kw">
        <ul class="red-bullets kw-list">
          ${kwList.map((k) => `<li>${formatMedicalRichHtml(k, "", true)}</li>`).join("")}
        </ul>
        <div class="right-organ-art">${rightOrganSvg}</div>
      </div>
    </div>
  </section>`;
}

export function buildMedicalPosterHtml(payload = {}, { chartJsInlineCode = "" } = {}) {
  const organ = resolveOrganIcon(payload.organ_system || payload.specialty || "");

  const mainTitle =
    payload.title_main ||
    payload.title_en ||
    payload.title ||
    payload.title_ar ||
    "High-Yield Medical Visual Chart";

  const families =
    Array.isArray(payload.families) && payload.families.length >= 2
      ? payload.families.slice(0, 6)
      : buildFallbackFamiliesFromLegacy(payload);

  const highlightSubtitle =
    payload.title_highlight ||
    payload.subtitle_highlight ||
    (Array.isArray(payload.families) && payload.families.length
      ? `The ${families.length} Major Families`
      : payload.specialty || organ.labelEn);

  const middleColTitle = payload.middle_col_title || "MOA";
  const rightColTitle = payload.right_col_title || "Key Keywords";

  const bottomPearl =
    payload.bottom_pearl ||
    payload.mnemonic ||
    (Array.isArray(payload.exam_pearls) && payload.exam_pearls[0]) ||
    "High-Yield Exam Rule: Match mechanism of action directly to hemodynamic compensation & contraindications.";

  const summaryPills =
    Array.isArray(payload.summary_pills) && payload.summary_pills.length
      ? payload.summary_pills.slice(0, 4)
      : [
          payload.gold_standard ? `Gold: ${String(payload.gold_standard).slice(0, 22)}` : "USMLE High-Yield",
          payload.first_line ? `1st-Line: ${String(payload.first_line).slice(0, 22)}` : "First-Line Pearls",
          "Red Flags & Toxicity"
        ];

  const hasChartData =
    payload.chart &&
    Array.isArray(payload.chart.labels) &&
    Array.isArray(payload.chart.values) &&
    payload.chart.labels.length >= 2;

  const chartConfigJson = hasChartData
    ? JSON.stringify({
        type: ["bar", "line", "doughnut"].includes(payload.chart.type) ? payload.chart.type : "bar",
        labels: payload.chart.labels.slice(0, 6).map((l) => String(l).slice(0, 32)),
        values: payload.chart.values.slice(0, 6).map((v) => Number(v) || 0),
        datasetLabel: payload.chart.dataset_label || "%"
      })
    : "null";

  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(mainTitle)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800;900&family=IBM+Plex+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --navy-core: #0B1F3A;
      --navy-deep: #061539;
      --gold-hl: #FACC15;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1460px;
      background: #FFFFFF;
      color: #0F172A;
      font-family: "Inter", "IBM Plex Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      -webkit-font-smoothing: antialiased;
      padding: 0;
    }
    .poster-frame {
      width: 100%;
      background: #FFFFFF;
      padding: 14px 18px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    /* Top Medical Banner Header (Matches photo-8.jpg) */
    .top-banner {
      background: linear-gradient(180deg, #071B4B 0%, #0D2D6E 52%, #061539 100%);
      border: 2.5px solid #2A5CA8;
      border-radius: 18px;
      padding: 8px 20px;
      display: grid;
      grid-template-columns: 182px 1fr 112px;
      align-items: center;
      gap: 12px;
      box-shadow: 0 5px 16px rgba(6, 21, 57, 0.20), inset 0 1px 0 rgba(255, 255, 255, 0.25);
      position: relative;
      overflow: hidden;
    }
    .banner-left-icon svg {
      width: 176px;
      height: 78px;
      display: block;
    }
    .banner-title-wrap {
      text-align: center;
      line-height: 1.16;
      padding: 4px 6px;
    }
    .banner-title {
      font-size: 35px;
      font-weight: 900;
      color: #FFFFFF;
      letter-spacing: -0.02em;
      text-shadow: 0 2px 6px rgba(0, 0, 0, 0.38);
    }
    .banner-title .gold {
      color: #FACC15;
    }
    .banner-right-icon {
      display: flex;
      justify-content: flex-end;
      align-items: center;
    }
    .banner-right-icon svg {
      width: 106px;
      height: 84px;
      display: block;
    }

    /* Horizontal Family Row (3 Rounded Sub-Cards Side-by-Side) */
    .family-row {
      display: grid;
      gap: 8px;
      align-items: stretch;
    }
    .col-card {
      border: 2.2px solid var(--bdr);
      border-radius: 14px;
      background: var(--bg);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);
    }
    .col-hdr {
      background: var(--hdr);
      color: #FFFFFF;
      padding: 7px 14px;
      font-weight: 800;
      line-height: 1.2;
      border-bottom: 1.5px solid var(--bdr);
    }
    .col-hdr-left {
      font-size: 22px;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 7px;
    }
    .col-hdr-center {
      font-size: 20px;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .hdr-sep {
      color: #CBD5E1;
      font-weight: 700;
    }
    mark.hdr-hl {
      background: #FACC15;
      color: #0F172A;
      padding: 1px 8px;
      border-radius: 6px;
      font-weight: 900;
      font-size: 19px;
    }
    mark.hl {
      background: #FDE047;
      color: #111827;
      padding: 1px 6px;
      border-radius: 4px;
      font-weight: 800;
      box-shadow: 0 1px 0 rgba(161, 98, 7, 0.25);
    }

    .col-body {
      padding: 10px 13px;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    /* Left Column Internal Splits */
    .left-split {
      display: grid;
      grid-template-columns: 1fr 96px;
      align-items: center;
      gap: 8px;
      height: 100%;
    }
    .left-art {
      width: 94px;
      height: 94px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .left-art svg {
      width: 100%;
      height: 100%;
    }
    .subgroups-stack {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .sg-block + .sg-block {
      border-top: 1.5px solid var(--sub-div, #CBD5E1);
      padding-top: 7px;
    }
    .sg-title {
      font-size: 16.5px;
      font-weight: 800;
      color: #0F172A;
      line-height: 1.28;
    }
    .sg-items {
      font-size: 15px;
      font-weight: 600;
      color: #1E293B;
      line-height: 1.32;
      margin-top: 2px;
      padding-left: 14px;
    }

    /* Multi-column subgrid for dense 3-4 subgroup categories (like Row 5 Sympatholytics) */
    .sub-multi-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px 10px;
      height: 100%;
    }
    .sub-multi-cell {
      background: rgba(255, 255, 255, 0.55);
      border: 1px solid rgba(15, 23, 42, 0.12);
      border-radius: 9px;
      padding: 7px 9px;
    }
    .sub-multi-cell .sg-title { font-size: 15.2px; }
    .sub-multi-cell .sg-items { font-size: 14px; padding-left: 6px; }

    /* Middle Column (MOA / Pathophysiology) */
    .col-body-moa {
      background: rgba(255, 255, 255, 0.62);
    }
    .moa-single {
      font-size: 17.5px;
      font-weight: 800;
      color: #0F172A;
      line-height: 1.34;
      padding: 2px 4px;
    }

    /* Right Column (Key Keywords + Anatomical Organ Illustration) */
    .col-body-kw {
      display: grid;
      grid-template-columns: 1fr 106px;
      align-items: center;
      gap: 8px;
      background: rgba(255, 255, 255, 0.48);
    }
    .right-organ-art {
      width: 104px;
      height: 104px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .right-organ-art svg {
      width: 100%;
      height: 100%;
    }

    /* Red-dot High-Yield Bullet Lists */
    ul.red-bullets {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    ul.red-bullets li {
      position: relative;
      padding-left: 16px;
      font-size: 14.8px;
      font-weight: 600;
      color: #111827;
      line-height: 1.32;
    }
    ul.red-bullets li::before {
      content: "";
      position: absolute;
      left: 1px;
      top: 6px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #DC2626;
    }
    ul.red-bullets li strong {
      font-weight: 800;
      color: #0F172A;
    }
    ul.moa-list li {
      font-size: 14.6px;
    }

    /* Bottom Exam Pearl & Summary Pill Strip (Matches photo-8.jpg) */
    .bottom-strip-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      margin-top: 2px;
    }
    .bottom-pearl-bar {
      background: #FCF4D4;
      border: 2px solid #5C4D2A;
      border-radius: 999px;
      padding: 7px 18px;
      display: inline-flex;
      align-items: center;
      gap: 12px;
      max-width: 98%;
      box-shadow: 0 2px 6px rgba(92, 77, 42, 0.12);
    }
    .mag-icon {
      width: 28px;
      height: 28px;
      flex-shrink: 0;
    }
    .pearl-txt {
      font-size: 14.8px;
      font-weight: 800;
      color: #1F2937;
    }
    .pill-tags {
      display: flex;
      align-items: center;
      gap: 7px;
      flex-wrap: wrap;
    }
    .pill-tag {
      background: #5B3278;
      color: #FFFFFF;
      font-size: 12.8px;
      font-weight: 800;
      padding: 3px 11px;
      border-radius: 999px;
      white-space: nowrap;
    }
    .brand-watermark {
      font-size: 12px;
      font-weight: 700;
      color: #64748B;
      letter-spacing: 0.02em;
    }
    .hidden-chart-holder {
      display: none;
    }
  </style>
</head>
<body>
  <div class="poster-frame">
    <!-- Top Dark-Navy Banner with 3D Heart+ECG, Main Title + Gold Subtitle, and Clinical Gauge -->
    <header class="top-banner">
      <div class="banner-left-icon">${HEADER_HEART_ECG_SVG}</div>
      <div class="banner-title-wrap">
        <h1 class="banner-title">
          ${escapeHtml(mainTitle)}${highlightSubtitle ? `: <span class="gold">${escapeHtml(highlightSubtitle)}</span>` : ""}
        </h1>
      </div>
      <div class="banner-right-icon">${HEADER_BP_GAUGE_SVG}</div>
    </header>

    <!-- Numbered Color-Coded Family / Concept Rows -->
    ${families.map((band, idx) => renderFamilyBand(band, idx, middleColTitle, rightColTitle)).join("\n")}

    <!-- Bottom High-Yield Pearl Strip & White-Labeled Brand Footer -->
    <footer class="bottom-strip-wrap">
      <div class="bottom-pearl-bar">
        <svg class="mag-icon" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="16" cy="15" r="10" fill="#FDE047" stroke="#78350F" stroke-width="2.5"/>
          <path d="M23 22L32 31" stroke="#92400E" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M12 12C13.5 10 16 9.5 18 10.5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <span class="pearl-txt">${formatMedicalRichHtml(bottomPearl, "", false)}</span>
        <div class="pill-tags">
          ${summaryPills.map((p) => `<span class="pill-tag">${escapeHtml(p)}</span>`).join("")}
        </div>
      </div>
      <div class="brand-watermark">@Thatsmcqbot • High-Yield USMLE &amp; Clinical Visual Study Chart</div>
    </footer>

    ${hasChartData ? `<div class="hidden-chart-holder"><canvas id="medicalChart"></canvas></div>` : ""}
  </div>

  ${chartJsInlineCode ? `<script>${chartJsInlineCode}</script>` : ""}
  <script>
    (function() {
      try {
        const cfg = ${chartConfigJson};
        const canvas = document.getElementById("medicalChart");
        if (cfg && canvas && typeof Chart !== "undefined") {
          new Chart(canvas.getContext("2d"), {
            type: cfg.type,
            data: { labels: cfg.labels, datasets: [{ label: cfg.datasetLabel, data: cfg.values }] },
            options: { animation: false, responsive: false }
          });
        }
      } catch (_) {}
      window.__POSTER_READY__ = true;
    })();
  </script>
</body>
</html>`;
}
