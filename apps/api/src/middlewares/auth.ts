import type { MiddlewareHandler } from "hono";
import { auth } from "@/lib/auth";
import { AppError } from "@/lib/errors";

export const requireAuth: MiddlewareHandler = async (c, next) => {
  const session = await auth.api.getSession({
    headers: c.req.raw.headers,
  });

  if (!session?.session || !session.user) {
    throw new AppError(401, "Unauthorized");
  }

  if (!session.user.clinicId) {
    throw new AppError(403, "User without clinic access");
  }

  c.set("session", session.session);
  c.set("user", session.user);

  await next();
};
