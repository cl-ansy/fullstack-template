import type { FastifyRequest, FastifyReply } from "fastify";

export async function requireAuth(
  _request: FastifyRequest,
  _reply: FastifyReply,
) {
  // TODO: validate JWT from Supabase Auth
  // Extract user from token, attach to request
}
