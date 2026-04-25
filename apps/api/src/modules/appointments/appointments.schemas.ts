import { z } from "zod";
import { appointmentStatusSchema } from "@/lib/validation";

export const appointmentSchema = z.object({
  patientId: z.string().min(1),
  professionalId: z.string().min(1),
  startsAt: z.iso.datetime(),
  endsAt: z.iso.datetime().optional(),
  status: appointmentStatusSchema.default("scheduled"),
  reason: z.string().trim().optional(),
  price: z.coerce.number().nonnegative(),
  notes: z.string().trim().optional(),
});
