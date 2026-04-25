import { z } from "zod";
import { paymentStatusSchema } from "@/lib/validation";

export const paymentSchema = z.object({
  appointmentId: z.string().optional(),
  patientId: z.string().min(1),
  amount: z.coerce.number().positive(),
  status: paymentStatusSchema.default("pending"),
  method: z.string().trim().optional(),
  dueDate: z.string().optional(),
  paidAt: z.iso.datetime().optional(),
  notes: z.string().trim().optional(),
});
