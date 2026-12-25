import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { formatBilingualMedicalText } from "./poster-template.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function loadMermaidInline() {
  const candidates = [
    path.resolve(__dirname, "../node_modules/mermaid/dist/mermaid.min.js"),
    path.resolve(__dirname, "../node_modules/mermaid/dist/mermaid.js")
  ];
  for (const c of candidates) {
    try {
      return await fs.readFile(c, "utf8");
    } catch {
      // ignore
    }
  }
  return "";
}

export function buildMindmapHtml(payload = {}, { mermaidInlineCode = "" } = {}) {
  const title = payload.title || "مخطط التشخيص التفريقي والخريطة الذهنية الطبية";
  const subtitle = payload.subtitle || "Differential Diagnosis & Clinical Decision Tree";
  const mermaidCode = typeof payload.mermaid_code === "string" && payload.mermaid_code.trim()
    ? payload.mermaid_code.trim()
    : "";
  const branches = Array.isArray(payload.branches) ? payload.branches : [];

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=IBM+Plex+Sans:wght@500;600;700&family=Noto+Sans+Arabic:wght@500;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1500px;
      background: #F1F5F9;
      padding: 28px;
      font-family: "Cairo", "Noto Sans Arabic", "IBM Plex Sans", sans-serif;
      color: #0F172A;
    }
    .canvas-card {
      background: #FFFFFF;
      border-radius: 22px;
      border: 2px solid #CBD5E1;
      overflow: hidden;
      box-shadow: 0 14px 32px rgba(11, 31, 58, 0.08);
    }
    .header {
      background: linear-gradient(135deg, #071529, #0B1F3A, #0E7490);
      color: #FFFFFF;
      padding: 26px 36px;
      border-bottom: 5px solid #06B6D4;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .header h1 { font-size: 30px; font-weight: 800; }
    .header p { font-size: 16px; color: #BAE6FD; font-family: "IBM Plex Sans", sans-serif; }
    .badge {
      background: rgba(255,255,255,0.12);
      border: 1px solid rgba(255,255,255,0.24);
      padding: 8px 16px;
      border-radius: 12px;
      font-family: "IBM Plex Sans", sans-serif;
      font-size: 14px;
      color: #67E8F9;
      font-weight: 700;
    }
    .diagram-area {
      padding: 32px;
      display: flex;
      flex-direction: column;
      gap: 24px;
      align-items: center;
    }
    .mermaid-box {
      width: 100%;
      background: #F8FAFC;
      border: 1.5px solid #E2E8F0;
      border-radius: 16px;
      padding: 24px;
      display: flex;
      justify-content: center;
      direction: ltr;
    }
    .branches-grid {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 18px;
    }
    .branch-card {
      background: #FFFFFF;
      border: 1.5px solid #CBD5E1;
      border-top: 5px solid #0E7490;
      border-radius: 14px;
      padding: 16px 18px;
    }
    .branch-card:nth-child(2n) { border-top-color: #0B1F3A; }
    .branch-card:nth-child(3n) { border-top-color: #BE123C; }
    .branch-title { font-size: 18px; font-weight: 800; color: #0B1F3A; margin-bottom: 8px; }
    .branch-items { list-style: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; }
    .branch-items li { padding-right: 16px; position: relative; }
    .branch-items li::before {
      content: "•";
      position: absolute;
      right: 0;
      color: #0E7490;
      font-weight: 900;
    }
    .ltr-run { direction: ltr; unicode-bidi: isolate; font-family: "IBM Plex Sans", sans-serif; font-weight: 600; color: #13315C; }
    .footer {
      background: #071529;
      color: #94A3B8;
      padding: 14px 32px;
      font-size: 13.5px;
      display: flex;
      justify-content: space-between;
      font-family: "IBM Plex Sans", sans-serif;
    }
  </style>
</head>
<body>
  <div class="canvas-card">
    <header class="header">
      <div>
        <h1>${formatBilingualMedicalText(title)}</h1>
        <p>${escapeHtml(subtitle)}</p>
      </div>
      <div class="badge">@Thatsmcqbot • DDx &amp; Mindmap</div>
    </header>
    <main class="diagram-area">
      ${
        mermaidCode
          ? `<div class="mermaid-box"><pre class="mermaid">${escapeHtml(mermaidCode)}</pre></div>`
          : ""
      }
      ${
        branches.length
          ? `<div class="branches-grid">
              ${branches
                .map(
                  (b) => `<div class="branch-card">
                    <div class="branch-title">${formatBilingualMedicalText(b.heading || b.title)}</div>
                    <ul class="branch-items">
                      ${(Array.isArray(b.points) ? b.points : []).map((pt) => `<li>${formatBilingualMedicalText(pt)}</li>`).join("")}
                    </ul>
                  </div>`
                )
                .join("")}
            </div>`
          : ""
      }
    </main>
    <footer class="footer">
      <span>Clinical Algorithm &amp; Mindmap Engine</span>
      <span>That's MCQ Medical Bot</span>
    </footer>
  </div>
  <script>${mermaidInlineCode}</script>
  <script>
    (async function() {
      try {
        if (typeof mermaid !== "undefined" && document.querySelector(".mermaid")) {
          mermaid.initialize({
            startOnLoad: false,
            securityLevel: "strict",
            theme: "base",
            themeVariables: {
              primaryColor: "#EFF6FF",
              primaryTextColor: "#0B1F3A",
              primaryBorderColor: "#0E7490",
              lineColor: "#0B1F3A",
              secondaryColor: "#ECFDF5",
              tertiaryColor: "#FFF1F2",
              fontFamily: "Cairo, Noto Sans Arabic, IBM Plex Sans, sans-serif",
              fontSize: "15px"
            }
          });
          await mermaid.run({ querySelector: ".mermaid" });
        }
      } catch (e) {
        console.error("Mermaid fallback:", e);
      } finally {
        window.__MINDMAP_READY__ = true;
      }
    })();
  </script>
</body>
</html>`;
}

export async function renderMindmapPng(payload, outputPath) {
  const { chromium } = await import("playwright");
  const mermaidInlineCode = await loadMermaidInline();
  const html = buildMindmapHtml(payload, { mermaidInlineCode });
  const browser = await chromium.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });
  try {
    const context = await browser.newContext({
      viewport: { width: 1500, height: 1000 },
      deviceScaleFactor: 2
    });
    const page = await context.newPage();
    await page.setContent(html, { waitUntil: "networkidle", timeout: 30000 });
    await page.evaluate(async () => {
      if (document.fonts?.ready) await document.fonts.ready;
    });
    await page.waitForFunction(() => window.__MINDMAP_READY__ === true, { timeout: 12000 }).catch(() => {});
    await page.locator(".canvas-card").screenshot({ path: outputPath, type: "png" });
    return outputPath;
  } finally {
    await browser.close();
  }
}
