import { it, expect } from "vitest";
import { emptyShopping, SHOP_CATALOG, setSelected, shoppingLines, shoppingText, preference, normalizeShopping } from "@/lib/domain/shopping";
import { parseEnvelope, serialize } from "@/lib/storage/persist";
import { emptyData } from "@/lib/domain/types";
const item = (id: string) => SHOP_CATALOG.find(i => i.id === id)!;
it("desmarcado nunca é compra/pendência e mantém preferências ao reabrir", () => {
  let plan = setSelected({ ...emptyShopping(), people: 2 }, item("arroz-0"), true);
  plan.choices["arroz-0"] = { selected: true, target: 1200, stock: 500 };
  plan = setSelected(plan, item("arroz-0"), false);
  expect(shoppingLines(plan, 2)).toEqual([]);
  expect(shoppingText(plan, 2)).not.toContain("Arroz branco");
  const loaded = parseEnvelope(serialize({ ...emptyData(), shopping: plan }));
  expect(loaded.status).toBe("ok");
  if (loaded.status === "ok") {
    expect(preference(loaded.data.shopping, "arroz-0")).toMatchObject({ selected: false, target: 1200, stock: 500 });
    expect(shoppingLines(loaded.data.shopping, 2)).toEqual([]);
  }
});
it("seleciona várias proteínas sem desmarcar e divide a cota só entre as escolhidas", () => {
  let plan = setSelected({ ...emptyShopping(), people: 1, days: 3 }, item("proteina-1"), true);
  plan = setSelected(plan, item("proteina-2"), true);
  plan = setSelected(plan, item("proteina-extra-frango-lata"), true);
  const lines = shoppingLines(plan, 1);
  expect(lines).toHaveLength(3);
  expect(lines.map(l => l.required)).toEqual([60, 60, 60]);
  expect(preference(plan, "proteina-1").selected).toBe(true);
  expect(shoppingText(plan, 1)).not.toContain("Salmão");
  plan = setSelected(plan, item("proteina-1"), false);
  expect(shoppingLines(plan, 1).map(l => l.required)).toEqual([90, 90]);
});
it("inclui utilidades e proteínas extras sem marcar nenhuma automaticamente", () => {
  const plan = emptyShopping();
  for (const id of ["utilidade-fosforos", "utilidade-velas", "utilidade-isqueiro", "utilidade-acendedor", "proteina-extra-charque", "proteina-extra-bacalhau-seco"]) {
    expect(item(id)).toBeDefined();
    expect(preference(plan, id).selected).toBe(false);
  }
  expect(new Set(SHOP_CATALOG.map(i => i.id)).size).toBe(SHOP_CATALOG.length);
  expect(normalizeShopping(plan)).toEqual(plan);
});
