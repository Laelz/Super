import { zValidator } from "@hono/zod-validator";
import { and, desc, eq } from "drizzle-orm";
import { Hono } from "hono";
import { z } from "zod";
import { db } from "@/db/client";
import { payments } from "@/db/schema";
import { AppError } from "@/lib/errors";
import { idSchema } from "@/lib/validation";
import { requireAuth } from "@/middlewares/auth";
import { paymentSchema } from "@/modules/payments/payments.schemas";
import type { HonoVariables } from "@/types/hono";

export const paymentsRoutes = new Hono<{ Variables: HonoVariables }>();
const paramsSchema = z.object({ id: idSchema });

paymentsRoutes.use("*", requireAuth);

paymentsRoutes.get("/", async (c) => {
  const user = c.get("user");
  const data = await db.query.payments.findMany({
    where: eq(payments.clinicId, user.clinicId),
    orderBy: [desc(payments.createdAt)],
  });

  return c.json(data);
});

paymentsRoutes.post("/", zValidator("json", paymentSchema), async (c) => {
  const user = c.get("user");
  const payload = c.req.valid("json");

  const [created] = await db
    .insert(payments)
    .values({
      clinicId: user.clinicId,
      appointmentId: payload.appointmentId,
      patientId: payload.patientId,
      amount: payload.amount.toFixed(2),
      status: payload.status,
      method: payload.method,
      dueDate: payload.dueDate,
      paidAt: payload.paidAt ? new Date(payload.paidAt) : null,
      notes: payload.notes,
    })
    .returning();

  return c.json(created, 201);
});

paymentsRoutes.put("/:id", zValidator("param", paramsSchema), zValidator("json", paymentSchema), async (c) => {
  const user = c.get("user");
  const { id } = c.req.valid("param");
  const payload = c.req.valid("json");

  const [updated] = await db
    .update(payments)
    .set({
      appointmentId: payload.appointmentId,
      patientId: payload.patientId,
      amount: payload.amount.toFixed(2),
      status: payload.status,
      method: payload.method,
      dueDate: payload.dueDate,
      paidAt: payload.paidAt ? new Date(payload.paidAt) : null,
      notes: payload.notes,
      updatedAt: new Date(),
    })
    .where(and(eq(payments.id, id), eq(payments.clinicId, user.clinicId)))
    .returning();

  if (!updated) {
    throw new AppError(404, "Payment not found");
  }

  return c.json(updated);
});

paymentsRoutes.delete("/:id", zValidator("param", paramsSchema), async (c) => {
  const user = c.get("user");
  const { id } = c.req.valid("param");

  const [deleted] = await db
    .delete(payments)
    .where(and(eq(payments.id, id), eq(payments.clinicId, user.clinicId)))
    .returning();

  if (!deleted) {
    throw new AppError(404, "Payment not found");
  }

  return c.body(null, 204);
});
