import { getSiteSettings } from "@/lib/contentful";
import { SITE_URL } from "@/lib/metadata";

export const PersonJsonLd = async () => {
  const site = await getSiteSettings();

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: `${site.firstName} ${site.lastName}`,
    url: SITE_URL,
    jobTitle: site.role,
    sameAs: site.socialLinks.map((link) => link.href),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
    />
  );
};
