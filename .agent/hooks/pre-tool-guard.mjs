#!/usr/bin/env node
/**
 * PreToolUse Hook — Destructive Command & Secret File Guardrail
 * Exit 0: Allow (subject to normal permissions)
 * Exit 2: Block execution and feed stderr back to the agent
 */
import fs from "node:fs";

const raw = fs.readFileSync(0, "utf8").trim();
if (!raw) process.exit(0);

let input;
try {
  input = JSON.parse(raw);
} catch {
  process.exit(0);
}

const toolName = input.tool_name ?? "";
const toolInput = input.tool_input ?? {};

// 1. Protect secret .env files from accidental Edit/Write (allow .env.example)
if (toolName === "Edit" || toolName === "Write" || toolName === "MultiEdit") {
  const filePath = String(toolInput.file_path ?? toolInput.path ?? "");
  const base = filePath.split("/").pop() ?? "";
  const isSecretEnv = /^\.env(\..+)?$/.test(base) && base !== ".env.example";
  if (isSecretEnv) {
    process.stderr.write(
      `[Harness Guard] Blocked editing secret env file "${filePath}". Edit ".env.example" or ask the user to update secrets manually.\n`
    );
    process.exit(2);
  }
}

// 2. Block destructive shell commands
if (toolName === "Bash") {
  const cmd = String(toolInput.command ?? "");
  const blockedPatterns = [
    { re: /\brm\s+-[a-zA-Z]*r[a-zA-Z]*f[a-zA-Z]*\s+(\/|~|\$HOME|\.\.)\b/, reason: "Destructive recursive delete on root/home/parent path" },
    { re: /\bgit\s+push\b[^\n]*(\s--force\b|\s-f\b)/, reason: "Force push is blocked by harness policy" },
    { re: /\bgit\s+reset\s+--hard\b/, reason: "git reset --hard is blocked to prevent data loss" },
    { re: /\b(DROP\s+TABLE|DROP\s+DATABASE|TRUNCATE\s+TABLE)\b/i, reason: "Destructive SQL DDL is blocked" },
    { re: /\bturso\s+db\s+destroy\b/i, reason: "Destroying Turso database is blocked" },
  ];

  for (const rule of blockedPatterns) {
    if (rule.re.test(cmd)) {
      process.stderr.write(`[Harness Guard] Blocked Bash command: ${rule.reason}.\n`);
      process.exit(2);
    }
  }
}

process.exit(0);
