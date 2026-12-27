import { ContactFormData } from "@/lib/validations/contact.schema";

export type ContactFormResponse = {
  success: boolean;
  message: string;
};

// Temporarily using the old api
export const submitContactFormToEmail = async (values: ContactFormData): Promise<ContactFormResponse> => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/submit-form`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...values, subject: `New contact form submission from ${values.name}` }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return {
      success: true,
      message: data.message || "Your contact form has been sent successfully.",
    };
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return {
      success: false,
      message: "There was an error sending your contact form. Please try again later.",
    };
  }
};
