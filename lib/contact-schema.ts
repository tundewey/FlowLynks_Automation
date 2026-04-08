import { z } from "zod";

export const contactPayloadSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Enter a valid email").max(254),
  company: z.string().trim().max(120).optional(),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
});

export type ContactPayload = z.infer<typeof contactPayloadSchema>;
