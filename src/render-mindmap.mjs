import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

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
  const title = payload.title || "Differential Diagnosis & Clinical Decision Algorithm";
  const subtitle = payload.subtitle || "High-Yield USMLE & Clinical Diagnostic Mindmap";
  const mermaidCode = typeof payload.mermaid_code === "string" && payload.mermaid_code.trim()
    ? payload.mermaid_code.trim()
    : "";
  const branches = Array.isArray(payload.branches) ? payload.branches : [];

  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800;900&family=IBM+Plex+Sans:wght@500;600;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1480px;
      background: #F8FAFC;
      padding: 20px;
      font-family: "Inter", "IBM Plex Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      color: #0F172A;
    }
    .canvas-card {
      background: #FFFFFF;
      border-radius: 20px;
      border: 2.2px solid #1E3A8A;
      overflow: hidden;
      box-shadow: 0 10px 28px rgba(11, 31, 58, 0.10);
    }
    .header {
      background: linear-gradient(135deg, #071B4B, #0D2D6E, #0E7490);
      color: #FFFFFF;
      padding: 22px 32px;
      border-bottom: 4px solid #FACC15;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .header h1 { font-size: 29px; font-weight: 900; letter-spacing: -0.01em; }
    .header p { font-size: 15px; color: #BAE6FD; margin-top: 3px; font-weight: 600; }
    .badge {
      background: rgba(255,255,255,0.14);
      border: 1px solid rgba(255,255,255,0.28);
      padding: 8px 16px;
      border-radius: 999px;
      font-size: 13.5px;
      color: #FACC15;
      font-weight: 800;
    }
    .diagram-area {
      padding: 26px 28px;
      display: flex;
      flex-direction: column;
      gap: 22px;
      align-items: center;
    }
    .mermaid-box {
      width: 100%;
      background: #F8FAFC;
      border: 1.8px solid #CBD5E1;
      border-radius: 16px;
      padding: 22px;
      display: flex;
      justify-content: center;
      direction: ltr;
    }
    .branches-grid {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
      gap: 16px;
    }
    .branch-card {
      background: #F8FAFC;
      border: 1.8px solid #CBD5E1;
      border-top: 6px solid #0E4D8A;
      border-radius: 14px;
      padding: 15px 18px;
    }
    .branch-card:nth-child(2n) { border-top-color: #0F5E36; background: #F2FBF5; }
    .branch-card:nth-child(3n) { border-top-color: #411E72; background: #F7F4FC; }
    .branch-card:nth-child(4n) { border-top-color: #BE123C; background: #FFF5F7; }
    .branch-title { font-size: 17.5px; font-weight: 800; color: #0B1F3A; margin-bottom: 8px; }
    .branch-items { list-style: none; display: flex; flex-direction: column; gap: 6px; font-size: 14.5px; font-weight: 600; }
    .branch-items li { padding-left: 16px; position: relative; line-height: 1.35; }
    .branch-items li::before {
      content: "";
      position: absolute;
      left: 1px;
      top: 6px;
      width: 7.5px;
      height: 7.5px;
      border-radius: 50%;
      background: #DC2626;
    }
    .footer {
      background: #071B4B;
      color: #CBD5E1;
      padding: 12px 28px;
      font-size: 13px;
      font-weight: 700;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="canvas-card">
    <header class="header">
      <div>
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(subtitle)}</p>
      </div>
      <div class="badge">@Thatsmcqbot • DDx &amp; Clinical Tree</div>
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
                    <div class="branch-title">${escapeHtml(b.heading || b.title || "Category")}</div>
                    <ul class="branch-items">
                      ${(Array.isArray(b.points) ? b.points : []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
                    </ul>
                  </div>`
                )
                .join("")}
            </div>`
          : ""
      }
    </main>
    <footer class="footer">
      <span>High-Yield Differential Diagnosis &amp; Clinical Decision Tree</span>
      <span>@Thatsmcqbot Medical Suite</span>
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
              primaryBorderColor: "#0E4D8A",
              lineColor: "#0B1F3A",
              secondaryColor: "#ECFDF5",
              tertiaryColor: "#FFF1F2",
              fontFamily: "Inter, IBM Plex Sans, sans-serif",
              fontSize: "15px"
            }
          });
          await mermaid.run({ querySelector: ".mermaid" });
        }
      } catch (e) {
        console.error("Diagram fallback:", e);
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
      viewport: { width: 1480, height: 1000 },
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
