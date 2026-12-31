// Creates Every content type needed for this project and skips the ones that already exists
import type { ContentType, MigrationFunction } from "contentful-migration";

type Field = ReturnType<ContentType["createField"]>;
type Validations = Parameters<Field["validations"]>[0];

type Options = {
  required?: boolean;
  max?: number;
  help?: string;
  validations?: Validations;
};

// Field helpers for all the common field types used in this project

const HTTPS: Validations[number] = {
  regexp: { pattern: "^https://" },
  message: "URL must start with https://",
};

const text = (t: ContentType, id: string, name: string, { required = false, max, validations = [] }: Options = {}) =>
  t
    .createField(id)
    .name(name)
    .type("Symbol")
    .required(required)
    .validations([...(max ? [{ size: { max } }] : []), ...validations]);

const longText = (t: ContentType, id: string, name: string, { required = false, max, help }: Options = {}): void => {
  t.createField(id)
    .name(name)
    .type("Text")
    .required(required)
    .validations(max ? [{ size: { max } }] : []);
  if (help) t.changeFieldControl(id, "builtin", "multipleLine", { helpText: help });
};

const textList = (t: ContentType, id: string, name: string, { required = false }: Options = {}) =>
  t.createField(id).name(name).type("Array").required(required).items({ type: "Symbol" });

const oneOf = (t: ContentType, id: string, name: string, values: string[], { required = true }: Options = {}) =>
  t
    .createField(id)
    .name(name)
    .type("Symbol")
    .required(required)
    .validations([{ in: values }]);

const yesNo = (t: ContentType, id: string, name: string, { required = false }: Options = {}) =>
  t.createField(id).name(name).type("Boolean").required(required);

const order = (t: ContentType) => {
  t.createField("order").name("Order").type("Integer").required(true);
  t.changeFieldControl("order", "builtin", "numberEditor", { helpText: "Lower numbers show first." });
};

const date = (t: ContentType, id: string, name: string, { required = false, help }: Options = {}) => {
  t.createField(id).name(name).type("Date").required(required);
  t.changeFieldControl(id, "builtin", "datePicker", { format: "dateonly", ...(help ? { helpText: help } : {}) });
};

const image = (t: ContentType, id: string, name: string, { required = false }: Options = {}) =>
  t
    .createField(id)
    .name(name)
    .type("Link")
    .linkType("Asset")
    .required(required)
    .validations([{ linkMimetypeGroup: ["image"] }]);

const pdf = (t: ContentType, id: string, name: string, { required = false }: Options = {}) =>
  t
    .createField(id)
    .name(name)
    .type("Link")
    .linkType("Asset")
    .required(required)
    .validations([{ linkMimetypeGroup: ["pdfdocument"] }]);

const refs = (t: ContentType, id: string, name: string, types: string[], { required = false }: Options = {}) =>
  t
    .createField(id)
    .name(name)
    .type("Array")
    .required(required)
    .items({ type: "Link", linkType: "Entry", validations: [{ linkContentType: types }] });

