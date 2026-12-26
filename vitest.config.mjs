import { defineConfig } from "vitest/config";

// O `next start` dos testes roda em modo produção/teste e não lê o
// `.env.development`. Carregar aqui coloca as credenciais do banco local no
// ambiente do Vitest, de onde passam para o servidor e para os testes.
process.loadEnvFile(".env.development");

export default defineConfig({
  // Resolve os imports com `@/` usando os `paths` do `jsconfig.json`.
  resolve: { tsconfigPaths: true },
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["tests/global-setup.mjs"],
    testTimeout: 15_000,
    // Falha o teste que termina sem executar nenhum `expect`.
    expect: { requireAssertions: true },
  },
});
