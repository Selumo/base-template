import { Hono } from "hono";
import { libsqlClient } from "@repo/db";

export const healthRoutes = new Hono().get("/", async (c) => {
  try {
    await libsqlClient.execute("SELECT 1");
    return c.json({
      ok: true as const,
      status: "healthy" as const,
      timestamp: new Date().toISOString(),
      database: "connected" as const,
    });
  } catch {
    return c.json(
      {
        ok: true as const,
        status: "degraded" as const,
        timestamp: new Date().toISOString(),
        database: "error" as const,
      },
      503
    );
  }
});
