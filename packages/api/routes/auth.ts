import type { FastifyPluginAsync } from "fastify";

export const authRoutes: FastifyPluginAsync = async (app) => {
  app.post("/register", async (_request, reply) => {
    return reply.code(501).send({ message: "TODO" });
  });

  app.post("/login", async (_request, reply) => {
    return reply.code(501).send({ message: "TODO" });
  });

  app.post("/logout", async (_request, reply) => {
    return reply.code(501).send({ message: "TODO" });
  });

  app.get("/me", async (_request, reply) => {
    return reply.code(501).send({ message: "TODO" });
  });
};
