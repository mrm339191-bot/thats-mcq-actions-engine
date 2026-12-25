import { resolveOrganIcon } from "./bioicons.mjs";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Wraps contiguous Latin/numeric medical runs inside <span class="ltr-run" dir="ltr">...</span>
 * so mixed Arabic + English medical terminology (e.g. "يُعالج بـ IV Ceftriaxone 2g q24h")
 * never suffers bidirectional bracket/number/unit scrambling!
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

export function buildMedicalPosterHtml(payload = {}, { chartJsInlineCode = "" } = {}) {
  const organ = resolveOrganIcon(payload.organ_system || payload.specialty || "");
  const isArabicPrimary = /[\u0600-\u06FF]/.test(
    `${payload.title_ar || ""}${payload.summary || ""}`
  );
  const dir = isArabicPrimary ? "rtl" : "ltr";

  const titleAr = payload.title_ar || payload.title || "ملخص سريري عالي الأهمية";
  const titleEn = payload.title_en || "";
  const specialty = payload.specialty || organ.labelAr;
  const summary = payload.summary || "بوستر طبي أكاديمي منظم يجمع الآلية المرضية، العلامات السريرية، الخوارزمية التشخيصية، والعلاج المعتمد.";

  const kpis = Array.isArray(payload.key_metrics) && payload.key_metrics.length
    ? payload.key_metrics.slice(0, 4)
    : [
        { label: "Gold Standard", value: payload.gold_standard || "Clinical + Lab Confirmation" },
        { label: "First-Line Rx", value: payload.first_line || "Evidence-Based Protocol" },
        { label: "Classic Feature", value: payload.hallmark || "Pathognomonic Finding" },
        { label: "Exam Priority", value: "High-Yield ★★★" }
      ];

  const mechanisms = Array.isArray(payload.pathophysiology) && payload.pathophysiology.length
    ? payload.pathophysiology.slice(0, 6)
    : ["آلية حدوث المرض والتغيرات الفسيولوجية المرضية الأساسية."];

  const clinicalPresentation = Array.isArray(payload.clinical_features) && payload.clinical_features.length
    ? payload.clinical_features.slice(0, 6)
    : ["الأعراض والعلامات السريرية الرئيسية عند الفحص."];

  const redFlags = Array.isArray(payload.red_flags) && payload.red_flags.length
    ? payload.red_flags.slice(0, 4)
    : [];

  const timeline = Array.isArray(payload.timeline) && payload.timeline.length
    ? payload.timeline.slice(0, 5)
    : [
        { step: "1", phase: "التقييم الأولي", detail: "التاريخ المرضي والفحص السريري والعلامات الحيوية" },
        { step: "2", phase: "الفحوصات المبدئية", detail: "تحاليل الدم الأساسية والتصوير الأولي" },
        { step: "3", phase: "التشخيص المؤكد (Gold Standard)", detail: payload.gold_standard || "الفحص الأدق لتأكيد التشخيص" },
        { step: "4", phase: "العلاج الأولي (First-Line)", detail: payload.first_line || "التدخل العلاجي الدوائي أو الجراحي المباشر" }
      ];

  const chart = payload.chart && Array.isArray(payload.chart.labels) && Array.isArray(payload.chart.values) && payload.chart.labels.length >= 2
    ? payload.chart
    : {
        type: "bar",
        title: "التوزيع السريري ونسب الاستجابة التشخيصية (%)",
        dataset_label: "النسبة المئوية (%)",
        labels: ["الحساسية التشخيصية", "النوعية (Specificity)", "الاستجابة للعلاج الأول", "معدل الوقاية المبكرة"],
        values: [92, 88, 84, 95]
      };

  const tableRows = Array.isArray(payload.comparison_table?.rows) && payload.comparison_table.rows.length
    ? payload.comparison_table.rows.slice(0, 5)
    : [];
  const tableHeaders = Array.isArray(payload.comparison_table?.headers) && payload.comparison_table.headers.length
    ? payload.comparison_table.headers.slice(0, 4)
    : ["المقارنة / التشخيص", "العلامة المميزة", "الفحص الحاسم", "العلاج الأول"];

  const pearls = Array.isArray(payload.exam_pearls) && payload.exam_pearls.length
    ? payload.exam_pearls.slice(0, 5)
    : [];

  const mnemonic = payload.mnemonic || "";
  const illustrationDataUri = typeof payload.illustration_data_uri === "string" && payload.illustration_data_uri.startsWith("data:image/")
    ? payload.illustration_data_uri
    : "";
  const illustrationCaption = payload.illustration_caption || `${organ.labelEn} — Anatomical & Pathophysiological Visual Reference`;

  const chartConfigJson = JSON.stringify({
    type: ["bar", "line", "doughnut", "radar"].includes(chart.type) ? chart.type : "bar",
    labels: chart.labels.slice(0, 6).map((l) => String(l).slice(0, 38)),
    values: chart.values.slice(0, 6).map((v) => Number(v) || 0),
    datasetLabel: String(chart.dataset_label || "Value").slice(0, 40)
  });

  return `<!DOCTYPE html>
<html lang="${isArabicPrimary ? "ar" : "en"}" dir="${dir}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=1600, initial-scale=1.0" />
  <title>${escapeHtml(titleAr)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800&family=IBM+Plex+Sans:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --navy-950: #071529;
      --navy-900: #0B1F3A;
      --navy-800: #13315C;
      --teal-700: #0E7490;
      --teal-500: #06B6D4;
      --teal-50: #ECFEFF;
      --crimson-700: #BE123C;
      --crimson-50: #FFF1F2;
      --amber-700: #B45309;
      --amber-50: #FFFBEB;
      --emerald-700: #047857;
      --emerald-50: #ECFDF5;
      --slate-900: #0F172A;
      --slate-700: #334155;
      --slate-500: #64748B;
      --slate-200: #E2E8F0;
      --slate-100: #F1F5F9;
      --canvas-bg: #F4F7FB;
      --organ-accent: ${organ.accent};
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1600px;
      background: var(--canvas-bg);
      color: var(--slate-900);
      font-family: "Cairo", "Noto Sans Arabic", "IBM Plex Sans", system-ui, -apple-system, sans-serif;
      line-height: 1.55;
      -webkit-font-smoothing: antialiased;
      padding: 28px;
    }
    .poster-frame {
      background: #FFFFFF;
      border-radius: 22px;
      overflow: hidden;
      border: 2px solid #CBD5E1;
      box-shadow: 0 18px 40px rgba(11, 31, 58, 0.08);
    }
    .ltr-run {
      direction: ltr;
      unicode-bidi: isolate;
      font-family: "IBM Plex Sans", "Cairo", sans-serif;
      font-weight: 600;
      color: var(--navy-800);
    }
    .ltr-block {
      direction: ltr;
      unicode-bidi: isolate;
      font-family: "IBM Plex Sans", sans-serif;
    }
    /* ACADEMIC CASE REPORT NAVY HEADER */
    .poster-header {
      background: linear-gradient(135deg, var(--navy-950) 0%, var(--navy-900) 55%, var(--navy-800) 100%);
      color: #FFFFFF;
      padding: 34px 42px 30px;
      border-bottom: 6px solid var(--teal-500);
      display: grid;
      grid-template-columns: 124px 1fr 270px;
      gap: 28px;
      align-items: center;
    }
    .organ-emblem {
      width: 118px;
      height: 118px;
      background: rgba(255,255,255,0.96);
      border-radius: 24px;
      padding: 8px;
      box-shadow: 0 10px 24px rgba(0,0,0,0.28);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .organ-emblem svg { width: 100%; height: 100%; }
    .header-titles { display: flex; flex-direction: column; gap: 8px; }
    .specialty-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    .specialty-badge {
      background: rgba(6, 182, 212, 0.2);
      border: 1px solid rgba(103, 232, 249, 0.5);
      color: #A5F3FC;
      font-size: 15px;
      font-weight: 700;
      padding: 4px 14px;
      border-radius: 999px;
    }
    .poster-type-badge {
      background: rgba(255, 255, 255, 0.12);
      color: #E2E8F0;
      font-size: 13px;
      font-weight: 600;
      padding: 4px 12px;
      border-radius: 999px;
      font-family: "IBM Plex Sans", sans-serif;
      letter-spacing: 0.03em;
    }
    .main-title {
      font-size: 36px;
      font-weight: 800;
      line-height: 1.25;
      color: #FFFFFF;
    }
    .main-title .ltr-run { color: #67E8F9; }
    .english-subtitle {
      font-family: "IBM Plex Sans", sans-serif;
      font-size: 20px;
      font-weight: 600;
      color: #BAE6FD;
      direction: ltr;
      text-align: ${isArabicPrimary ? "right" : "left"};
    }
    .header-summary {
      font-size: 16px;
      color: #CBD5E1;
      max-width: 980px;
    }
    .header-summary .ltr-run { color: #E0F2FE; }
    .institution-box {
      background: rgba(255,255,255,0.07);
      border: 1px solid rgba(255,255,255,0.16);
      border-radius: 16px;
      padding: 16px 18px;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .inst-brand {
      font-family: "IBM Plex Sans", sans-serif;
      font-size: 17px;
      font-weight: 700;
      color: #67E8F9;
    }
    .inst-sub {
      font-size: 14px;
      color: #E2E8F0;
    }
    .inst-organ-en {
      margin-top: 4px;
      font-family: "IBM Plex Sans", sans-serif;
      font-size: 13px;
      font-weight: 600;
      color: #FDE68A;
      background: rgba(251, 191, 36, 0.14);
      padding: 4px 10px;
      border-radius: 8px;
    }

    /* KEY CLINICAL METRICS BAR */
    .kpi-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      padding: 20px 34px;
      background: #F8FAFC;
      border-bottom: 1px solid var(--slate-200);
    }
    .kpi-card {
      background: #FFFFFF;
      border: 1px solid var(--slate-200);
      border-top: 4px solid var(--navy-800);
      border-radius: 12px;
      padding: 12px 16px;
    }
    .kpi-card:nth-child(2) { border-top-color: var(--teal-700); }
    .kpi-card:nth-child(3) { border-top-color: var(--crimson-700); }
    .kpi-card:nth-child(4) { border-top-color: var(--emerald-700); }
    .kpi-label {
      font-size: 13px;
      font-weight: 700;
      color: var(--slate-500);
      margin-bottom: 4px;
    }
    .kpi-value {
      font-size: 16px;
      font-weight: 700;
      color: var(--navy-900);
      line-height: 1.35;
    }

    /* MAIN MULTI-SECTION POSTER GRID */
    .poster-body {
      padding: 26px 34px;
      display: grid;
      grid-template-columns: 1.05fr 1.05fr 0.95fr;
      gap: 22px;
      align-items: start;
    }
    .col-stack {
      display: flex;
      flex-direction: column;
      gap: 22px;
    }
    .section-card {
      background: #FFFFFF;
      border: 1.5px solid var(--slate-200);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.03);
    }
    .section-header {
      background: var(--navy-900);
      color: #FFFFFF;
      padding: 11px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 18px;
      font-weight: 700;
    }
    .section-header.teal { background: linear-gradient(90deg, #0E7490, #155E75); }
    .section-header.crimson { background: linear-gradient(90deg, #9F1239, #BE123C); }
    .section-header.emerald { background: linear-gradient(90deg, #065F46, #047857); }
    .section-header.amber { background: linear-gradient(90deg, #92400E, #B45309); }
    .section-tag {
      font-family: "IBM Plex Sans", sans-serif;
      font-size: 12px;
      font-weight: 600;
      background: rgba(255,255,255,0.16);
      padding: 2px 9px;
      border-radius: 6px;
      color: #F8FAFC;
    }
    .section-content { padding: 18px; }

    /* BULLET LISTS */
    .med-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .med-list li {
      position: relative;
      padding-${isArabicPrimary ? "right" : "left"}: 20px;
      font-size: 15.5px;
      color: var(--slate-900);
    }
    .med-list li::before {
      content: "";
      position: absolute;
      ${isArabicPrimary ? "right" : "left"}: 0;
      top: 9px;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--teal-700);
    }

    /* RED FLAGS ALERT */
    .red-flags-box {
      margin-top: 14px;
      background: var(--crimson-50);
      border: 1.5px solid #FDA4AF;
      border-radius: 12px;
      padding: 12px 14px;
    }
    .red-flags-title {
      color: var(--crimson-700);
      font-weight: 800;
      font-size: 15px;
      margin-bottom: 6px;
    }
    .red-flags-box li::before { background: var(--crimson-700); }

    /* CLINICAL TIMELINE */
    .timeline {
      display: flex;
      flex-direction: column;
      gap: 14px;
      position: relative;
    }
    .timeline-item {
      display: grid;
      grid-template-columns: 38px 1fr;
      gap: 12px;
      align-items: start;
    }
    .timeline-badge {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: var(--navy-900);
      color: #67E8F9;
      font-family: "IBM Plex Sans", sans-serif;
      font-weight: 700;
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 3px 8px rgba(11, 31, 58, 0.18);
    }
    .timeline-body {
      background: var(--slate-100);
      border-radius: 11px;
      padding: 10px 14px;
      border-${isArabicPrimary ? "right" : "left"}: 4px solid var(--teal-700);
    }
    .timeline-phase {
      font-weight: 800;
      font-size: 15.5px;
      color: var(--navy-900);
      margin-bottom: 2px;
    }
    .timeline-detail {
      font-size: 14.5px;
      color: var(--slate-700);
    }

    /* CHART.JS PANEL */
    .chart-title {
      font-size: 15px;
      font-weight: 700;
      color: var(--navy-900);
      margin-bottom: 12px;
      text-align: center;
    }
    .chart-wrap {
      width: 100%;
      height: 260px;
      position: relative;
    }

    /* ANATOMICAL & FLUX ILLUSTRATION PANEL */
    .visual-showcase {
      display: flex;
      flex-direction: column;
      gap: 12px;
      align-items: center;
    }
    .illustration-img {
      width: 100%;
      max-height: 290px;
      object-fit: cover;
      border-radius: 12px;
      border: 1.5px solid var(--slate-200);
    }
    .anatomical-vector-card {
      width: 100%;
      background: linear-gradient(180deg, #F8FAFC 0%, #EFF6FF 100%);
      border: 1px dashed #94A3B8;
      border-radius: 12px;
      padding: 16px;
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .anatomical-vector-card svg {
      width: 96px;
      height: 96px;
      flex-shrink: 0;
    }
    .visual-caption {
      font-size: 13.5px;
      color: var(--slate-700);
      text-align: center;
      font-weight: 600;
    }

    /* DIFFERENTIAL / COMPARISON TABLE */
    .full-span-section {
      margin: 0 34px 24px;
    }
    table.med-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 14.5px;
    }
    table.med-table th {
      background: #EFF6FF;
      color: var(--navy-900);
      font-weight: 800;
      padding: 10px 14px;
      border-bottom: 2px solid #BFDBFE;
      text-align: ${isArabicPrimary ? "right" : "left"};
    }
    table.med-table td {
      padding: 10px 14px;
      border-bottom: 1px solid var(--slate-200);
      color: var(--slate-900);
      vertical-align: top;
    }
    table.med-table tr:nth-child(even) td { background: #F8FAFC; }

    /* FOOTER PEARLS & MNEMONIC */
    .poster-footer {
      background: var(--navy-950);
      color: #F8FAFC;
      padding: 20px 34px;
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 24px;
      align-items: center;
    }
    .mnemonic-pill {
      background: rgba(245, 158, 11, 0.16);
      border: 1px solid rgba(251, 191, 36, 0.45);
      color: #FDE68A;
      padding: 10px 16px;
      border-radius: 12px;
      font-size: 15px;
      font-weight: 700;
    }
    .mnemonic-pill .ltr-run { color: #FEF08A; }
    .watermark {
      font-family: "IBM Plex Sans", sans-serif;
      font-size: 14px;
      color: #94A3B8;
      text-align: left;
      direction: ltr;
    }
    .watermark strong { color: #67E8F9; }
  </style>
</head>
<body>
  <div class="poster-frame">
    <!-- HEADER -->
    <header class="poster-header">
      <div class="organ-emblem">${organ.svg}</div>
      <div class="header-titles">
        <div class="specialty-row">
          <span class="specialty-badge">${formatBilingualMedicalText(specialty)}</span>
          <span class="poster-type-badge">ACADEMIC MEDICAL POSTER • HIGH-YIELD CLINICAL SHEET</span>
        </div>
        <h1 class="main-title">${formatBilingualMedicalText(titleAr)}</h1>
        ${titleEn ? `<div class="english-subtitle">${escapeHtml(titleEn)}</div>` : ""}
        <p class="header-summary">${formatBilingualMedicalText(summary)}</p>
      </div>
      <div class="institution-box">
        <div class="inst-brand">That's MCQ Medical</div>
        <div class="inst-sub">منظومة طلبة الطب الذكية</div>
        <div class="inst-organ-en">${escapeHtml(organ.labelEn)}</div>
      </div>
    </header>

    <!-- KPI STRIP -->
    <section class="kpi-strip">
      ${kpis
        .map(
          (item) => `<div class="kpi-card">
          <div class="kpi-label">${formatBilingualMedicalText(item.label)}</div>
          <div class="kpi-value">${formatBilingualMedicalText(item.value)}</div>
        </div>`
        )
        .join("")}
    </section>

    <!-- 3-COLUMN ACADEMIC POSTER BODY -->
    <main class="poster-body">
      <!-- COLUMN 1: PATHOPHYSIOLOGY & CLINICAL PRESENTATION -->
      <div class="col-stack">
        <section class="section-card">
          <div class="section-header">
            <span>الآلية المرضية والأساس العلمي</span>
            <span class="section-tag">PATHOPHYSIOLOGY</span>
          </div>
          <div class="section-content">
            <ul class="med-list">
              ${mechanisms.map((m) => `<li>${formatBilingualMedicalText(m)}</li>`).join("")}
            </ul>
          </div>
        </section>

        <section class="section-card">
          <div class="section-header crimson">
            <span>الصورة السريرية وعلامات الخطورة</span>
            <span class="section-tag">CLINICAL &amp; RED FLAGS</span>
          </div>
          <div class="section-content">
            <ul class="med-list">
              ${clinicalPresentation.map((c) => `<li>${formatBilingualMedicalText(c)}</li>`).join("")}
            </ul>
            ${
              redFlags.length
                ? `<div class="red-flags-box">
                    <div class="red-flags-title">علامات الإنذار الطارئة (Red Flags)</div>
                    <ul class="med-list">
                      ${redFlags.map((r) => `<li>${formatBilingualMedicalText(r)}</li>`).join("")}
                    </ul>
                  </div>`
                : ""
            }
          </div>
        </section>
      </div>

      <!-- COLUMN 2: STEPWISE CLINICAL TIMELINE & PEARLS -->
      <div class="col-stack">
        <section class="section-card">
          <div class="section-header teal">
            <span>الخط الزمني للتشخيص والعلاج</span>
            <span class="section-tag">CLINICAL TIMELINE</span>
          </div>
          <div class="section-content">
            <div class="timeline">
              ${timeline
                .map(
                  (t, idx) => `<div class="timeline-item">
                    <div class="timeline-badge">${escapeHtml(t.step || String(idx + 1))}</div>
                    <div class="timeline-body">
                      <div class="timeline-phase">${formatBilingualMedicalText(t.phase)}</div>
                      <div class="timeline-detail">${formatBilingualMedicalText(t.detail)}</div>
                    </div>
                  </div>`
                )
                .join("")}
            </div>
          </div>
        </section>

        ${
          pearls.length
            ? `<section class="section-card">
                <div class="section-header amber">
                  <span>نقاط الامتحانات الذهبية</span>
                  <span class="section-tag">HIGH-YIELD PEARLS</span>
                </div>
                <div class="section-content">
                  <ul class="med-list">
                    ${pearls.map((p) => `<li>${formatBilingualMedicalText(p)}</li>`).join("")}
                  </ul>
                </div>
              </section>`
            : ""
        }
      </div>

      <!-- COLUMN 3: ANATOMICAL BIOICON / FLUX.1 ILLUSTRATION + REAL CHART.JS -->
      <div class="col-stack">
        <section class="section-card">
          <div class="section-header emerald">
            <span>التوضيح التشريحي والسريري</span>
            <span class="section-tag">ANATOMY &amp; VISUAL</span>
          </div>
          <div class="section-content visual-showcase">
            ${
              illustrationDataUri
                ? `<img class="illustration-img" src="${illustrationDataUri}" alt="Medical Illustration" />`
                : ""
            }
            <div class="anatomical-vector-card">
              ${organ.svg}
              <div>
                <div style="font-weight:800;color:var(--navy-900);font-size:16px;">${escapeHtml(organ.labelAr)}</div>
                <div class="ltr-block" style="font-size:13px;color:var(--teal-700);font-weight:600;">${escapeHtml(organ.labelEn)}</div>
                <div style="font-size:13.5px;color:var(--slate-700);margin-top:4px;">${formatBilingualMedicalText(illustrationCaption)}</div>
              </div>
            </div>
          </div>
        </section>

        <section class="section-card">
          <div class="section-header">
            <span>الإحصائيات والمؤشرات الرقمية</span>
            <span class="section-tag">QUANTITATIVE DATA</span>
          </div>
          <div class="section-content">
            <div class="chart-title">${formatBilingualMedicalText(chart.title || "المؤشرات السريرية")}</div>
            <div class="chart-wrap">
              <canvas id="medicalChart" width="440" height="260"></canvas>
            </div>
          </div>
        </section>
      </div>
    </main>

    <!-- DIFFERENTIAL DIAGNOSIS / COMPARISON TABLE -->
    ${
      tableRows.length
        ? `<section class="full-span-section section-card">
            <div class="section-header">
              <span>جدول التشخيص التفريقي والمقارنة السريرية</span>
              <span class="section-tag">DIFFERENTIAL &amp; COMPARISON</span>
            </div>
            <div class="section-content" style="padding:0;">
              <table class="med-table">
                <thead>
                  <tr>${tableHeaders.map((h) => `<th>${formatBilingualMedicalText(h)}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${tableRows
                    .map(
                      (row) =>
                        `<tr>${(Array.isArray(row) ? row : Object.values(row))
                          .slice(0, tableHeaders.length)
                          .map((cell) => `<td>${formatBilingualMedicalText(cell)}</td>`)
                          .join("")}</tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </section>`
        : ""
    }

    <!-- FOOTER -->
    <footer class="poster-footer">
      <div>
        ${
          mnemonic
            ? `<div class="mnemonic-pill">Mnemonic / مفتاح الحفظ السريع: ${formatBilingualMedicalText(mnemonic)}</div>`
            : `<div style="font-size:14.5px;color:#CBD5E1;">ملاحظة علمية: صُمّم هذا البوستر للمراجعة الطبية السريعة وفق المراجع السريرية المعتمدة.</div>`
        }
      </div>
      <div class="watermark">
        Generated by <strong>@Thatsmcqbot</strong><br/>
        Medical Poster Engine • Chart.js + Bioicons + FLUX.1
      </div>
    </footer>
  </div>

  <script>${chartJsInlineCode}</script>
  <script>
    (function() {
      const cfg = ${chartConfigJson};
      const canvas = document.getElementById("medicalChart");
      if (!canvas || typeof Chart === "undefined") {
        window.__POSTER_READY__ = true;
        return;
      }
      const palette = ["#0B1F3A", "#0E7490", "#059669", "#BE123C", "#D97706", "#6D28D9"];
      new Chart(canvas.getContext("2d"), {
        type: cfg.type,
        data: {
          labels: cfg.labels,
          datasets: [{
            label: cfg.datasetLabel,
            data: cfg.values,
            backgroundColor: cfg.type === "line" ? "rgba(14, 116, 144, 0.18)" : palette.slice(0, cfg.values.length),
            borderColor: cfg.type === "line" ? "#0E7490" : palette.slice(0, cfg.values.length),
            borderWidth: 2,
            borderRadius: cfg.type === "bar" ? 8 : 0,
            fill: cfg.type === "line",
            tension: 0.3
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          plugins: {
            legend: {
              display: cfg.type === "doughnut" || cfg.type === "radar",
              position: "bottom",
              labels: { font: { family: "Cairo, IBM Plex Sans, sans-serif", size: 12, weight: "600" }, color: "#0F172A" }
            }
          },
          scales: (cfg.type === "doughnut" || cfg.type === "radar") ? {} : {
            x: {
              ticks: { font: { family: "Cairo, IBM Plex Sans, sans-serif", size: 11, weight: "600" }, color: "#334155" },
              grid: { display: false }
            },
            y: {
              beginAtZero: true,
              ticks: { font: { family: "IBM Plex Sans, sans-serif", size: 11 }, color: "#475569" },
              grid: { color: "#E2E8F0" }
            }
          }
        }
      });
      window.__POSTER_READY__ = true;
    })();
  </script>
</body>
</html>`;
}
