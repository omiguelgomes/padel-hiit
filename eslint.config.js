const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const globals = require("globals");

module.exports = defineConfig([
  // The edge function's entry point runs on Deno and imports from URLs.
  { ignores: ["dist/*", "supabase/functions/*/index.ts"] },
  expoConfig,
  {
    files: ["scripts/**/*.mjs"],
    languageOptions: { globals: globals.node },
  },
  {
    // jest.mock() factories run before imports and can only use require().
    files: ["**/__tests__/**"],
    rules: {
      "import/first": "off",
      "react/display-name": "off",
      "@typescript-eslint/no-require-imports": "off",
    },
  },
]);