const initialModel: MigrationFunction = async function (migration, context) {
  if (!context) throw new Error("Run this through npm run contentful:migrate");

  // Check if the content type already exists
  const { items } = await context.makeRequest({ method: "GET", url: `/content_types?limit=1000` });
  const existingContentTypes = new Set<string>(items.map((item: { sys: { id: string } }) => item.sys.id));

  const createType = (id: string, name: string, displayField: string, addFields: (t: ContentType) => void) => {
    if (existingContentTypes.has(id)) {
      console.log(`Content type ${id} already exists. Skipping creation.`);
      return;
    }
    const contentType = migration.createContentType(id).name(name);
    addFields(contentType);
    contentType.displayField(displayField);
  };

  createType("socialLink", "Social link", "label", (t) => {
    text(t, "label", "Label", { required: true });
    text(t, "href", "URL", { required: true, validations: [HTTPS] });
    oneOf(t, "icon", "Icon", ["github", "linkedin"]);
  });

  createType("learning", "Learning", "lead", (t) => {
    text(t, "lead", "Lead", { required: true, max: 80 });
    text(t, "text", "Text", { required: true });
  });

  createType("aboutEntry", "About timeline entry", "title", (t) => {
    text(t, "label", "Label", { required: true });
    text(t, "title", "Title", { required: true });
    longText(t, "body", "Body", { required: true });
    image(t, "photo", "Photo");
    refs(t, "learnings", "Learnings", ["learning"]);
  });

  createType("siteSettings", "Site settings", "internalName", (t) => {
    text(t, "internalName", "Internal name", { required: true });
    text(t, "firstName", "First name", { required: true });
    text(t, "lastName", "Last name", { required: true });
    text(t, "role", "Role", { required: true });
    text(t, "location", "Location", { required: true });
    text(t, "email", "Email", {
      required: true,
      validations: [{ regexp: { pattern: "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$" }, message: "Enter a valid email" }],
    });
    yesNo(t, "availabilityOpen", "Open to work", { required: true });
    text(t, "availabilityLabel", "Availability label", { required: true });
    text(t, "availabilityDetail", "Availability detail");
    textList(t, "affiliations", "Affiliations");
    pdf(t, "cv", "CV", { required: true });
    refs(t, "socialLinks", "Social links", ["socialLink"]);
    text(t, "footerTagline", "Footer tagline", { required: true });
    text(t, "seoTitle", "SEO title", { required: true, max: 70 });
    text(t, "seoDescription", "SEO description", { required: true, max: 160 });
  });

  createType("hero", "Hero", "headline", (t) => {
    text(t, "eyebrow", "Eyebrow", { required: true });
    text(t, "headline", "Headline", { required: true, max: 90 });
    longText(t, "intro", "Intro", { required: true });
    text(t, "question", "Question (shown in bold)", { required: true });
    image(t, "photo", "Photo");
  });

  createType("about", "About", "lead", (t) => {
    longText(t, "lead", "Lead", { required: true });
    longText(t, "paragraphs", "Paragraphs", {
      required: true,
      help: "Separate paragraphs with a blank line.",
    });
    refs(t, "timeline", "Timeline", ["aboutEntry"], { required: true });
  });

  createType("principle", "Principle", "title", (t) => {
    text(t, "title", "Title", { required: true });
    longText(t, "description", "Description", { required: true, max: 200 });
    image(t, "illustration", "Illustration");
    order(t);
  });

  createType("skillGroup", "Skill group", "label", (t) => {
    text(t, "label", "Label", { required: true });
    textList(t, "items", "Items", { required: true });
    order(t);
  });

  createType("project", "Project", "title", (t) => {
    text(t, "title", "Title", { required: true });
    text(t, "slug", "Slug", {
      required: true,
      validations: [
        { unique: true },
        {
          regexp: { pattern: "^[a-z0-9]+(-[a-z0-9]+)*$" },
          message: "Lowercase words joined by hyphens, e.g. workout-app",
        },
      ],
    });
    oneOf(t, "category", "Category", ["web", "mobile", "desktop", "ml"]);
    oneOf(t, "status", "Status", ["in-progress", "completed"]);
    date(t, "date", "Completed (month)", { help: "Pick any day in the month. Leave empty while in progress." });
    longText(t, "summary", "Summary", { required: true, max: 220 });
    textList(t, "highlights", "Highlights", { required: true });
    textList(t, "stack", "Tech stack (most important first)", { required: true });
    text(t, "stat", "Stat (e.g. 117 commits)");
    yesNo(t, "featured", "Featured");
    text(t, "githubUrl", "GitHub URL", { validations: [HTTPS] });
    text(t, "liveUrl", "Live URL", { validations: [HTTPS] });
    image(t, "cover", "Cover image");
    longText(t, "overview", "Overview (project page)");
    textList(t, "learned", "What I learned (project page)");
    order(t);
  });

  createType("experience", "Experience", "company", (t) => {
    text(t, "role", "Role", { required: true });
    text(t, "company", "Company", { required: true });
    text(t, "location", "Location", { required: true });
    date(t, "start", "Start (month)", { required: true, help: "Pick any day in the month." });
    date(t, "end", "End (month)", { help: "Leave empty if this is my current role." });
    oneOf(t, "kind", "Kind", ["developer", "background"]);
    oneOf(t, "employmentType", "Employment type", ["contract", "internship", "full-time"], { required: false });
    textList(t, "highlights", "Highlights (strongest first)", { required: true });
    textList(t, "stack", "Tech stack (strongest first)");
  });

  createType("contact", "Contact", "title", (t) => {
    text(t, "title", "Title", { required: true });
    longText(t, "body", "Body", { required: true });
  });
};

export default initialModel;
