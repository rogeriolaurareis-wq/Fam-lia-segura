/** Local shopping planning. Rates are adjustable editorial estimates, not a complete diet. */
export const SHOP_CATEGORIES = [
  "agua",
  "graos",
  "massas",
  "proteinas",
  "conservas",
  "frutas",
  "leites",
  "preparo",
  "higiene",
  "limpeza",
  "animais",
  "equipamentos",
  "utilidades",
  "roupas",
] as const;
export type ShopCategory = (typeof SHOP_CATEGORIES)[number];
export const SHOP_LABELS: Record<ShopCategory, string> = {
  agua: "Água",
  graos: "Arroz e leguminosas (secos ou prontos)",
  massas: "Massas e café da manhã",
  proteinas: "Carnes, peixes e outras proteínas",
  conservas: "Legumes e conservas",
  frutas: "Frutas, castanhas e lanches",
  leites: "Leites e alternativas",
  preparo: "Preparo e bebidas",
  higiene: "Higiene pessoal",
  limpeza: "Limpeza da casa",
  animais: "Animais",
  equipamentos: "Equipamentos",
  utilidades: "Utilidades e iluminação de reserva",
  roupas: "Roupas e proteção pessoal",
};
export type ShopUnit = "g" | "kg" | "L" | "mL" | "un";
export type ShopBasis =
  "person_day" | "person_month" | "person" | "home_day" | "home" | "confirmed";
export interface ShopItem {
  id: string;
  name: string;
  category: ShopCategory;
  unit: ShopUnit;
  basis: ShopBasis;
  rate: number | null;
  group?: string;
  note?: string;
  quota?: string;
  packageGrams?: number;
  packageLabel?: string;
}
export interface ShopPreference {
  selected: boolean;
  target: number | null;
  stock: number | null;
  packageSize?: number;
}
export interface ShoppingPlan {
  people: number | null;
  days: number;
  choices: Record<string, ShopPreference>;
  customItems: ShopItem[];
}
export const emptyShopping = (): ShoppingPlan => ({
  people: null,
  days: 3,
  choices: {},
  customItems: [],
});
const variants = (
  category: ShopCategory,
  group: string,
  names: string[],
  unit: ShopUnit,
  basis: ShopBasis,
  rate: number | null,
): ShopItem[] =>
  names.map((name, i) => ({ id: `${group}-${i}`, name, category, unit, basis, rate, group }));
