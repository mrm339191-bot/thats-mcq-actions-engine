#!/usr/bin/env node
/**
 * Unified Secure Runner for Thats MCQ GitHub Actions Engine.
 * Claims job payload via short-lived HMAC token from Cloudflare Worker,
 * renders poster | mindmap | anki | podcast in /tmp, and uploads result back.
 */
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { renderMedicalPosterPng } from "../src/render-poster.mjs";
import { renderMindmapPng } from "../src/render-mindmap.mjs";

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function postJson(url, body, headers = {}) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status} from ${new URL(url).pathname}: ${txt.slice(0, 200)}`);
  }
  return res.json();
}

async function run() {
  const jobId = process.env.JOB_ID || process.argv[2];
  const taskType = process.env.TASK_TYPE || process.argv[3];
  const workerUrl = (process.env.WORKER_URL || process.argv[4] || "").replace(/\/+$/, "");
  const claimToken = process.env.CLAIM_TOKEN || "";

  if (!jobId || !taskType || !workerUrl || !claimToken) {
    throw new Error("Missing required JOB_ID, TASK_TYPE, WORKER_URL, or CLAIM_TOKEN");
  }

  const workDir = await fs.mkdtemp(path.join(os.tmpdir(), "thatsmcq-job-"));
  try {
    const claimed = await postJson(
      `${workerUrl}/api/actions/claim`,
      { job_id: jobId, task_type: taskType },
      { "x-actions-claim-token": claimToken }
    );
    const payload = claimed.payload || {};
    const payloadPath = path.join(workDir, "payload.json");
    await fs.writeFile(payloadPath, JSON.stringify(payload), "utf8");

    let outputPath;
    let contentType;
    let filename;

    if (taskType === "poster") {
      outputPath = path.join(workDir, "medical-poster.png");
      await renderMedicalPosterPng(payload, outputPath);
      contentType = "image/png";
      filename = payload.filename || "Medical_Poster.png";
    } else if (taskType === "mindmap") {
      outputPath = path.join(workDir, "clinical-mindmap.png");
      await renderMindmapPng(payload, outputPath);
      contentType = "image/png";
      filename = payload.filename || "Clinical_Mindmap_DDx.png";
    } else if (taskType === "anki") {
      outputPath = path.join(workDir, "flashcards.apkg");
      await execFileAsync("python3", [path.resolve(__dirname, "generate_anki.py"), payloadPath, outputPath]);
      contentType = "application/octet-stream";
      filename = payload.filename || "Medical_Anki_Deck.apkg";
    } else if (taskType === "podcast") {
      outputPath = path.join(workDir, "lecture-podcast.mp3");
      await execFileAsync("python3", [path.resolve(__dirname, "generate_podcast.py"), payloadPath, outputPath]);
      contentType = "audio/mpeg";
      filename = payload.filename || "Medical_Lecture_Podcast.mp3";
    } else {
      throw new Error(`Unsupported task_type: ${taskType}`);
    }

    const fileBytes = await fs.readFile(outputPath);
    const form = new FormData();
    form.set("job_id", jobId);
    form.set("task_type", taskType);
    form.set("filename", filename);
    form.set("artifact", new Blob([fileBytes], { type: contentType }), filename);

    const deliverRes = await fetch(`${workerUrl}/api/actions/deliver`, {
      method: "POST",
      headers: { "x-actions-claim-token": claimToken },
      body: form
    });
    if (!deliverRes.ok) {
      const errTxt = await deliverRes.text().catch(() => "");
      throw new Error(`Deliver failed (${deliverRes.status}): ${errTxt.slice(0, 200)}`);
    }
    console.log(JSON.stringify({ ok: true, job_id: jobId, task_type: taskType, bytes: fileBytes.byteLength }));
  } catch (err) {
    if (/HTTP 409\b|job_cancelled/i.test(String(err?.message || ""))) {
      console.log(JSON.stringify({ ok: true, skipped: "job_cancelled", job_id: jobId, task_type: taskType }));
      return;
    }
    console.error(JSON.stringify({ ok: false, job_id: jobId, task_type: taskType, error: err?.message || "render_failed" }));
    try {
      await postJson(
        `${workerUrl}/api/actions/fail`,
        { job_id: jobId, task_type: taskType, error: String(err?.message || "render_failed").slice(0, 240) },
        { "x-actions-claim-token": claimToken }
      );
    } catch {
      // ignore secondary error
    }
    process.exitCode = 1;
  } finally {
    await fs.rm(workDir, { recursive: true, force: true }).catch(() => {});
  }
}

run();
