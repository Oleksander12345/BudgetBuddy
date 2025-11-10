// eslint.config.js
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";

export default [
  // 1. Спочатку кажемо, що деякі шляхи взагалі не лінтимо
  {
    ignores: [
      "node_modules",
      ".next",
      "dist",
      "src/generated/**",
      "prisma/**",              // ← додали
      "src/**/generated/**",    // ← про всяк випадок
      "next-env.d.ts",
    ],
  },

  // 2. База для JS
  js.configs.recommended,

  // 3. База для TS
  ...tseslint.configs.recommended,

  // 4. Наші правила для React/TS
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parserOptions: {
        project: "./tsconfig.json",
      },
    },
    settings: {
      react: { version: "detect" },
    },
    plugins: {
      react,
      "react-hooks": reactHooks,
    },
    rules: {
      "react/jsx-uses-react": "off",
      "react/react-in-jsx-scope": "off",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // пом’якшуємо TS-строгість
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-empty-object-type": "warn",
      "@typescript-eslint/no-wrapper-object-types": "warn",

      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
    },
  },
];
