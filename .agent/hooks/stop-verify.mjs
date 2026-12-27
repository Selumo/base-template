#!/usr/bin/env node
/**
 * Stop Hook — Deterministic Completion Gate (Closed-Loop Verification)
 * Runs `pnpm check` (oxfmt + oxlint + steiger FSD + tsgo) before allowing the agent to finish.
 * Exit 0: All sensors pass (or max retries reached to prevent infinite loops)
 * Exit 2: Sensor failed -> blocks completion and feeds errors to stderr for self-correction
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const MAX_RETRIES = 3;
const raw = fs.readFileSync(0, "utf8").trim();
let input = {};
try {
  if (raw) input = JSON.parse(raw);
} catch {
  input = {};
}

const sessionId = String(input.session_id ?? "default").replace(/[^a-zA-Z0-9_-]/g, "");
const counterFile = path.join(os.tmpdir(), `base-template-stop-retries-${sessionId}`);
const currentRetries = fs.existsSync(counterFile)
  ? Number(fs.readFileSync(counterFile, "utf8")) || 0
  : 0;

if (input.stop_hook_active && currentRetries >= MAX_RETRIES) {
  process.stderr.write(
    `[Harness Stop Gate] Max auto-fix retries (${MAX_RETRIES}) reached. Handing back to user.\n`
  );
  try {
    fs.unlinkSync(counterFile);
  } catch {}
  process.exit(0);
}

const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const res = spawnSync("pnpm", ["check"], {
  cwd: projectDir,
  encoding: "utf8",
  timeout: 60000,
});

if (res.status === 0) {
  try {
    fs.unlinkSync(counterFile);
  } catch {}
  process.exit(0);
}

fs.writeFileSync(counterFile, String(currentRetries + 1));
const combined = `${res.stdout ?? ""}\n${res.stderr ?? ""}`.trim();
const trimmed = combined.slice(-3000);

process.stderr.write(
  `[Harness Stop Gate] pnpm check failed (attempt ${currentRetries + 1}/${MAX_RETRIES}). Fix all reported errors before finishing:\n\n${trimmed}\n`
);
process.exit(2);
