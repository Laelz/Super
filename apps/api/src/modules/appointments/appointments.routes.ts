import { zValidator } from "@hono/zod-validator";
import { and, asc, eq } from "drizzle-orm";
import { Hono } from "hono";
import { z } from "zod";
import { db } from "@/db/client";
import { appointments, patients, professionals } from "@/db/schema";
import { AppError } from "@/lib/errors";
import { idSchema } from "@/lib/validation";
import { requireAuth } from "@/middlewares/auth";
import { appointmentSchema } from "@/modules/appointments/appointments.schemas";
import type { HonoVariables } from "@/types/hono";

export const appointmentsRoutes = new Hono<{ Variables: HonoVariables }>();
const paramsSchema = z.object({ id: idSchema });

appointmentsRoutes.use("*", requireAuth);

appointmentsRoutes.get("/", async (c) => {
  const user = c.get("user");
  const data = await db.query.appointments.findMany({
    where: eq(appointments.clinicId, user.clinicId),
    orderBy: [asc(appointments.startsAt)],
  });

  return c.json(data);
});

appointmentsRoutes.post("/", zValidator("json", appointmentSchema), async (c) => {
  const user = c.get("user");
  const payload = c.req.valid("json");

  const [patient, professional] = await Promise.all([
    db.query.patients.findFirst({
      where: and(eq(patients.id, payload.patientId), eq(patients.clinicId, user.clinicId)),
    }),
    db.query.professionals.findFirst({
      where: and(
        eq(professionals.id, payload.professionalId),
        eq(professionals.clinicId, user.clinicId),
      ),
    }),
  ]);

  if (!patient || !professional) {
    throw new AppError(400, "Patient or professional not found for this clinic");
  }

  const [created] = await db
    .insert(appointments)
    .values({
      clinicId: user.clinicId,
      patientId: payload.patientId,
      professionalId: payload.professionalId,
      startsAt: new Date(payload.startsAt),
      endsAt: payload.endsAt ? new Date(payload.endsAt) : null,
      status: payload.status,
      reason: payload.reason,
      price: payload.price.toFixed(2),
      notes: payload.notes,
    })
    .returning();

  return c.json(created, 201);
});

appointmentsRoutes.put("/:id", zValidator("param", paramsSchema), zValidator("json", appointmentSchema), async (c) => {
  const user = c.get("user");
  const { id } = c.req.valid("param");
  const payload = c.req.valid("json");

  const [updated] = await db
    .update(appointments)
    .set({
      patientId: payload.patientId,
      professionalId: payload.professionalId,
      startsAt: new Date(payload.startsAt),
      endsAt: payload.endsAt ? new Date(payload.endsAt) : null,
      status: payload.status,
      reason: payload.reason,
      price: payload.price.toFixed(2),
      notes: payload.notes,
      updatedAt: new Date(),
    })
    .where(and(eq(appointments.id, id), eq(appointments.clinicId, user.clinicId)))
    .returning();

  if (!updated) {
    throw new AppError(404, "Appointment not found");
  }

  return c.json(updated);
});

appointmentsRoutes.delete("/:id", zValidator("param", paramsSchema), async (c) => {
  const user = c.get("user");
  const { id } = c.req.valid("param");

  const [deleted] = await db
    .delete(appointments)
    .where(and(eq(appointments.id, id), eq(appointments.clinicId, user.clinicId)))
    .returning();

  if (!deleted) {
    throw new AppError(404, "Appointment not found");
  }

  return c.body(null, 204);
});