export const SHOP_CATALOG: ShopItem[] = [
  {
    id: "agua",
    name: "Água: reserva emergencial básica",
    category: "agua",
    unit: "L",
    basis: "person_day",
    rate: 3.8,
    note: "Referência CDC para reserva curta de bebida e saneamento básico; não cobre todo o consumo doméstico. Ajuste às necessidades.",
  },
  ...variants(
    "graos",
    "arroz",
    ["Arroz branco", "Arroz integral", "Arroz parboilizado"],
    "g",
    "person_day",
    150,
  ),
  ...variants(
    "graos",
    "feijao",
    [
      "Feijão carioca seco",
      "Feijão preto seco",
      "Feijão branco seco",
      "Lentilha seca",
      "Grão-de-bico seco",
      "Ervilha seca",
    ],
    "g",
    "person_day",
    60,
  ),
  ...variants(
    "massas",
    "massa",
    ["Macarrão tradicional", "Macarrão integral", "Macarrão sem glúten"],
    "g",
    "person_day",
    100,
  ),
  ...variants(
    "massas",
    "cereal",
    ["Aveia", "Farinha de mandioca", "Farinha de milho", "Flocos de milho"],
    "g",
    "person_day",
    50,
  ),
  ...variants(
    "massas",
    "biscoito",
    ["Torradas", "Biscoito salgado", "Biscoito integral", "Biscoito sem glúten"],
    "g",
    "person_day",
    50,
  ),
  ...variants(
    "proteinas",
    "proteina",
    ["Carne em conserva", "Atum em conserva", "Sardinha em conserva", "Proteína de soja seca"],
    "g",
    "person_day",
    null,
  ),
  ...variants(
    "proteinas",
    "legume-pronto",
    [
      "Feijão pronto de longa duração",
      "Lentilha pronta de longa duração",
      "Grão-de-bico em conserva",
    ],
    "g",
    "person_day",
    null,
  ),
  ...variants(
    "conservas",
    "conserva",
    ["Milho em lata", "Ervilha em lata", "Seleta de legumes", "Cenoura em conserva"],
    "g",
    "person_day",
    80,
  ),
  ...variants(
    "conservas",
    "molho",
    ["Molho de tomate", "Extrato de tomate"],
    "g",
    "person_day",
    null,
  ),
  ...variants(
    "frutas",
    "fruta",
    ["Uva-passa", "Damasco seco", "Banana desidratada", "Ameixa seca", "Frutas em conserva"],
    "g",
    "person_day",
    null,
  ),
  ...variants(
    "frutas",
    "castanha",
    [
      "Castanha-de-caju",
      "Castanha-do-pará",
      "Amendoim",
      "Amêndoas",
      "Nozes",
      "Sementes de girassol",
    ],
    "g",
    "person_day",
    30,
  ),
  ...variants(
    "frutas",
    "pasta",
    ["Pasta de amendoim", "Pasta de castanhas"],
    "g",
    "person_day",
    null,
  ),
  ...variants("frutas", "barra", ["Barra de cereal", "Barra de frutas"], "un", "person_day", 1),
  ...variants(
    "leites",
    "leite",
    [
      "Leite em pó integral",
      "Leite em pó desnatado",
      "Leite em pó light",
      "Leite em pó sem lactose",
      "Leite em pó desnatado sem lactose",
      "Leite UHT integral",
      "Leite UHT sem lactose",
      "Bebida vegetal de longa duração",
    ],
    "g",
    "person_day",
    30,
  ),
  ...variants("preparo", "oleo", ["Óleo vegetal", "Azeite"], "mL", "person_day", 25),
  ...["Sal", "Açúcar", "Café", "Chá", "Temperos secos", "Alimentação infantil habitual"].map(
    (name, i): ShopItem => ({
      id: `preparo-${i}`,
      name,
      category: "preparo",
      unit: "g",
      basis: "confirmed",
      rate: null,
    }),
  ),
  {
    id: "sabao",
    name: "Sabonete",
    category: "higiene",
    unit: "g",
    basis: "person_month",
    rate: 250,
    note: "Referência humanitária UNHCR: 250 g por pessoa/mês; ajuste livre.",
  },
  {
    id: "escova",
    name: "Escova de dente",
    category: "higiene",
    unit: "un",
    basis: "person",
    rate: 1,
  },
  {
    id: "pasta",
    name: "Pasta de dente",
    category: "higiene",
    unit: "g",
    basis: "person_day",
    rate: 1,
  },
  { id: "toalha", name: "Toalha", category: "higiene", unit: "un", basis: "person", rate: 1 },
  ...[
    "Papel higiênico",
    "Fio dental",
    "Shampoo",
    "Condicionador",
    "Absorventes",
    "Fraldas infantis",
    "Fraldas geriátricas",
    "Lenços umedecidos",
    "Creme de barreira",
  ].map((name, i): ShopItem => ({
    id: `higiene-${i}`,
    name,
    category: "higiene",
    unit: "un",
    basis: "confirmed",
    rate: null,
  })),
  {
    id: "sabao-roupa",
    name: "Sabão para roupas",
    category: "limpeza",
    unit: "g",
    basis: "person_month",
    rate: 200,
    note: "Referência humanitária UNHCR: 200 g por pessoa/mês; concentração varia por produto.",
  },
  {
    id: "detergente",
    name: "Detergente de louça",
    category: "limpeza",
    unit: "mL",
    basis: "person_day",
    rate: 10,
  },
  ...["Limpador multiuso", "Desinfetante", "Sacos de lixo"].map((name, i): ShopItem => ({
    id: `limpeza-consumo-${i}`,
    name,
    category: "limpeza",
    unit: "un",
    basis: "confirmed",
    rate: null,
  })),
  ...["Esponja", "Pano de limpeza", "Par de luvas de limpeza", "Balde", "Vassoura", "Rodo"].map(
    (name, i): ShopItem => ({
      id: `limpeza-${i}`,
      name,
      category: "limpeza",
      unit: "un",
      basis: "home",
      rate: 1,
    }),
  ),
  ...[
    "Ração habitual",
    "Água para os animais",
    "Areia sanitária",
    "Sacos para fezes",
    "Tapetes higiênicos",
    "Comedouro",
    "Bebedouro",
    "Guia ou peitoral",
    "Coleira com identificação",
    "Caixa de transporte",
    "Manta para animal",
  ].map((name, i): ShopItem => ({
    id: `animal-${i}`,
    name,
    category: "animais",
    unit: i === 0 ? "kg" : i === 1 ? "L" : "un",
    basis: "confirmed",
    rate: null,
  })),
  ...[
    "Lanterna",
    "Rádio portátil",
    "Bateria externa",
    "Abridor manual de latas",
    "Mochila",
    "Apito",
    "Capa de chuva",
    "Manta ou cobertor",
    "Ferramentas básicas",
    "Recipiente próprio para água",
  ].map((name, i): ShopItem => ({
    id: `equipamento-${i}`,
    name,
    category: "equipamentos",
    unit: "un",
    basis: i === 4 || i === 5 || i === 6 || i === 7 ? "person" : "home",
    rate: 1,
  })),
  {
    id: "pilhas",
    name: "Pilhas compatíveis com os equipamentos",
    category: "equipamentos",
    unit: "un",
    basis: "confirmed",
    rate: null,
  },
];
// IDs and canonical units remain stable so existing stock is never reinterpreted.
for (const item of SHOP_CATALOG) {
  if (item.group === "arroz" || item.group === "massa") { item.rate = 150; item.quota = "acompanhamento"; item.note = "Estimativa editorial: 150 g secos por pessoa/dia compartilhados entre arroz e macarrão selecionados. Não é uma dieta completa."; }
  if (item.group === "cereal" || item.group === "biscoito") { item.rate = 50; item.quota = "cafe"; }
  if (item.group === "feijao") { item.quota = "leguminosas"; item.note = "60 g secos por pessoa/dia, compartilhados com leguminosas prontas. Referência de ração WFP; adaptação editorial para misturar formatos."; }
  if (item.group === "legume-pronto") { item.category = "graos"; item.quota = "leguminosas"; item.rate = 180; item.note = "Produto pronto (lata, vidro ou sachê). Estimativa editorial de 180 g prontos/pessoa/dia, compartilhada com os secos. Confira o peso drenado da embalagem."; }
  if (item.group === "proteina") { item.rate = item.id === "proteina-3" ? 30 : 60; item.note = "Porção editorial ajustável, sem prescrição nutricional. Peso pronto/drenado para conservas; peso seco para soja."; }
  if (item.id === "proteina-0") { item.name = "Carne enlatada"; item.packageGrams = 300; item.packageLabel = "lata"; }
  if (item.id === "proteina-1") { item.name = "Atum em lata"; item.packageGrams = 120; item.packageLabel = "lata"; }
  if (item.id === "proteina-2") { item.name = "Sardinha em lata"; item.packageGrams = 84; item.packageLabel = "lata"; }
  if (item.group === "conserva") { item.name = ["Milho em lata", "Ervilha em lata", "Seleta de legumes em lata", "Cenoura em conserva (vidro ou lata)"][Number(item.id.split("-").pop())]!; item.packageGrams = 170; item.packageLabel = "embalagem"; }
  if (["leite-5", "leite-6", "leite-7"].includes(item.id)) { item.unit = "L"; item.rate = 0.2; item.basis = "person_day"; item.note = "Estimativa editorial de 200 mL/pessoa/dia. Não converte pó em líquido nem substitui alimentação infantil."; }
}
SHOP_CATALOG.push({ id: "leite-condensado", name: "Leite condensado", category: "leites", unit: "g", basis: "home", rate: 395, packageGrams: 395, packageLabel: "lata/caixa", note: "Opcional: uma embalagem de referência por casa, ajustável. Não substitui leite, fórmula infantil ou refeição; contém açúcar." });
// Expanded options are opt-in: none are selected by a catalog update.
const pantryNote = "Escolha produto industrializado cujo rótulo permita guardar fechado sem geladeira. Após abrir, siga o rótulo. Peso útil/drenado e tamanho da embalagem variam; confirme os seus.";
const extraProteins: [string, string, number | null, number | null][] = [
  ["frango-lata", "Frango enlatado", 60, 160],
  ["salmao-lata", "Salmão enlatado", 60, 120],
  ["cavalinha-lata", "Cavalinha enlatada", 60, 125],
  ["salsicha-lata", "Salsicha em lata", 60, 180],
  ["presunto-lata", "Presunto em conserva enlatado", 60, 300],
  ["pate-carne", "Patê de carne enlatado", 30, 100],
  ["pate-atum", "Patê de atum em embalagem estável", 30, 70],
  ["jerky", "Carne desidratada pronta para consumo (jerky)", 30, null],
  ["ervilha-texturizada", "Proteína de ervilha texturizada seca", 30, null],
  ["soja-torrada", "Grãos de soja torrados", 30, null],
  ["charque", "Carne-seca / charque", null, null],
  ["bacalhau-seco", "Bacalhau seco e salgado", null, null],
  ["peixe-seco", "Peixe seco próprio para estoque", null, null],
  ["ovo-po", "Ovo desidratado em pó", null, null],
  ["frango-liofilizado", "Frango liofilizado", null, null],
];
for (const [id, name, rate, pack] of extraProteins) SHOP_CATALOG.push({
  id: `proteina-extra-${id}`, name, category: "proteinas", unit: "g",
  basis: rate === null ? "confirmed" : "person_day", rate, group: "proteina",
  note: pantryNote + (rate === null ? " Quantidade depende do produto e uso habitual. Pode exigir dessalga, água, preparo e refrigeração; confirme no rótulo antes de incluir no kit." : " Estimativa de porção ajustável, não equivalência nutricional."),
  ...(pack ? { packageGrams: pack, packageLabel: "embalagem" } : {}),
});
const utilities: [string, string, ShopBasis, number, string][] = [
  ["fosforos", "Caixa de fósforos", "home", 1, "1 unidade significa uma caixa. Manter seca, em embalagem impermeável e fora do alcance de crianças."],
  ["velas", "Velas", "home", 4, "Quantidade inicial editorial, ajustável. Prefira lanterna; nunca deixe chama sem supervisão, perto de inflamáveis ou ao dormir. Não acenda se houver suspeita de vazamento de gás."],
  ["isqueiro", "Isqueiro", "home", 1, "Complemento opcional. Manter fora do alcance de crianças e longe de calor. Não usar se houver suspeita de gás."],
  ["acendedor", "Acendedor manual de fogão (piezoelétrico)", "home", 1, "Complemento opcional. Acende chama, não substitui lanterna. Não usar se houver suspeita de vazamento de gás."],
  ["prato", "Prato para o kit", "person", 1, "Pode ser um utensílio que você já tem. Prefira uma opção prática para sua família."],
  ["copo", "Copo ou caneca para o kit", "person", 1, "Pode separar de casa; não precisa comprar um novo."],
  ["talheres", "Conjunto de talheres para o kit", "person", 1, "1 unidade significa um conjunto para uma pessoa."],
  ["papel-toalha", "Rolo de papel-toalha", "home", 1, "Quantidade inicial editorial; ajuste ao uso da casa."],
  ["filme-plastico", "Rolo de filme plástico", "home", 1, "Proteger itens conforme a necessidade."],
  ["sacolas", "Sacolas plásticas ou sacos impermeáveis", "home", 5, "Quantidade inicial editorial para proteção e organização dos itens."],
  ["pasta-impermeavel", "Pasta ou envelope impermeável para documentos", "home", 1, "Separe cópias de documentos, receitas e contatos em papel. Não coloque dados pessoais na lista de compras."],
  ["mapa-papel", "Mapa local impresso", "home", 1, "Separar ou imprimir mapa da região e rotas conhecidas. Não é download automático de mapas."],
];
for (const [id, name, basis, rate, note] of utilities) SHOP_CATALOG.push({ id: `utilidade-${id}`, name, category: "utilidades", unit: "un", basis, rate, note });
for (const [id, name] of [["muda", "Muda de roupa para o kit"], ["calcado", "Par de calçados confortáveis"], ["agasalho", "Agasalho adequado ao clima"]]) SHOP_CATALOG.push({ id: `roupa-${id}`, name: name!, category: "roupas", unit: "un", basis: "person", rate: 1, note: "Referência inicial por pessoa; pode separar peças que já possui. Ajuste ao clima, à idade e ao período." });
SHOP_CATALOG.push({ id: "higiene-alcool-gel", name: "Álcool em gel para as mãos", category: "higiene", unit: "mL", basis: "confirmed", rate: null, note: "Confirme volume conforme uso habitual. Inflamável: mantenha longe de fósforos, velas e outras chamas." },
  { id: "higiene-repelente", name: "Repelente adequado à idade", category: "higiene", unit: "mL", basis: "confirmed", rate: null, note: "Escolha produto adequado à idade e siga o rótulo; quantidade pelo uso habitual." },
  { id: "higiene-protetor", name: "Protetor solar", category: "higiene", unit: "mL", basis: "confirmed", rate: null, note: "Quantidade pelo uso e exposição; siga o rótulo." },
  { id: "alimento-chocolate", name: "Chocolate", category: "frutas", unit: "g", basis: "confirmed", rate: null, note: "Opcional, se faz parte dos hábitos da casa; não substitui refeições. Atenção a alergias e calor." });
