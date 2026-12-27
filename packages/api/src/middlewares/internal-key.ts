import type { MiddlewareHandler } from "hono";

/**
 * n8n / MCP 외부 자동화 전용 API Key 검증 미들웨어
 * 헤더: x-api-key: <INTERNAL_API_KEY> 또는 Authorization: Bearer <INTERNAL_API_KEY>
 */
export const internalKeyMiddleware: MiddlewareHandler = async (c, next) => {
  const expectedKey = process.env.INTERNAL_API_KEY;
  if (!expectedKey) {
    return c.json(
      {
        ok: false,
        error: { code: "INTERNAL_KEY_NOT_CONFIGURED", message: "INTERNAL_API_KEY is not set." },
      },
      500
    );
  }

  const headerKey =
    c.req.header("x-api-key") ?? c.req.header("authorization")?.replace(/^Bearer\s+/i, "");

  if (!headerKey || headerKey !== expectedKey) {
    return c.json(
      { ok: false, error: { code: "UNAUTHORIZED", message: "Invalid internal API key." } },
      401
    );
  }

  await next();
};
