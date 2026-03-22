import type { FastifyPluginAsync } from "fastify";

export const billingWebhookRoute: FastifyPluginAsync = async (app) => {
  app.post("/", async (_request, reply) => {
    // TODO: verify Stripe webhook signature using STRIPE_WEBHOOK_SECRET
    return reply.code(501).send({ message: "TODO" });
  });
};

export const billingRoutes: FastifyPluginAsync = async (app) => {
  app.get("/status", async (_request, reply) => {
    return reply.code(501).send({ message: "TODO" });
  });

  app.post("/checkout", async (_request, reply) => {
    return reply.code(501).send({ message: "TODO" });
  });

  app.post("/portal", async (_request, reply) => {
    return reply.code(501).send({ message: "TODO" });
  });
};
