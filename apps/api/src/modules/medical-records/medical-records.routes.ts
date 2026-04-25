import { zValidator } from "@hono/zod-validator";
import { and, desc, eq } from "drizzle-orm";
import { Hono } from "hono";
import { z } from "zod";
import { db } from "@/db/client";
import { medicalRecords } from "@/db/schema";
import { AppError } from "@/lib/errors";
import { idSchema } from "@/lib/validation";
import { requireAuth } from "@/middlewares/auth";
import { medicalRecordSchema } from "@/modules/medical-records/medical-records.schemas";
import type { HonoVariables } from "@/types/hono";

export const medicalRecordsRoutes = new Hono<{ Variables: HonoVariables }>();
const paramsSchema = z.object({ id: idSchema });

medicalRecordsRoutes.use("*", requireAuth);

medicalRecordsRoutes.get("/", async (c) => {
  const user = c.get("user");
  const data = await db.query.medicalRecords.findMany({
    where: eq(medicalRecords.clinicId, user.clinicId),
    orderBy: [desc(medicalRecords.createdAt)],
  });

  return c.json(data);
});

medicalRecordsRoutes.post("/", zValidator("json", medicalRecordSchema), async (c) => {
  const user = c.get("user");
  const payload = c.req.valid("json");

  const [created] = await db
    .insert(medicalRecords)
    .values({
      clinicId: user.clinicId,
      appointmentId: payload.appointmentId,
      patientId: payload.patientId,
      professionalId: payload.professionalId,
      summary: payload.summary,
      recommendations: payload.recommendations,
    })
    .returning();

  return c.json(created, 201);
});

medicalRecordsRoutes.put("/:id", zValidator("param", paramsSchema), zValidator("json", medicalRecordSchema), async (c) => {
  const user = c.get("user");
  const { id } = c.req.valid("param");
  const payload = c.req.valid("json");

  const [updated] = await db
    .update(medicalRecords)
    .set({
      appointmentId: payload.appointmentId,
      patientId: payload.patientId,
      professionalId: payload.professionalId,
      summary: payload.summary,
      recommendations: payload.recommendations,
      updatedAt: new Date(),
    })
    .where(and(eq(medicalRecords.id, id), eq(medicalRecords.clinicId, user.clinicId)))
    .returning();

  if (!updated) {
    throw new AppError(404, "Medical record not found");
  }

  return c.json(updated);
});

medicalRecordsRoutes.delete("/:id", zValidator("param", paramsSchema), async (c) => {
  const user = c.get("user");
  const { id } = c.req.valid("param");

  const [deleted] = await db
    .delete(medicalRecords)
    .where(and(eq(medicalRecords.id, id), eq(medicalRecords.clinicId, user.clinicId)))
    .returning();

  if (!deleted) {
    throw new AppError(404, "Medical record not found");
  }

  return c.body(null, 204);
});
