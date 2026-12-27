import type { MiddlewareHandler } from "hono";
import { auth } from "../auth";

export type AuthVariables = {
  user: NonNullable<Awaited<ReturnType<typeof auth.api.getSession>>>["user"];
  session: NonNullable<Awaited<ReturnType<typeof auth.api.getSession>>>["session"];
};

/**
 * Better Auth (Google 소셜 로그인) 세션 검증 미들웨어
 * 웹(HttpOnly 쿠키)과 Expo(Bearer 토큰) 모두 c.req.raw.headers로 자동 검증됩니다.
 */
export const requireAuth: MiddlewareHandler<{ Variables: AuthVariables }> = async (c, next) => {
  const result = await auth.api.getSession({ headers: c.req.raw.headers });
  if (!result) {
    return c.json(
      { ok: false as const, error: { code: "UNAUTHORIZED", message: "Authentication required." } },
      401
    );
  }

  c.set("user", result.user);
  c.set("session", result.session);
  await next();
};
