import { z } from "zod";

export const medicalRecordSchema = z.object({
  appointmentId: z.string().min(1),
  patientId: z.string().min(1),
  professionalId: z.string().min(1),
  summary: z.string().trim().min(10),
  recommendations: z.string().trim().optional(),
});
