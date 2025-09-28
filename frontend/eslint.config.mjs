// eslint.config.mjs
import { defineConfig } from "eslint/config";
import react from "eslint-plugin-react";
import typescriptEslint from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";
import globals from "globals";

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname ?? new URL(".", import.meta.url).pathname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

export default defineConfig([
  // Bring in legacy shareables (recommended, react, ts) via compat:
  ...compat.extends(
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:@typescript-eslint/recommended",
  ),

  // Your project rules
  {
    files: ["**/*.{ts,tsx,js,jsx}"],
    ignores: ["dist/**", "build/**", "node_modules/**"],

    languageOptions: {
        parser: tsParser,
        ecmaVersion: "latest",
        sourceType: "module",
        globals: Object.fromEntries(
            Object.entries({ ...globals.browser, ...globals.node }).map(([k, v]) => [k.trim(), v])
        ),
        parserOptions: { ecmaFeatures: { jsx: true } },
    },

    plugins: {
      react,
      "@typescript-eslint": typescriptEslint,
    },

    rules: {
      // === Naming you requested ===
      // variables -> camelCase
      "@typescript-eslint/naming-convention": [
        "error",

        // Exported consts (treat as global constants) -> UPPER_CASE
        { selector: "variable", modifiers: ["const", "exported"], format: ["UPPER_CASE"] },
        // Classes -> PascalCase
        { selector: "class", format: ["PascalCase"] },

        // (common convention) interfaces/types/enums -> PascalCase
        { selector: "typeLike", format: ["PascalCase"] },

        // All other variables -> camelCase (allow _leading for “unused”)
        { selector: "variable", format: ["camelCase"], leadingUnderscore: "allow" },

        // Parameters -> camelCase (allow _param)
        { selector: "parameter", format: ["camelCase"], leadingUnderscore: "allow" },
      ],

      // package import specifiers must be lowercase
      // (only enforces for *bare* specifiers, not relative "./Foo")

      // React component names in JSX -> PascalCase
      "react/jsx-pascal-case": ["error", { allowNamespace: true }],

      // Your existing prefs
      "react/react-in-jsx-scope": "off",
      "@typescript-eslint/no-explicit-any": "warn",
      "semi": ["error", "always"],
    },
    settings: { react: { version: "detect" } },
  },
]);
