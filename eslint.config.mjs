import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  prettier,
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/lib/contentful/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "contentful",
              message: "Use the getters from @/lib/contentful instead.",
            },
            { name: "contentful-management", message: "Only for contentful/scripts, never the site." },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;
