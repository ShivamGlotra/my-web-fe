import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Heading } from "@/components/Heading";
import { Section } from "@/components/Section";
import { getContactContent, getSiteSettings } from "@/lib/contentful";
import { ContactForm } from "@/components/ContactForm";
import { Text } from "@/components/Text";
import Link from "next/link";
import styles from "./ContactSection.module.scss";

const FEATURES = {
  contactForm: process.env.NODE_ENV !== "production", // Disable contact form in production until we have a backend to handle it
} as const;

export const ContactSection = async () => {
  const [contact, site] = await Promise.all([getContactContent(), getSiteSettings()]);

  const mailto = `mailto:${site.email}`;

  return (
    <Section id="contact" labelledBy="contact-heading">
      <div className={styles.grid}>
        <div className={styles.intro}>
          <hgroup className={styles.titleGroup}>
            <Text size="label" accent>
              Contact
            </Text>
            <Heading level={2} id="contact-heading" className={styles.title}>
              {contact.title}
            </Heading>
          </hgroup>
          <Text muted className={styles.body}>
            {contact.body}
          </Text>
          <div className={styles.actions}>
            <Button href={mailto}>Email me</Button>
            {site.socialLinks.map((link) => (
              <Button key={link.href} href={link.href} variant="secondary">
                {link.label}
              </Button>
            ))}
          </div>
          <Link href={mailto}>{site.email}</Link>
        </div>

        {FEATURES.contactForm && (
          <Card padding="lg" className={styles.formCard}>
            <Heading level={3} size="md" id="contact-form-heading">
              Send a message
            </Heading>
            <ContactForm email={site.email} />
          </Card>
        )}
      </div>
    </Section>
  );
};