for (const item of SHOP_CATALOG) {
  if (item.group === "proteina" && item.rate !== null) item.quota = "proteinas";
  if (item.group === "leite") item.quota = "leites";
  if (item.group && ["conserva", "castanha", "barra", "oleo"].includes(item.group)) item.quota = item.group;
  if (item.id === "equipamento-3") item.category = "utilidades";
  if (["equipamento-6", "equipamento-7"].includes(item.id)) item.category = "roupas";
}
export const KIT_REFERENCES = [
  { name: "Defesa Civil do Paraná — kit de emergência pessoal", url: "https://www.defesacivil.pr.gov.br/Pagina/Kit-de-Emergencia-pessoal" },
  { name: "Defesa Civil de Santa Catarina — plano emergencial familiar", url: "https://defesacivil.sc.gov.br/wp-content/uploads/2024/06/PLANO-EMERGENCIAL-FAMILIAR.pdf" },
  { name: "MIDR — esclarecimento sobre preparação preventiva (07/11/2026)", url: "https://www.gov.br/mdr/pt-br/noticias/midr-esclarece-que-kit-de-emergencia-e-medida-preventiva-e-nao-tem-relacao-com-alerta-nacional/" },
];
export const CATALOG_REVISION = "2026-11-15-opt-in-expanded-kit";
export const SHOP_SOURCES = [
  { name: "UNHCR — WASH in Emergencies", url: "https://emergency.unhcr.org/emergency-assistance/water-sanitation-and-hygiene/wash-emergencies", scope: "Referência humanitária de sabonete e sabão para roupas; necessidades especiais podem exigir mais." },
  { name: "CDC — água de emergência", url: "https://www.cdc.gov/water-emergency/about/how-to-create-and-store-an-emergency-water-supply.html", scope: "Reserva de cerca de 3,8 L/pessoa/dia; ajuste ao clima e às necessidades." },
  { name: "WFP — Emergency Field Operations Pocketbook (2002)", url: "https://log.logcluster.org/sites/default/files/2023-01/WFP%2C%20Emergency%20field%20operations%20pocketbook.pdf", scope: "Exemplos de ração humanitária por grupos, não uma tabela de consumo para cada marca ou produto. Não aplicado como dieta individual." },
];
export function preference(plan: ShoppingPlan, id: string): ShopPreference {
  return plan.choices[id] ?? { selected: false, target: null, stock: null };
}
const nonnegative = (n: unknown): n is number =>
  typeof n === "number" && Number.isFinite(n) && n >= 0 && n <= 1e9;
