import { zValidator } from "@hono/zod-validator";
import { and, desc, eq } from "drizzle-orm";
import { Hono } from "hono";
import { z } from "zod";
import { db } from "@/db/client";
import { professionals } from "@/db/schema";
import { AppError } from "@/lib/errors";
import { idSchema } from "@/lib/validation";
import { requireAuth } from "@/middlewares/auth";
import { professionalSchema } from "@/modules/professionals/professionals.schemas";
import type { HonoVariables } from "@/types/hono";

export const professionalsRoutes = new Hono<{ Variables: HonoVariables }>();
const paramsSchema = z.object({ id: idSchema });

professionalsRoutes.use("*", requireAuth);

professionalsRoutes.get("/", async (c) => {
  const user = c.get("user");
  const data = await db.query.professionals.findMany({
    where: eq(professionals.clinicId, user.clinicId),
    orderBy: [desc(professionals.createdAt)],
  });

  return c.json(data);
});

professionalsRoutes.post("/", zValidator("json", professionalSchema), async (c) => {
  const user = c.get("user");
  const payload = c.req.valid("json");

  const [created] = await db
    .insert(professionals)
    .values({
      clinicId: user.clinicId,
      name: payload.name,
      specialty: payload.specialty,
      email: payload.email || null,
      phone: payload.phone,
      active: payload.active,
    })
    .returning();

  return c.json(created, 201);
});

professionalsRoutes.put("/:id", zValidator("param", paramsSchema), zValidator("json", professionalSchema), async (c) => {
  const user = c.get("user");
  const { id } = c.req.valid("param");
  const payload = c.req.valid("json");

  const [updated] = await db
    .update(professionals)
    .set({
      name: payload.name,
      specialty: payload.specialty,
      email: payload.email || null,
      phone: payload.phone,
      active: payload.active,
      updatedAt: new Date(),
    })
    .where(and(eq(professionals.id, id), eq(professionals.clinicId, user.clinicId)))
    .returning();

  if (!updated) {
    throw new AppError(404, "Professional not found");
  }

  return c.json(updated);
});

professionalsRoutes.delete("/:id", zValidator("param", paramsSchema), async (c) => {
  const user = c.get("user");
  const { id } = c.req.valid("param");

  const [deleted] = await db
    .delete(professionals)
    .where(and(eq(professionals.id, id), eq(professionals.clinicId, user.clinicId)))
    .returning();

  if (!deleted) {
    throw new AppError(404, "Professional not found");
  }

  return c.body(null, 204);
});
