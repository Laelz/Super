import { and, count, eq, sum } from "drizzle-orm";
import { Hono } from "hono";
import { db } from "@/db/client";
import { appointments, patients, payments, professionals } from "@/db/schema";
import { requireAuth } from "@/middlewares/auth";
import type { HonoVariables } from "@/types/hono";

export const dashboardRoutes = new Hono<{ Variables: HonoVariables }>();

dashboardRoutes.use("*", requireAuth);

dashboardRoutes.get("/", async (c) => {
  const user = c.get("user");
  const clinicId = user.clinicId;

  const [patientTotals, professionalTotals, appointmentTotals, revenueTotals] = await Promise.all([
    db.select({ total: count() }).from(patients).where(eq(patients.clinicId, clinicId)),
    db
      .select({ total: count() })
      .from(professionals)
      .where(eq(professionals.clinicId, clinicId)),
    db
      .select({ total: count() })
      .from(appointments)
      .where(eq(appointments.clinicId, clinicId)),
    db
      .select({ total: sum(payments.amount) })
      .from(payments)
      .where(and(eq(payments.clinicId, clinicId), eq(payments.status, "paid"))),
  ]);

  return c.json({
    totals: {
      patients: patientTotals[0]?.total ?? 0,
      professionals: professionalTotals[0]?.total ?? 0,
      appointments: appointmentTotals[0]?.total ?? 0,
      paidRevenue: Number(revenueTotals[0]?.total ?? 0),
    },
  });
});
