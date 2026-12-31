import { readFile } from "node:fs/promises";
import { createClient } from "contentful-management";
import * as data from "../../src/lib/contentful/seed-data.ts";

const {
  CONTENTFUL_SPACE_ID,
  CONTENTFUL_MANAGEMENT_TOKEN,
  CONTENTFUL_ENVIRONMENT = "master",
  CONTENTFUL_LOCALE = "en-US",
} = process.env;

if (!CONTENTFUL_SPACE_ID || !CONTENTFUL_MANAGEMENT_TOKEN) {
  console.error("Missing CONTENTFUL_SPACE_ID or CONTENTFUL_MANAGEMENT_TOKEN in .env");
  process.exit(1);
}

// Plain client: space and environment set once as defaults for every call
const client = createClient(
  { accessToken: CONTENTFUL_MANAGEMENT_TOKEN },
  { type: "plain", defaults: { spaceId: CONTENTFUL_SPACE_ID, environmentId: CONTENTFUL_ENVIRONMENT } },
);

type Fields = Record<string, unknown>;

const localizedFields = (fields: Fields) => {
  const result: Record<string, Record<string, unknown>> = {};
  for (const [key, value] of Object.entries(fields)) {
    if (value !== undefined && value !== null) result[key] = { [CONTENTFUL_LOCALE]: value };
  }
  return result;
};

// reference to another entry
const link = (id: string, linkType: "Entry" | "Asset" = "Entry") => ({
  sys: {
    type: "Link",
    linkType,
    id,
  },
});

/** "2025-06" → "2025-06-01" (Contentful Date fields need a full date) */
const toDate = (yearMonth?: string | null) => (yearMonth ? `${yearMonth}-01` : undefined);

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function isNotFound(error: unknown) {
  return typeof error === "object" && error !== null && "name" in error && error.name === "NotFound";
}

// creating an entry with a unique id and skip if it already exists
const createEntry = async (contentType: string, id: string, fields: Fields, { publish = true } = {}) => {
  try {
    await client.entry.get({
      entryId: id,
    });
    console.log(`  skip    ${contentType} ${id} (already exists)`);
    return id;
  } catch (error) {
    if (!isNotFound(error)) throw error;
  }

  const entry = await client.entry.createWithId(
    {
      contentTypeId: contentType,
      entryId: id,
    },
    {
      fields: localizedFields(fields),
    },
  );
  if (publish) await client.entry.publish({ entryId: id }, entry);
  console.log(`  created ${contentType} ${id}`);
  return id;
};

const upsertCv = async (title: string) => {
  const id = "cv";
  try {
    await client.asset.get({ assetId: id });
    console.log(`  skip    asset ${id} (already exists)`);
    return id;
  } catch (error) {
    if (!isNotFound(error)) throw error;
  }

  let file: Buffer;
  try {
    file = await readFile("public/cv.pdf");
  } catch {
    console.warn("  warn    public/cv.pdf not found: siteSettings will be left as a draft");
    return undefined;
  }

  const upload = await client.upload.create({}, { file: new Uint8Array(file).buffer });
  const asset = await client.asset.createWithId(
    { assetId: id },
    {
      fields: {
        title: { [CONTENTFUL_LOCALE]: title },
        file: {
          [CONTENTFUL_LOCALE]: {
            contentType: "application/pdf",
            fileName: "cv.pdf",
            uploadFrom: { sys: { type: "Link", linkType: "Upload", id: upload.sys.id } },
          },
        },
      },
    },
  );
  const processed = await client.asset.processForAllLocales({}, asset);
  await client.asset.publish({ assetId: id }, processed);
  console.log(`  created asset ${id}`);
  return id;
};

// ---------- Content (referenced entries first) ----------

console.log(`Seeding environment "${CONTENTFUL_ENVIRONMENT}"...`);

// Site settings + social links
const site = data.siteSettings;
const firstName = site.firstName;
const lastName = site.lastName;

const socialLinkIds: string[] = [];
for (const social of site.socialLinks) {
  socialLinkIds.push(
    await createEntry("socialLink", `social-${social.icon}`, {
      label: social.label,
      href: social.href,
      icon: social.icon,
    }),
  );
}

const cvId = await upsertCv(`${firstName} ${lastName} CV`);

await createEntry(
  "siteSettings",
  "site-settings",
  {
    internalName: "Site settings",
    firstName,
    lastName,
    role: site.role,
    location: site.location,
    email: site.email,
    availabilityOpen: site.availability.open,
    availabilityLabel: site.availability.label,
    availabilityDetail: site.availabilityDetail,
    affiliations: site.affiliations,
    cv: cvId ? link(cvId, "Asset") : undefined,
    socialLinks: socialLinkIds.map((id) => link(id)),
    footerTagline: site.footerTagline,
    seoTitle: site.seo.title,
    seoDescription: site.seo.description,
  },
  { publish: Boolean(cvId) }, // the CV is required, so without it this stays a draft
);

// Hero
await createEntry("hero", "hero", {
  eyebrow: data.hero.eyebrow,
  headline: data.hero.headline,
  intro: data.hero.intro,
  question: data.hero.question,
});

// About: learnings → timeline entries → about
const timelineIds: string[] = [];
for (const entry of data.about.timeline) {
  const learningIds: string[] = [];
  for (const [index, learning] of (entry.learnings ?? []).entries()) {
    learningIds.push(
      await createEntry("learning", `learning-${entry.id}-${index + 1}`, {
        lead: learning.lead,
        text: learning.text,
      }),
    );
  }

  timelineIds.push(
    await createEntry("aboutEntry", `about-${entry.id}`, {
      label: entry.label,
      title: entry.title,
      body: entry.body,
      learnings: learningIds.length > 0 ? learningIds.map((id) => link(id)) : undefined,
    }),
  );
}

await createEntry("about", "about", {
  lead: data.about.lead,
  paragraphs: data.about.paragraphs.join("\n\n"),
  timeline: timelineIds.map((id) => link(id)),
});

// Principles
for (const [index, principle] of data.principles.entries()) {
  await createEntry("principle", `principle-${principle.id}`, {
    title: principle.title,
    description: principle.description,
    order: index + 1,
  });
}

// Skill groups
for (const [index, group] of data.skillGroups.entries()) {
  await createEntry("skillGroup", `skills-${slugify(group.label)}`, {
    label: group.label,
    items: group.items,
    order: index + 1,
  });
}

// Projects
for (const [index, project] of data.projects.entries()) {
  await createEntry("project", `project-${project.slug}`, {
    title: project.title,
    slug: project.slug,
    category: project.category,
    status: project.status,
    date: toDate(project.date),
    summary: project.summary,
    highlights: project.highlights,
    stack: project.stack,
    stat: project.stat,
    featured: project.featured ?? false,
    githubUrl: project.links?.github,
    overview: project.overview,
    learned: project.learned,
    order: index + 1,
  });
}

// Experience
for (const job of data.experience) {
  await createEntry("experience", `experience-${job.id}`, {
    role: job.role,
    company: job.company,
    location: job.location,
    start: toDate(job.start),
    end: toDate(job.end),
    kind: job.kind,
    highlights: job.highlights,
    stack: job.stack,
  });
}

// Contact
await createEntry("contact", "contact", {
  title: data.contact.title,
  body: data.contact.body,
});

console.log("Done.");
