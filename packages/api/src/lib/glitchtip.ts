/**
 * Hono 백엔드 전용 GlitchTip (Sentry 호환) 에러 리포터
 * Next.js 의존성 0% (Web Standard fetch/URL만 사용 — 추후 독립 서버 분리 시 그대로 동작)
 */
export async function reportApiErrorToGlitchTip(
  error: Error,
  context?: { path?: string; method?: string; requestId?: string }
) {
  const dsn = process.env.GLITCHTIP_DSN;
  if (!dsn) return;

  try {
    const parsed = new URL(dsn);
    const publicKey = parsed.username;
    const projectId = parsed.pathname.replace(/^\//, "");
    const endpoint = `${parsed.protocol}//${parsed.host}/api/${projectId}/store/`;

    await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Sentry-Auth": `Sentry sentry_version=7, sentry_key=${publicKey}, sentry_client=base-template-api/0.1`,
      },
      body: JSON.stringify({
        event_id: crypto.randomUUID().replace(/-/g, ""),
        timestamp: new Date().toISOString(),
        level: "error",
        platform: "node",
        environment: process.env.NODE_ENV ?? "production",
        exception: {
          values: [{ type: error.name, value: error.message }],
        },
        extra: context,
      }),
    });
  } catch (e) {
    console.error("[API GlitchTip] Failed to report error:", e);
  }
}
