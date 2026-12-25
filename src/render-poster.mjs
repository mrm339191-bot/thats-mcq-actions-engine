import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildMedicalPosterHtml } from "./poster-template.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function loadChartJsUmd() {
  const candidates = [
    path.resolve(__dirname, "../node_modules/chart.js/dist/chart.umd.js"),
    path.resolve(__dirname, "../node_modules/chart.js/dist/chart.umd.min.js")
  ];
  for (const candidate of candidates) {
    try {
      return await fs.readFile(candidate, "utf8");
    } catch {
      // try next
    }
  }
  return "";
}

export async function renderMedicalPosterPng(payload, outputPath) {
  const { chromium } = await import("playwright");
  const chartJsInlineCode = await loadChartJsUmd();
  const html = buildMedicalPosterHtml(payload, { chartJsInlineCode });
  const browser = await chromium.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--font-render-hinting=none"]
  });
  try {
    const context = await browser.newContext({
      viewport: { width: 1600, height: 1200 },
      deviceScaleFactor: 2
    });
    const page = await context.newPage();
    await page.setContent(html, { waitUntil: "networkidle", timeout: 30000 });
    await page.evaluate(async () => {
      if (document.fonts?.ready) await document.fonts.ready;
    });
    await page.waitForFunction(() => window.__POSTER_READY__ === true, { timeout: 10000 }).catch(() => {});
    const posterElement = page.locator(".poster-frame");
    await posterElement.screenshot({
      path: outputPath,
      type: "png"
    });
    return outputPath;
  } finally {
    await browser.close();
  }
}
