import "server-only";
import type { Asset } from "contentful";
import type {
  SiteSettings,
  SocialLink,
  Hero,
  About,
  AboutEntry,
  ContactContent,
  Experience,
  Principle,
  Project,
  ImageAsset,
  SkillGroup,
} from "@/types/content";
import type { SiteSettingsEntry } from "@/lib/contentful/queries/singleton/siteSettings";
import type { HeroEntry } from "@/lib/contentful/queries/singleton/hero";
import type { ProjectsEntry } from "@/lib/contentful/queries/collections/projects";
import type { PrinciplesEntry } from "@/lib/contentful/queries/collections/principles";
import type { ExperienceEntry } from "@/lib/contentful/queries/collections/experience";
import type { AboutCmsEntry, TimelineCmsEntry } from "@/lib/contentful/queries/singleton/about";
import { SkillGroupsEntry } from "@/lib/contentful/queries/collections/skillGroups";
import { yearToMonth } from "@/lib/format";
import { ContactEntry } from "@/lib/contentful/queries/singleton/contact";

// Shared type for assets
type ResolvedAsset = Asset<"WITHOUT_LINK_RESOLUTION">;

// Removing the undefined from arrays
export const isDefined = <T>(value: T | undefined): value is T => value !== undefined;

// Add https:// to the beginning of a URL if it doesn't already have it
export const assetUrl = (asset: ResolvedAsset | undefined): string | undefined => {
  const url = asset?.fields.file?.url;
  if (typeof url !== "string") return undefined;
  return url.startsWith("//") ? `https:${url}` : url;
};

const mapImageAsset = (asset: ResolvedAsset | undefined, useIn: string): ImageAsset | undefined => {
  if (!asset) return undefined;

  const url = assetUrl(asset);
  const size = asset.fields.file?.details?.image;
  const alt = asset.fields.description?.trim();

  if (!url || !size || !alt) {
    console.warn(`Missing required fields for image asset in ${useIn}. Asset ID: ${asset.sys.id}`);
    return undefined;
  }

  return {
    url,
    alt,
    width: size.width,
    height: size.height,
  };
};

const splitPargraphs = (text: string): string[] =>
  text
    .split(/\r?\n\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);

const SOCIAL_ICONS = ["github", "linkedin"] as const;

export const isSocialIcon = (value: string): value is SocialLink["icon"] =>
  (SOCIAL_ICONS as readonly string[]).includes(value);

export const mapSiteSettings = (entry: SiteSettingsEntry): SiteSettings => {
  const fields = entry.fields;

  const socialLinks = (fields.socialLinks ?? []).filter(isDefined).flatMap((link): SocialLink[] => {
    const { label, href, icon } = link.fields;

    if (!isSocialIcon(icon)) {
      throw new Error(`Invalid social link icon: ${icon}`);
    }

    return [
      {
        label,
        href,
        icon,
      },
    ];
  });

  return {
    firstName: fields.firstName,
    middleName: fields.middleName,
    lastName: fields.lastName,
    role: fields.role,
    location: fields.location,
    email: fields.email,
    availability: {
      open: fields.availabilityOpen,
      label: fields.availabilityLabel ?? "",
    },
    availabilityDetail: fields.availabilityDetail,
    affiliations: fields.affiliations ?? [],
    cvUrl: assetUrl(fields.cv) ?? "",
    socialLinks,
    footerTagline: fields.footerTagline ?? "",
    seo:
      fields.seoTitle || fields.seoDescription
        ? {
            title: fields.seoTitle ?? "",
            description: fields.seoDescription ?? "",
          }
        : undefined,
  };
};

export const mapHero = ({ fields }: HeroEntry): Hero => ({
  eyebrow: fields.eyebrow ?? "",
  headline: fields.headline ?? "",
  intro: fields.intro ?? "",
  question: fields.question ?? "",
  photo: mapImageAsset(fields.photo, "Hero"),
});

const mapTimelineEntry = ({ sys, fields }: TimelineCmsEntry): AboutEntry => ({
  id: sys.id,
  label: fields.label ?? "",
  title: fields.title ?? "",
  body: fields.body ?? "",
  photo: mapImageAsset(fields.photo, "AboutEntry"),
  learnings: (fields.learnings ?? []).filter(isDefined).map((learning) => ({
    lead: learning.fields.lead ?? "",
    text: learning.fields.text ?? "",
  })),
});

export const mapAbout = ({ fields }: AboutCmsEntry): About => ({
  lead: fields.lead,
  paragraphs: splitPargraphs(fields.paragraphs ?? ""),
  timeline: (fields.timeline ?? []).filter(isDefined).map(mapTimelineEntry),
});

export const mapPrinciple = ({ sys, fields }: PrinciplesEntry): Principle => ({
  id: sys.id,
  title: fields.title ?? "",
  description: fields.description ?? "",
  illustration: mapImageAsset(fields.illustration, `principle ${fields.title}`),
});

export const mapSkillGroup = ({ fields }: SkillGroupsEntry): SkillGroup => ({
  label: fields.label ?? "",
  items: fields.items ?? [],
});

export const mapProjects = ({ fields }: ProjectsEntry): Project => ({
  slug: fields.slug,
  title: fields.title,
  category: fields.category,
  status: fields.status,
  date: fields.date ? yearToMonth(fields.date) : undefined,
  summary: fields.summary,
  highlights: fields.highlights,
  stack: fields.stack ?? [],
  stat: fields.stat,
  featured: fields.featured ?? false,
  links: { github: fields.githubUrl, live: fields.liveUrl },
  cover: mapImageAsset(fields.cover, `project "${fields.title}"`),
  overview: fields.overview,
  learned: fields.learned,
});

export const mapExperience = ({ sys, fields }: ExperienceEntry): Experience => ({
  id: sys.id,
  role: fields.role,
  company: fields.company,
  location: fields.location ?? "",
  start: yearToMonth(fields.start),
  end: fields.end ? yearToMonth(fields.end) : null, // null means "present"
  kind: fields.kind,
  type: fields.employmentType,
  highlights: fields.highlights ?? [],
  stack: fields.stack ?? [],
});

export const mapContact = ({ fields }: ContactEntry): ContactContent => ({
  title: fields.title,
  body: fields.body,
});
