import Fastify from "fastify";
import cors from "@fastify/cors";

import { requireAuth } from "./middleware/auth";
import { authRoutes } from "./routes/auth";
import { billingRoutes, billingWebhookRoute } from "./routes/billing";
import { itemsRoutes } from "./routes/items";

export async function buildApp() {
  const app = Fastify({ logger: true });

  const appUrl = process.env.APP_URL ?? "http://localhost:3000";
  await app.register(cors, { origin: appUrl });

  app.get("/api/health", async () => ({ status: "ok" }));

  await app.register(authRoutes, { prefix: "/api/auth" });
  await app.register(billingWebhookRoute, { prefix: "/api/billing/webhook" });

  await app.register(async (scoped) => {
    scoped.addHook("onRequest", requireAuth);
    await scoped.register(itemsRoutes, { prefix: "/api/items" });
    await scoped.register(billingRoutes, { prefix: "/api/billing" });
  });

  return app;
}
