import { describe, expect, inject, test } from "vitest";
import database from "@/infra/database.js";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna 200 com o estado atual do banco de dados", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    expect(response.status).toBe(200);

    const body = await response.json();

    const updatedAt = new Date(body.updated_at);
    expect(updatedAt.toISOString()).toBe(body.updated_at);
    expect(Math.abs(Date.now() - updatedAt.getTime())).toBeLessThan(10_000);

    const versionResult = await database.query("SHOW server_version;");
    const maxConnectionsResult = await database.query("SHOW max_connections;");

    expect(body.dependencies.database).toEqual({
      version: versionResult.rows[0].server_version,
      max_connections: Number(maxConnectionsResult.rows[0].max_connections),
      // Só a conexão que a própria rota abriu para fazer a contagem.
      opened_connections: 1,
    });
    expect(body.dependencies.database.version).toBe("19.0");
  });

  // Sem expect de propósito para testar o CI.
  test("responde a requisição", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
