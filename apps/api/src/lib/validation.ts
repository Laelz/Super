import { z } from "zod";

export const idSchema = z.string().min(1);
export const dateTimeSchema = z.iso.datetime();
export const optionalNullableString = z.string().trim().optional().nullable();

export const appointmentStatusSchema = z.enum([
  "scheduled",
  "confirmed",
  "cancelled",
  "completed",
]);

export const paymentStatusSchema = z.enum(["paid", "pending", "cancelled"]);

export const roleSchema = z.enum(["admin", "collaborator"]);
