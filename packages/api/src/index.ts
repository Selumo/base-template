import { Hono } from "hono";
import { cors } from "hono/cors";
import { auth } from "./auth";
import { reportApiErrorToGlitchTip } from "./lib/glitchtip";
import { healthRoutes } from "./routes/health";
import { internalRoutes } from "./routes/internal";
import { meRoutes } from "./routes/me";

const app = new Hono().basePath("/api");

app.use(
  "*",
  cors({
    origin: (origin) => origin || "*",
    credentials: true,
    allowHeaders: ["Content-Type", "Authorization", "x-api-key"],
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  })
);

app.onError((err, c) => {
  console.error("[API Error]", err);
  void reportApiErrorToGlitchTip(err, { path: c.req.path, method: c.req.method });
  return c.json(
    {
      ok: false as const,
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: err.message || "Unexpected error occurred",
      },
    },
    500
  );
});

// Better Auth (Google 소셜 로그인 전용)
app.on(["GET", "POST"], "/auth/*", (c) => auth.handler(c.req.raw));

const routes = app
  .route("/health", healthRoutes)
  .route("/internal", internalRoutes)
  .route("/v1/me", meRoutes);

export type AppType = typeof routes;
export { app, auth };
export default app;
