import { z } from "zod";

export const contactFormSchema = z
  .object({
    name: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().email("Please enter a valid email address").optional().or(z.literal("")),
    subject: z.string().optional(),
    message: z.string().optional(),
    _honeypot: z.string().optional(), // Hidden field for bot prevention
  })
  .superRefine((data, ctx) => {
    const hasPhone = data.phone && data.phone.trim().length > 0;
    const hasEmail = data.email && data.email.trim().length > 0;

    // Requirement: Phone OR Email must be provided.
    if (!hasPhone && !hasEmail) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please provide either an email address or a phone number.",
        path: ["email"],
      });
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please provide either an email address or a phone number.",
        path: ["phone"],
      });
    }
  });

export type ContactFormSchema = z.infer<typeof contactFormSchema>;
