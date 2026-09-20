import { z } from "zod";

export const contactSchema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name."),
  lastName: z.string().trim().min(1, "Please enter your last name."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number.")
    .refine(
      (value) =>
        /^\+?[\d\s().-]+$/.test(value) &&
        value.replace(/\D/g, "").length >= 7 &&
        value.replace(/\D/g, "").length <= 15,
      "Please enter a valid phone number (7–15 digits).",
    ),
  message: z.string().trim().min(1, "Please enter your message."),
});

export type ContactValues = z.infer<typeof contactSchema>;
