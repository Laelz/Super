import { zValidator } from "@hono/zod-validator";
import { and, desc, eq } from "drizzle-orm";
import { Hono } from "hono";
import { z } from "zod";
import { db } from "@/db/client";
import { patients } from "@/db/schema";
import { AppError } from "@/lib/errors";
import { idSchema } from "@/lib/validation";
import { requireAuth } from "@/middlewares/auth";
import { patientSchema } from "@/modules/patients/patients.schemas";
import type { HonoVariables } from "@/types/hono";

export const patientsRoutes = new Hono<{ Variables: HonoVariables }>();
const paramsSchema = z.object({ id: idSchema });

patientsRoutes.use("*", requireAuth);

patientsRoutes.get("/", async (c) => {
  const user = c.get("user");
  const data = await db.query.patients.findMany({
    where: eq(patients.clinicId, user.clinicId),
    orderBy: [desc(patients.createdAt)],
  });

  return c.json(data);
});

patientsRoutes.post("/", zValidator("json", patientSchema), async (c) => {
  const user = c.get("user");
  const payload = c.req.valid("json");

  const [created] = await db
    .insert(patients)
    .values({
      clinicId: user.clinicId,
      name: payload.name,
      email: payload.email || null,
      phone: payload.phone,
      document: payload.document,
      birthDate: payload.birthDate,
      notes: payload.notes,
    })
    .returning();

  return c.json(created, 201);
});

patientsRoutes.put("/:id", zValidator("param", paramsSchema), zValidator("json", patientSchema), async (c) => {
  const user = c.get("user");
  const { id } = c.req.valid("param");
  const payload = c.req.valid("json");

  const [updated] = await db
    .update(patients)
    .set({
      name: payload.name,
      email: payload.email || null,
      phone: payload.phone,
      document: payload.document,
      birthDate: payload.birthDate,
      notes: payload.notes,
      updatedAt: new Date(),
    })
    .where(and(eq(patients.id, id), eq(patients.clinicId, user.clinicId)))
    .returning();

  if (!updated) {
    throw new AppError(404, "Patient not found");
  }

  return c.json(updated);
});

patientsRoutes.delete("/:id", zValidator("param", paramsSchema), async (c) => {
  const user = c.get("user");
  const { id } = c.req.valid("param");

  const [deleted] = await db
    .delete(patients)
    .where(and(eq(patients.id, id), eq(patients.clinicId, user.clinicId)))
    .returning();

  if (!deleted) {
    throw new AppError(404, "Patient not found");
  }

  return c.body(null, 204);
});
