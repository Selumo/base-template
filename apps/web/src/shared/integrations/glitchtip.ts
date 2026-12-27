/**
 * GlitchTip (Sentry 호환) 클라이언트/서버 에러 리포터
 * 무거운 SDK 없이도 Sentry Envelope/Store API와 호환되도록 경량 구성되어 있으며,
 * 필요 시 @sentry/nextjs로 교체할 수 있도록 인터페이스를 통일해 두었습니다.
 *
 * TODO: 풀 트레이싱/리플레이가 필요하면 `@sentry/nextjs` 설치 후 이 함수 내부만 `Sentry.captureException`으로 교체하세요.
 */
export async function captureExceptionToGlitchTip(
  error: unknown,
  context?: Record<string, unknown>
) {
  const dsn =
    process.env.NEXT_PUBLIC_GLITCHTIP_DSN ??
    (typeof process !== "undefined" ? process.env.GLITCHTIP_DSN : undefined);

  const errObj = error instanceof Error ? error : new Error(String(error));

  if (!dsn) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[GlitchTip:dev-noop]", errObj, context);
    }
    return;
  }

  try {
    const parsed = new URL(dsn);
    const publicKey = parsed.username;
    const projectId = parsed.pathname.replace(/^\//, "");
    const endpoint = `${parsed.protocol}//${parsed.host}/api/${projectId}/store/`;

    await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Sentry-Auth": `Sentry sentry_version=7, sentry_key=${publicKey}, sentry_client=base-template/0.1`,
      },
      body: JSON.stringify({
        event_id: crypto.randomUUID().replace(/-/g, ""),
        timestamp: new Date().toISOString(),
        level: "error",
        platform: "javascript",
        environment: process.env.NODE_ENV ?? "production",
        exception: {
          values: [
            {
              type: errObj.name,
              value: errObj.message,
              stacktrace: errObj.stack ? { frames: [{ filename: errObj.stack }] } : undefined,
            },
          ],
        },
        extra: context,
      }),
    });
  } catch (reportErr) {
    console.error("[GlitchTip] Failed to report exception:", reportErr);
  }
}
