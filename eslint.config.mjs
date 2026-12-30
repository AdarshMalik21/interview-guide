import js from "@eslint/js";
import ts from "typescript-eslint";
export default [
  { ignores: ["out/**", "dist/**", "coverage/**"] },
  js.configs.recommended,
  ...ts.configs.recommended,
  {
    files: ["tests/smoke.cjs"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
    languageOptions: {
      globals: {
        require: "readonly",
        console: "readonly",
        setTimeout: "readonly",
      },
    },
  },
];
