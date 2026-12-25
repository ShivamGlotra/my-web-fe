"use client";

import {
  ContactField,
  ContactFormData,
  ContactFormErrors,
  contactSchema,
  getContactFormErrors,
} from "@/lib/validations/contact.schema";
import { SubmitEvent, useEffect, useRef, useState } from "react";
import styles from "./ContactForm.module.scss";
import { submitContactFormToEmail } from "@/lib/api/contact";
import { Alert } from "@/components/Alert";
import { Button } from "@/components/Button";
import { Link } from "@/components/Link/Link";
import { Field } from "@/components/Field";
import { Text } from "@/components/Text";

type Status = "idle" | "invalid" | "submitting" | "success" | "error";

const EMPTY_FORM: ContactFormData = {
  name: "",
  email: "",
  message: "",
};

type ContactFormProps = {
  // The email address to use in the "email me directly" link in the error message as a fallback if the form submission fails.
  email: string;
};
export const ContactForm = ({ email }: ContactFormProps) => {
  const [formData, setFormData] = useState<ContactFormData>(EMPTY_FORM);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [honeypot, setHoneypot] = useState<string>("");
  const [focusRequest, setFocusRequest] = useState(0);
  const alertRef = useRef<HTMLDivElement>(null);

  // moving the focus to the displayed alert
  useEffect(() => {
    if (focusRequest > 0) {
      alertRef.current?.focus();
    }
  }, [focusRequest]);

  const updateFormData = (field: ContactField, value: string) => {
    const newFormData = { ...formData, [field]: value };
    setFormData(newFormData);
    if (attemptedSubmit) setErrors(getContactFormErrors(newFormData));
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    setAttemptedSubmit(true);
    const formErrors = getContactFormErrors(formData);
    setErrors(formErrors);

    if (Object.keys(formErrors).length > 0) {
      setStatus("invalid");
      setFocusRequest((n) => n + 1);
      return;
    }

    // Counter basic bots
    if (honeypot) {
      setStatus("success"); // Pretend to succeed to avoid tipping off bots
      setFocusRequest((n) => n + 1);
      return;
    }

    setStatus("submitting");
    // const result = await submitContactForm(contactSchema.parse(formData));
    const result = await submitContactFormToEmail(contactSchema.parse(formData));
    setStatus(result.success === true ? "success" : "error");
    setFocusRequest((n) => n + 1);
  };

  const reset = () => {
    setFormData(EMPTY_FORM);
    setErrors({});
    setAttemptedSubmit(false);
    setStatus("idle");
  };

  if (status === "success") {
    return (
      <div className={styles.success}>
        <Alert ref={alertRef} tone="success" title="Message Sent">
          Thanks, {formData.name || "there"}. I&apos;ll reply as soon as I can.
        </Alert>
        <Button variant="secondary" onClick={reset}>
          {/* Maybe not allow them to send messages over and over. Add a check for already existing email and limit to 3. Also rate limiting for atleast 24 hours */}
          Send Another message
        </Button>
      </div>
    );
  }

  const errorList = Object.values(errors);

  return (
    <form onSubmit={handleSubmit} noValidate aria-labelledby="contact-form-heading" className={styles.form}>
      {status === "invalid" && errorList.length > 0 && (
        <Alert
          ref={alertRef}
          tone="error"
          title={`Fix ${errorList.length} ${errorList.length === 1 ? "problem" : "problems"} to send your message`}
        >
          <ul>
            {errorList.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </Alert>
      )}
      {status === "error" && (
        <Alert ref={alertRef} tone="error" title="Your message wasn't sent">
          Something went wrong on my side. Try again, or {""}
          <Link href={`mailto:${email}`}>email me directly</Link>.
        </Alert>
      )}
      <Field
        id="contact-name"
        name="name"
        label="Your name"
        autoComplete="name"
        required
        maxLength={100}
        value={formData.name}
        error={errors.name}
        onChange={(value) => updateFormData("name", value)}
      />
      <Field
        id="contact-email"
        name="email"
        type="email"
        label="Your email"
        autoComplete="email"
        required
        value={formData.email}
        error={errors.email}
        onChange={(value) => updateFormData("email", value)}
      />
      <Field
        id="contact-message"
        name="message"
        label="Message"
        hint="At least 10 characters."
        multiline
        required
        maxLength={5000}
        value={formData.message}
        error={errors.message}
        onChange={(value) => updateFormData("message", value)}
      />
      {/* Using a div instead of a Field component for the honeypot field to avoid screen readers picking it up */}
      {/* aria-hidden="true" hides the honeypot field from screen readers */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label> {/* This label is for humans not bots */}
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>
      <Button type="submit" loading={status === "submitting"} className={styles.submit}>
        {status === "submitting" ? "Sending..." : status === "error" ? "Try Again" : "Send Message"}
      </Button>

      <Text size="small" muted>
        Your message is stored so I can reply. <Link href="/privacy">Privacy</Link>
      </Text>
    </form>
  );
};
