import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

// O AGENTS.md proíbe mocks nos testes: eles fazem requisições de verdade para
// o servidor, que acessa o Postgres de verdade.
const noMocksMessage =
  "Não use mocks nos testes (veja a seção Testes do AGENTS.md).";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.test.js"],
    plugins: { vitest },
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          fn: noMocksMessage,
          spyOn: noMocksMessage,
          mock: noMocksMessage,
          doMock: noMocksMessage,
          mocked: noMocksMessage,
          importMock: noMocksMessage,
          mockObject: noMocksMessage,
          stubGlobal: noMocksMessage,
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
