#!/usr/bin/env node
/**
 * PostToolUse Hook — Instant Auto-Format via oxfmt (~20ms)
 * Runs after Edit/Write on files inside apps/ or packages/.
 */
import fs from "node:fs";
import { execFileSync } from "node:child_process";

const raw = fs.readFileSync(0, "utf8").trim();
if (!raw) process.exit(0);

let input;
try {
  input = JSON.parse(raw);
} catch {
  process.exit(0);
}

const filePath = String(input.tool_input?.file_path ?? input.tool_input?.path ?? "");
if (!filePath || !fs.existsSync(filePath)) process.exit(0);

const isTarget =
  /(^|\/)(apps|packages)\//.test(filePath) &&
  /\.(ts|tsx|js|jsx|mjs|cjs|css|json)$/.test(filePath);

if (!isTarget) process.exit(0);

try {
  execFileSync("pnpm", ["exec", "oxfmt", "--write", filePath], {
    cwd: process.env.CLAUDE_PROJECT_DIR || process.cwd(),
    stdio: "ignore",
    timeout: 10000,
  });
} catch {
  // PostToolUse is non-blocking; formatting issues will be caught by the Stop gate.
}

process.exit(0);
