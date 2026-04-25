import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { auth } from "@/lib/auth";
import { copyHeaders, toSlug } from "@/lib/helpers";
import { AppError } from "@/lib/errors";
import { db } from "@/db/client";
import { clinics } from "@/db/schema";
import { eq } from "drizzle-orm";
import { registerClinicSchema } from "@/modules/auth/auth.schemas";
import type { HonoVariables } from "@/types/hono";

export const authRoutes = new Hono<{ Variables: HonoVariables }>();

authRoutes.post("/register-clinic", zValidator("json", registerClinicSchema), async (c) => {
  const payload = c.req.valid("json");
  const slug = `${toSlug(payload.clinicName)}-${crypto.randomUUID().slice(0, 6)}`;

  const [clinic] = await db
    .insert(clinics)
    .values({
      name: payload.clinicName,
      slug,
      document: payload.clinicDocument,
      email: payload.clinicEmail,
      phone: payload.clinicPhone,
    })
    .returning();

  try {
    const { headers, response } = await auth.api.signUpEmail({
      returnHeaders: true,
      body: {
        name: payload.adminName,
        email: payload.adminEmail,
        password: payload.adminPassword,
        clinicId: clinic.id,
        role: "admin",
      },
      headers: c.req.raw.headers,
    });

    copyHeaders(headers, c.res.headers);

    return c.json(
      {
        clinic,
        user: response.user,
      },
      201,
    );
  } catch (error) {
    await db.delete(clinics).where(eq(clinics.id, clinic.id));
    throw error;
  }
});

authRoutes.get("/session", async (c) => {
  const session = await auth.api.getSession({
    headers: c.req.raw.headers,
  });

  if (!session) {
    throw new AppError(401, "Unauthorized");
  }

  return c.json(session);
});
