import catalog from "../data/catalog.json";
export const { foods, recipes } = catalog;
export const allergens = [
  "Gluten",
  "Süt",
  "Yumurta",
  "Balık",
  "Kabuklular",
  "Yumuşakçalar",
  "Susam",
  "Sert kabuklu meyveler",
  "Yer fıstığı",
  "Soya",
  "Kereviz",
  "Hardal",
  "Acı bakla",
  "Sülfitler",
];
export const normalize = (value) =>
  value
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i");
export function nutrition(recipe) {
  const totals = [0, 0, 0];
  const tags = new Set(recipe.extraAllergens || []);
  for (const { food, grams } of recipe.ingredients) {
    const entry = foods[food];
    entry.macros.forEach((v, i) => {
      totals[i] += (v * grams) / (100 * recipe.servings);
    });
    entry.allergens.forEach((tag) => tags.add(tag));
  }
  return {
    kcal: Math.round(totals[0] * 4 + totals[1] * 4 + totals[2] * 9),
    macros: totals.map((x) => Math.round(x * 10) / 10),
    allergens: [...tags],
  };
}
export const regions = [
  "Marmara",
  "Ege",
  "Akdeniz",
  "İç Anadolu",
  "Karadeniz",
  "Doğu Anadolu",
  "Güneydoğu Anadolu",
  "Türkiye geneli",
];
export const categories = [...new Set(recipes.map((r) => r.category))];
export function imageSource(resource) {
  return typeof resource === "string" ? { uri: resource } : resource;
}

// Alternate cookbook sections so the opening page represents the whole atlas.
export const discoveryOrder = Array.from({ length: 16 }, (_, row) =>
  [4, 2, 5, 0, 7, 6, 1, 3].map((group) => recipes[group * 16 + row]),
).flat();
