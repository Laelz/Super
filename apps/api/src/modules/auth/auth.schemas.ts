import { z } from "zod";

export const registerClinicSchema = z.object({
  clinicName: z.string().trim().min(3),
  clinicDocument: z.string().trim().optional(),
  clinicEmail: z.email().optional(),
  clinicPhone: z.string().trim().optional(),
  adminName: z.string().trim().min(3),
  adminEmail: z.email(),
  adminPassword: z.string().min(8),
});
