import { z } from "zod";

export const professionalSchema = z.object({
  name: z.string().trim().min(3),
  specialty: z.string().trim().min(2),
  email: z.email().optional().or(z.literal("")),
  phone: z.string().trim().optional(),
  active: z.boolean().default(true),
});