export function normalizeShopping(input: unknown): ShoppingPlan {
  if (input === undefined) return emptyShopping();
  if (!input || typeof input !== "object" || Array.isArray(input))
    throw new Error("plano de compras inválido");
  const p = input as ShoppingPlan;
  if (p.people !== null && (!Number.isInteger(p.people) || p.people < 1 || p.people > 10000))
    throw new Error("número de pessoas inválido");
  if (!Number.isInteger(p.days) || p.days < 1 || p.days > 365)
    throw new Error("período de compras inválido");
  if (!p.choices || typeof p.choices !== "object" || Array.isArray(p.choices))
    throw new Error("preferências inválidas");
  for (const v of Object.values(p.choices))
    if (
      !v ||
      typeof v !== "object" ||
      typeof v.selected !== "boolean" ||
      (v.target !== null && !nonnegative(v.target)) ||
      (v.stock !== null && !nonnegative(v.stock)) ||
      (v.packageSize !== undefined && (!nonnegative(v.packageSize) || v.packageSize === 0 || v.packageSize > 100000))
    )
      throw new Error("quantidade de compras inválida");
  if (!Array.isArray(p.customItems) || p.customItems.length > 500)
    throw new Error("itens personalizados inválidos");
  const ids = new Set(SHOP_CATALOG.map((i) => i.id));
  for (const i of p.customItems) {
    if (
      !i ||
      typeof i.id !== "string" ||
      ids.has(i.id) ||
      !i.id.startsWith("custom-") ||
      typeof i.name !== "string" ||
      !i.name.trim() ||
      i.name.length > 100 ||
      !SHOP_CATEGORIES.includes(i.category) ||
      !["g", "kg", "L", "mL", "un"].includes(i.unit) ||
      i.basis !== "confirmed" ||
      i.rate !== null
    )
      throw new Error("item personalizado inválido");
    ids.add(i.id);
  }
  return p;
}
export function setSelected(plan: ShoppingPlan, item: ShopItem, selected: boolean): ShoppingPlan {
  const choices = { ...plan.choices };
  // Each checkbox is independent. Never deselect another choice on the user's behalf.
  choices[item.id] = { ...preference(plan, item.id), selected };
  return { ...plan, choices };
}
export interface ShopLine {
  item: ShopItem;
  required: number | null;
  stock: number | null;
  missing: number | null;
  manual: boolean;
}
export function shoppingLines(plan: ShoppingPlan, registeredPeople: number): ShopLine[] {
  const selected = [...SHOP_CATALOG, ...plan.customItems].filter(i => preference(plan, i.id).selected);
  const count = plan.people ?? (registeredPeople > 0 ? registeredPeople : null);
  return [...SHOP_CATALOG, ...plan.customItems]
    .filter((i) => preference(plan, i.id).selected)
    .map((item) => {
      const p = preference(plan, item.id);
      const factor =
        item.basis === "person_day"
          ? count === null
            ? null
            : count * plan.days
          : item.basis === "person_month"
            ? count === null
              ? null
              : (count * plan.days) / 30
            : item.basis === "person"
              ? count
              : item.basis === "home_day"
                ? plan.days
                : item.basis === "home"
                  ? 1
                  : null;
      const raw = p.target ?? (factor !== null && item.rate !== null ? factor * item.rate / (item.quota ? selected.filter(i => i.quota === item.quota).length : 1) : null);
      const required =
        raw === null
          ? null
          : item.unit === "un"
            ? Math.ceil(raw)
            : Math.ceil((raw - 1e-9) * 100) / 100;
      return {
        item,
        required,
        stock: p.stock,
        missing:
          required === null
            ? null
            : Math.max(0, Math.round((required - (p.stock ?? 0)) * 100) / 100),
        manual: p.target !== null,
      };
    });
}
export function formatShopQuantity(n: number, unit: ShopUnit): string {
  if (unit === "g" && n >= 1000)
    return `${(n / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 3 })} kg`;
  if (unit === "mL" && n >= 1000)
    return `${(n / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 3 })} L`;
  return `${n.toLocaleString("pt-BR", { maximumFractionDigits: 2 })} ${unit === "un" ? "unidades" : unit}`;
}
export function shoppingText(
  plan: ShoppingPlan,
  registeredPeople: number,
  category?: ShopCategory,
): string {
  const lines = shoppingLines(plan, registeredPeople).filter(
    (l) => !category || l.item.category === category,
  );
  const count = plan.people ?? (registeredPeople || null);
  const parts = ["LISTA DE COMPRAS", `Planejamento: ${count ?? "a confirmar"} pessoa(s), ${plan.days} dias`];
  for (const cat of SHOP_CATEGORIES) {
    const group = lines.filter(
      (l) => l.item.category === cat && (l.missing === null || l.missing > 0),
    );
    if (!group.length) continue;
    parts.push("", SHOP_LABELS[cat].toLocaleUpperCase("pt-BR"));
    for (const l of group)
      parts.push(
        `${l.item.name} — ${l.missing === null ? "quantidade a confirmar" : formatShopQuantity(l.missing, l.item.unit)}${l.missing === null ? "" : packageHint(l.item, l.missing, preference(plan, l.item.id).packageSize)}`,
      );
  }
  if (parts.length === 2) parts.push("Nenhum item faltante entre os selecionados.");
  return parts.join("\n");
}

