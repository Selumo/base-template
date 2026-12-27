import { Hono } from "hono";
import { internalKeyMiddleware } from "../middlewares/internal-key";

export const internalRoutes = new Hono()
  .use("*", internalKeyMiddleware)
  .get("/ping", (c) => {
    return c.json({
      ok: true as const,
      source: "internal-automation",
      timestamp: new Date().toISOString(),
    });
  })
  .post("/webhook", async (c) => {
    const payload = await c.req.json().catch(() => ({}));
    return c.json({
      ok: true as const,
      received: payload,
      timestamp: new Date().toISOString(),
    });
  });
