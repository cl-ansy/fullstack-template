import type { FastifyPluginAsync } from "fastify";

export const itemsRoutes: FastifyPluginAsync = async (app) => {
  app.get("/", async (_request, reply) => {
    return reply.code(501).send({ message: "TODO" });
  });

  app.get("/:id", async (_request, reply) => {
    return reply.code(501).send({ message: "TODO" });
  });

  app.post("/", async (_request, reply) => {
    return reply.code(501).send({ message: "TODO" });
  });

  app.patch("/:id", async (_request, reply) => {
    return reply.code(501).send({ message: "TODO" });
  });

  app.delete("/:id", async (_request, reply) => {
    return reply.code(501).send({ message: "TODO" });
  });
};
