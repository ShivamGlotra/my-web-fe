import type { EntryFieldTypes, EntrySkeletonType } from "contentful";

// Shared shorthands - commonly used field types
type SymbolList = EntryFieldTypes.Array<EntryFieldTypes.Symbol>;
type RefList<T extends EntrySkeletonType> = EntryFieldTypes.Array<EntryFieldTypes.EntryLink<T>>;

// Referenced by other entries - SocialLink is referenced by SiteSettings
export type SocialLinkSkeleton = EntrySkeletonType<
  {
    label: EntryFieldTypes.Symbol;
    href: EntryFieldTypes.Symbol;
    icon: EntryFieldTypes.Symbol;
  },
  "socialLink"
>;

export type LearningSkeleton = EntrySkeletonType<
  {
    lead: EntryFieldTypes.Symbol;
    text: EntryFieldTypes.Text;
  },
  "learning"
>;

export type AboutEntrySkeleton = EntrySkeletonType<
  {
    label: EntryFieldTypes.Symbol;
    title: EntryFieldTypes.Symbol;
    body: EntryFieldTypes.Text;
    photo?: EntryFieldTypes.AssetLink;
    learnings?: RefList<LearningSkeleton>;
  },
  "aboutEntry"
>;

export type SiteSettingsSkeleton = EntrySkeletonType<
  {
    internalName: EntryFieldTypes.Symbol;
    firstName: EntryFieldTypes.Symbol;
    middleName?: EntryFieldTypes.Symbol;
    lastName: EntryFieldTypes.Symbol;
    role: EntryFieldTypes.Symbol;
    location: EntryFieldTypes.Symbol;
    email: EntryFieldTypes.Symbol;
    availabilityOpen: EntryFieldTypes.Boolean;
    availabilityLabel?: EntryFieldTypes.Symbol;
    availabilityDetail?: EntryFieldTypes.Symbol;
    affiliations?: SymbolList;
    cv?: EntryFieldTypes.AssetLink;
    socialLinks?: RefList<SocialLinkSkeleton>;
    footerTagline?: EntryFieldTypes.Symbol;
    seoTitle?: EntryFieldTypes.Symbol;
    seoDescription?: EntryFieldTypes.Symbol;
  },
  "siteSettings"
>;

export type HeroSkeleton = EntrySkeletonType<
  {
    eyebrow?: EntryFieldTypes.Symbol;
    headline: EntryFieldTypes.Symbol;
    intro: EntryFieldTypes.Text;
    question?: EntryFieldTypes.Symbol;
    photo: EntryFieldTypes.AssetLink;
  },
  "hero"
>;

export type AboutSkeleton = EntrySkeletonType<
  {
    lead: EntryFieldTypes.Text;
    paragraphs: EntryFieldTypes.Text;
    timeline?: RefList<AboutEntrySkeleton>;
  },
  "about"
>;

export type ContactSkeleton = EntrySkeletonType<
  {
    title: EntryFieldTypes.Symbol;
    body: EntryFieldTypes.Text;
  },
  "contact"
>;

export type PrincipleSkeleton = EntrySkeletonType<
  {
    title: EntryFieldTypes.Symbol;
    description: EntryFieldTypes.Text;
    illustration?: EntryFieldTypes.AssetLink;
    order: EntryFieldTypes.Integer;
  },
  "principle"
>;

export type SkillGroupSkeleton = EntrySkeletonType<
  {
    label: EntryFieldTypes.Symbol;
    items: SymbolList;
    order: EntryFieldTypes.Integer;
  },
  "skillGroup"
>;

export type ProjectSkeleton = EntrySkeletonType<
  {
    slug: EntryFieldTypes.Symbol;
    title: EntryFieldTypes.Symbol;
    category: EntryFieldTypes.Symbol<"web" | "mobile" | "desktop" | "ml">;
    status: EntryFieldTypes.Symbol<"in-progress" | "completed">;
    date?: EntryFieldTypes.Date;
    summary: EntryFieldTypes.Text;
    highlights: SymbolList;
    stack?: SymbolList;
    stat?: EntryFieldTypes.Symbol;
    featured: EntryFieldTypes.Boolean;
    githubUrl?: EntryFieldTypes.Symbol;
    liveUrl?: EntryFieldTypes.Symbol;
    cover?: EntryFieldTypes.AssetLink;
    overview?: EntryFieldTypes.Text;
    learned?: SymbolList;
    order: EntryFieldTypes.Integer;
  },
  "project"
>;

export type ExperienceSkeleton = EntrySkeletonType<
  {
    role: EntryFieldTypes.Symbol;
    company: EntryFieldTypes.Symbol;
    location?: EntryFieldTypes.Symbol;
    start: EntryFieldTypes.Date;
    end?: EntryFieldTypes.Date; // empty = "Present"
    kind: EntryFieldTypes.Symbol<"developer" | "background">;
    employmentType?: EntryFieldTypes.Symbol<"contract" | "internship" | "full-time">;
    highlights?: SymbolList;
    stack?: SymbolList;
  },
  "experience"
>;
