import js from "@eslint/js";
import tsParser from "@typescript-eslint/parser";

const browserGlobals = {
  console: "readonly",
  window: "readonly",
  document: "readonly",
  File: "readonly",
  FormData: "readonly",
  Request: "readonly",
  Buffer: "readonly",
  React: "readonly",
  JSX: "readonly"
};

export default [
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts"] },
  js.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true }
      },
      globals: browserGlobals
    },
    rules: {
      "no-unused-vars": "off",
      "no-undef": "off"
    }
  },
  {
    files: ["**/*.cjs", "**/*.mjs"],
    languageOptions: {
      globals: browserGlobals
    }
  }
];
