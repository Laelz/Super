import { z } from "zod";

export const patientSchema = z.object({
  name: z.string().trim().min(3),
  email: z.email().optional().or(z.literal("")),
  phone: z.string().trim().optional(),
  document: z.string().trim().optional(),
  birthDate: z.string().optional(),
  notes: z.string().trim().optional(),
});
