import { ContactFormData } from "@/lib/validations/contact.schema";

export type ContactFormResponse = {
  success: boolean;
  message: string;
};

export const submitContactForm = async (values: ContactFormData): Promise<ContactFormResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  if (process.env.NODE_ENV !== "production" && values.name === "test fail") {
    return {
      success: false,
      message: "Simulated failure for testing purposes.",
    };
  }

  return {
    success: true,
    message: "Your contact form has been sent successfully.",
  };
};
