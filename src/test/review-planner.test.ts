import { describe, it, expect } from "vitest";
import { emptyShopping, SHOP_CATALOG, setSelected, shoppingLines, shoppingText, parseShopAmount, packageHint, normalizeShopping } from "@/lib/domain/shopping";
import { shoppingPdf } from "@/lib/shopping-pdf";
const item = (id: string) => SHOP_CATALOG.find(i => i.id === id)!;
describe("unidades e cotas revisadas", () => {
  it("converte kg/g e L/mL; rejeita conversão peso-volume, texto inválido e unidade fracionária", () => {
    expect(parseShopAmount("1", "g", "kg")).toBe(1000);
    expect(parseShopAmount("1kg", "g", "kg")).toBe(1000);
    expect(parseShopAmount("1,5 L", "mL", "L")).toBe(1500);
    expect(parseShopAmount("250ml", "L", "L")).toBe(.25);
    expect(parseShopAmount("1 lata", "g", "kg", 120)).toBe(120);
    expect(() => parseShopAmount("1L", "g", "kg")).toThrow();
    expect(() => parseShopAmount("abc", "g", "kg")).toThrow();
    expect(() => parseShopAmount("1,5", "un", "un")).toThrow();
  });
  it("compartilha arroz e massa, conserva meta manual e desconta estoque", () => {
    let plan: ReturnType<typeof emptyShopping> = { ...emptyShopping(), people: 4, days: 7 };
    plan = setSelected(plan, item("arroz-0"), true);
    plan = setSelected(plan, item("massa-0"), true);
    const lines = shoppingLines(plan, 0);
    expect(lines.reduce((n, l) => n + l.required!, 0)).toBe(4200);
    expect(lines[0]!.required).toBe(2100);
    plan.choices["arroz-0"] = { selected: true, target: 3000, stock: 1000 };
    expect(shoppingLines(plan, 0)[0]).toMatchObject({ required: 3000, missing: 2000, manual: true });
  });
  it("categoriza leguminosas e identifica enlatados sem mudar o estoque de gramas para latas", () => {
    expect(item("legume-pronto-0").category).toBe("graos");
    expect(item("feijao-0").category).toBe("graos");
    expect(item("proteina-1").name).toBe("Atum em lata");
    expect(item("proteina-1").unit).toBe("g");
    expect(packageHint(item("proteina-1"), 300, 100)).toContain("3 lata(s) de 100 g");
    expect(item("leite-condensado").category).toBe("leites");
    const plan = setSelected({ ...emptyShopping(), people: 1 }, item("proteina-1"), true);
    plan.choices["proteina-1"]!.packageSize = 100;
    expect(shoppingText(plan, 0)).toContain("peso útil/drenado");
    plan.choices["proteina-1"]!.packageSize = -1;
    expect(() => normalizeShopping(plan)).toThrow();
  });
  it("gera PDF real com múltiplas páginas a partir do mesmo texto da cópia", () => {
    const pdf = shoppingPdf("LISTA DE COMPRAS\n" + Array.from({ length: 130 }, (_, i) => `Item ${i + 1} - 1 kg`).join("\n"));
    expect(pdf.getNumberOfPages()).toBeGreaterThan(1);
    expect(pdf.output()).toMatch(/^%PDF/);
    expect(pdf.output()).toContain("Item 130");
  });
});
