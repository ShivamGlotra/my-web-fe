import "server-only";
import { createClient } from "contentful";

const requireEnv = (name: string): string => {
  const value = process.env[name];

  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. ` + `Add it to .env locally, or to the repository secrets in CI.`,
    );
  }

  return value;
};

export const contentfulClient = createClient({
  space: requireEnv("CONTENTFUL_SPACE_ID"),
  accessToken: requireEnv("CONTENTFUL_DELIVERY_TOKEN"),
  environment: requireEnv("CONTENTFUL_ENVIRONMENT") || "master",
}).withoutUnresolvableLinks;
