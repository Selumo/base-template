import { Hono } from "hono";
import { requireAuth, type AuthVariables } from "../middlewares/auth";

export const meRoutes = new Hono<{ Variables: AuthVariables }>()
  .use("*", requireAuth)
  .get("/", (c) => {
    const user = c.get("user");
    return c.json({
      ok: true as const,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        image: user.image,
      },
    });
  });
