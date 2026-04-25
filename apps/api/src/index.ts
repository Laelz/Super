import { cors } from "hono/cors";
import { Hono } from "hono";
import { auth } from "@/lib/auth";
import { env } from "@/lib/env";
import { errorHandler } from "@/middlewares/error-handler";
import { appointmentsRoutes } from "@/modules/appointments/appointments.routes";
import { authRoutes } from "@/modules/auth/auth.routes";
import { dashboardRoutes } from "@/modules/dashboard/dashboard.routes";
import { medicalRecordsRoutes } from "@/modules/medical-records/medical-records.routes";
import { patientsRoutes } from "@/modules/patients/patients.routes";
import { paymentsRoutes } from "@/modules/payments/payments.routes";
import { professionalsRoutes } from "@/modules/professionals/professionals.routes";
import type { HonoVariables } from "@/types/hono";

const app = new Hono<{ Variables: HonoVariables }>();
app.onError(errorHandler);

app.use(
  "*",
  cors({
    origin: env.CORS_ORIGIN,
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  }),
);

app.get("/health", (c) => c.json({ ok: true }));

app.on(["GET", "POST"], "/api/auth/*", (c) => auth.handler(c.req.raw));

app.route("/api/v1/auth", authRoutes);
app.route("/api/v1/dashboard", dashboardRoutes);
app.route("/api/v1/patients", patientsRoutes);
app.route("/api/v1/professionals", professionalsRoutes);
app.route("/api/v1/appointments", appointmentsRoutes);
app.route("/api/v1/medical-records", medicalRecordsRoutes);
app.route("/api/v1/payments", paymentsRoutes);

export default {
  port: env.API_PORT,
  fetch: app.fetch,
};
