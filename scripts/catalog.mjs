import fs from "node:fs";
import path from "node:path";
const dir = "src/data";
const lines = (file) =>
  fs
    .readFileSync(path.join(dir, file), "utf8")
    .trim()
    .split(/\r?\n/)
    .filter((x) => x && !x.startsWith("#"));
const foods = Object.fromEntries(
  lines("foods.txt").map((line) => {
    const [name, values, allergens = ""] = line.split("|");
    return [
      name,
      {
        macros: values.split(" ").map(Number),
        allergens: allergens ? allergens.split(",") : [],
      },
    ];
  }),
);
const groups = [
  "Çorbalar",
  "Et yemekleri",
  "Sebze yemekleri",
  "Tahıl ve bakliyat",
  "Hamur işleri",
  "Et yemekleri",
  "Mezeler",
  "Tatlılar",
];
const regions = {
  Marmara: ["Trakya", "İstanbul", "Bursa", "Tekirdağ", "Susurluk", "Balıkesir"],
  Ege: ["İzmir", "Uşak", "Ege", "Muğla", "Afyonkarahisar"],
  Akdeniz: ["Hatay", "Adana", "Antalya", "Mersin"],
  Karadeniz: [
    "Bolu",
    "Rize",
    "Trabzon",
    "Tokat",
    "Amasya",
    "Karadeniz",
    "Sinop",
    "Samsun",
  ],
  "İç Anadolu": [
    "Yozgat",
    "İç Anadolu",
    "Konya",
    "Sivas",
    "Nevşehir",
    "Kayseri",
    "Eskişehir",
    "Ankara",
  ],
  "Doğu Anadolu": ["Erzurum", "Doğu Anadolu"],
  "Güneydoğu Anadolu": ["Gaziantep", "Şanlıurfa", "Siirt", "Kilis"],
};
const recipes = [];
for (const [g, file] of fs
  .readdirSync(dir)
  .filter((f) => /^\d\d-.*\.txt$/.test(f))
  .sort()
  .entries()) {
  for (const line of lines(file)) {
    const [name, place, minutes, servings, raw, method] = line.split("|");
    const ingredients = raw.split(",").map((item) => {
      const split = item.indexOf(" "),
        grams = Number(item.slice(0, split)),
        food = item.slice(split + 1);
      if (!foods[food] || !(grams > 0)) throw Error(name + " — " + item);
      return { food, grams };
    });
    const id = String(recipes.length + 1).padStart(3, "0");
    let category = groups[g];
    if (g === 3 && Number(id) >= 60) category = "Kahvaltı";
    if (g === 5 && Number(id) >= 83 && Number(id) <= 88)
      category = "Deniz ürünleri";
    if (g === 6 && Number(id) >= 111) category = "İçecekler";
    const region =
      Object.keys(regions).find((k) => regions[k].includes(place)) ??
      "Türkiye geneli";
    if (region === "Türkiye geneli" && place !== "Türkiye")
      throw Error("Bölge eksik " + place);
    recipes.push({
      id,
      name,
      place,
      region,
      category,
      minutes: Number(minutes),
      servings: Number(servings),
      ingredients,
      steps: method.split(">").map((s) => s.replaceAll(";", ",")),
    });
  }
}
if (recipes.length !== 128 || new Set(recipes.map((r) => r.name)).size !== 128)
  throw Error("Katalog sayısı veya adları hatalı");
for (const r of recipes)
  if (!fs.existsSync("assets/photos/" + r.id + ".jpg"))
    throw Error("Eksik fotoğraf: " + r.id);
fs.writeFileSync(
  dir + "/catalog.json",
  JSON.stringify({ foods, recipes }, null, 2) + "\n",
);
fs.writeFileSync(
  dir + "/photos.js",
  "export const photos = {\n" +
    recipes
      .map(
        (r) =>
          "  '" + r.id + "': require('../../assets/photos/" + r.id + ".jpg'),",
      )
      .join("\n") +
    "\n};\n",
);
console.log(recipes.length + " benzersiz, fotoğraflı tarif doğrulandı.");
