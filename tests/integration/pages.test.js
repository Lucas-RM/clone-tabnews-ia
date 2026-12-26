import { describe, expect, inject, test, vi } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test("retorna 200 e mostra a página Em Construção", async () => {
    const response = await fetch(`${baseUrl}/`);
    expect(response.status).toBe(200);

    const html = await response.text();
    expect(html).toContain("Em Construção");
  });
});

describe("GET em um endereço inexistente", () => {
  test("retorna 404", async () => {
    const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);
    expect(response.status).toBe(404);
  });
});

describe("Erros propositais", () => {
  test("usa um mock", () => {
    const mockFetch = vi.fn();
    expect(mockFetch).not.toHaveBeenCalled();
  });

  test("tem um expect que nunca é executado", () => {
    const itens = [];
    itens.forEach((item) => expect(item).toBeDefined());
  });
});
