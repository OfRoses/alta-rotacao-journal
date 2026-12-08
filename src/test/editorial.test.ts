import { describe, expect, it } from "vitest";

import { articles, type ArticleCategory } from "@/data/editorial";

describe("Conteúdo editorial", () => {
  it("oferece pelo menos oito matérias completas", () => {
    expect(articles.length).toBeGreaterThanOrEqual(8);
    for (const article of articles) {
      expect(article.body.length).toBeGreaterThanOrEqual(3);
      expect(article.gallery.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("mantém os dados técnicos solicitados do Revuelto", () => {
    const revuelto = articles.find((article) => article.id === "lamborghini-revuelto");
    expect(revuelto?.specs).toEqual([
      { label: "Potência", value: "1.015 cv" },
      { label: "Motor", value: "V12 6.5 híbrido" },
      { label: "0–100 km/h", value: "2,5 s" },
      { label: "Vel. máxima", value: "350 km/h" },
    ]);
  });

  it("retorna somente matérias da categoria selecionada", () => {
    const category: ArticleCategory = "Testes de Pista";
    const filtered = articles.filter((article) => article.category === category);
    expect(filtered.length).toBe(3);
    expect(filtered.every((article) => article.category === category)).toBe(true);
  });
});
