import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name must be less than 100 characters"),
  email: z
    .string()
    .trim()
    .min(10, "Email must be at least 10 characters long")
    .check(z.email("Please enter a valid email address - example@domain.com")),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(5000, "Message must be 5,000 characters or fewer."),
});

export type ContactFormData = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactFormData;
export type ContactFormErrors = Partial<Record<ContactField, string>>;

export const getContactFormErrors = (values: ContactFormData): ContactFormErrors => {
  const result = contactSchema.safeParse(values);
  if (result.success) return {};

  const errors: ContactFormErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as ContactField;
    errors[field] ??= issue.message;
  }
  return errors;
};
