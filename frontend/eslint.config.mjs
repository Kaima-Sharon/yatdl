// eslint.config.mjs
import { defineConfig } from "eslint/config";
import react from "eslint-plugin-react";
import typescriptEslint from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";
import globals from "globals";

//import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname ?? new URL(".", import.meta.url).pathname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

export default defineConfig([
  // Legacy shareables via compat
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
      "@typescript-eslint/naming-convention": [
        "error",
        { selector: "variable", modifiers: ["const", "exported"], format: ["UPPER_CASE"] },
        { selector: "class", format: ["PascalCase"] },
        { selector: "typeLike", format: ["PascalCase"] },
        { selector: "variable", format: ["camelCase"], leadingUnderscore: "allow" },
        { selector: "parameter", format: ["camelCase"], leadingUnderscore: "allow" },
      ],
      "react/jsx-pascal-case": ["error", { allowNamespace: true }],
      "react/react-in-jsx-scope": "off",
      "@typescript-eslint/no-explicit-any": "warn",
      "semi": ["error", "always"],
    },
    settings: { react: { version: "detect" } },
  },

  //eslintPluginPrettierRecommended,
]);
