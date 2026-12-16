import path from "node:path";
import { pathToFileURL } from "node:url";
import { runMigration } from "contentful-migration";

const file = process.argv[2];
const { CONTENTFUL_SPACE_ID, CONTENTFUL_MANAGEMENT_TOKEN, CONTENTFUL_ENVIRONMENT } = process.env;

if (!file) {
  console.error("Usage: npm run contentful:migrate -- contentful/migrations/<file>.mts");
  process.exit(1);
}
if (!CONTENTFUL_SPACE_ID || !CONTENTFUL_MANAGEMENT_TOKEN) {
  console.error("Missing CONTENTFUL_SPACE_ID or CONTENTFUL_MANAGEMENT_TOKEN in .env");
  process.exit(1);
}

const { default: migrationFunction } = await import(pathToFileURL(path.resolve(file)).href);

console.log(`Running ${file} on environment "${CONTENTFUL_ENVIRONMENT}"...`);

try {
  await runMigration({
    migrationFunction,
    spaceId: CONTENTFUL_SPACE_ID,
    accessToken: CONTENTFUL_MANAGEMENT_TOKEN,
    environmentId: CONTENTFUL_ENVIRONMENT,
    yes: false, // it is false by default, but we can set it to true to skip the confirmation prompt
  });

  console.log(`Migration ${file} completed successfully.`);
} catch (error) {
  console.error("Migration failed:", error instanceof Error ? error.message : error);
  process.exit(1);
}