export function packageHint(item: ShopItem, grams: number, size?: number): string {
  const pack = size ?? item.packageGrams;
  if (!pack || item.unit !== "g" || grams <= 0) return "";
  return ` (aprox. ${Math.ceil(grams / pack)} ${item.packageLabel ?? "embalagem"}(s) de ${pack} g; confira peso útil/drenado)`;
}
/** Convert only compatible mass/volume units. A bare 1 uses the visible input unit. */
export function parseShopAmount(text: string, base: ShopUnit, defaultUnit: ShopUnit, packageSize?: number): number | null {
  if (!text.trim()) return null;
  const m = /^\s*(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l|un|unidades?|latas?|caixas?|pacotes?)?\s*$/i.exec(text);
  if (!m) throw new Error("Use um número e a unidade: 1 kg, 500 g, 1 L ou 250 mL.");
  const n = Number(m[1]!.replace(",", "."));
  const raw = (m[2] ?? defaultUnit).toLowerCase();
  let result: number;
  if (/^(lata|caixa|pacote)/.test(raw)) {
    if (!packageSize || base !== "g" || !Number.isInteger(n)) throw new Error("Defina o peso útil da embalagem e use uma quantidade inteira.");
    result = n * packageSize;
  } else {
    const unit = raw === "l" ? "L" : raw === "ml" ? "mL" : raw.startsWith("un") ? "un" : raw;
    const family = (u: string) => ["g", "kg"].includes(u) ? "mass" : ["L", "mL"].includes(u) ? "volume" : "unit";
    if (family(unit) !== family(base)) throw new Error("Não é possível converter peso em litros. Use a unidade indicada.");
    const scale = (u: string) => u === "kg" || u === "L" ? 1000 : 1;
    result = n * scale(unit) / scale(base);
  }
  if (!Number.isFinite(result) || result > 1e9 || (base === "un" && !Number.isInteger(result))) throw new Error("Quantidade inválida.");
  return result;
}
