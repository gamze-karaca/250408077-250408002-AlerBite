import React, { useState } from "react";
import { View, Image } from "react-native";
import { router } from "expo-router";
import { ArrowLeft, Camera, Plus, X, Check } from "lucide-react-native";
import { useKitchen } from "../lib/store";
import { foods, normalize, allergens } from "../lib/catalog";
import { randomBytes, pickPhoto } from "../lib/device";
import { Shell, T, Btn, Field, Tap, Chip, c, row, serif, bold } from "../ui";
export default function Create() {
  const { addRecipe, setNotice } = useKitchen();
  const [name, setName] = useState(""),
    [minutes, setMinutes] = useState("30"),
    [servings, setServings] = useState("4"),
    [steps, setSteps] = useState(""),
    [photo, setPhoto] = useState(""),
    [query, setQuery] = useState(""),
    [food, setFood] = useState(""),
    [qty, setQty] = useState(""),
    [ingredients, setIngredients] = useState([]),
    [extra, setExtra] = useState([]),
    [err, setErr] = useState(""),
    [busy, setBusy] = useState(false);
  const matches = Object.keys(foods)
    .filter((v) => normalize(v).includes(normalize(query.trim())))
    .slice(0, 8);
  async function choose() {
    try {
      const next = await pickPhoto();
      if (next) setPhoto(next);
    } catch {
      setErr("Fotoğraf okunamadı. JPG veya PNG seçmeyi dene.");
    }
  }
  function add() {
    const grams = Number(qty.replace(",", "."));
    if (!food || !Number.isFinite(grams) || grams <= 0 || grams > 100000) {
      setErr("Listeden bir malzeme seç ve gramajını yaz.");
      return;
    }
    const old = ingredients.find((i) => i.food === food);
    setIngredients(
      old
        ? ingredients.map((i) =>
            i.food === food ? { ...i, grams: i.grams + grams } : i,
          )
        : [...ingredients, { food, grams }],
    );
    setFood("");
    setQuery("");
    setQty("");
    setErr("");
  }
  async function save() {
    const method = steps
      .split(/\n+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (!name.trim() || !photo || !ingredients.length || !method.length) {
      setErr("Tarif adı, fotoğraf, en az bir malzeme ve bir adım ekle.");
      return;
    }
    if (
      !Number.isInteger(+servings) ||
      +servings < 1 ||
      +servings > 30 ||
      !Number.isInteger(+minutes) ||
      +minutes < 1 ||
      +minutes > 1440
    ) {
      setErr("1–30 kişilik porsiyon ve 1–1440 dakika arasında süre gir.");
      return;
    }
    if (food || qty) {
      setErr("Yazdığın malzemeyi önce listeye ekle.");
      return;
    }
    setBusy(true);
    setErr("");
    try {
      const id =
        "ev-" +
        Array.from(randomBytes(12), (b) =>
          b.toString(16).padStart(2, "0"),
        ).join("");
      await addRecipe({
        id,
        name: name.trim(),
        minutes: +minutes,
        servings: +servings,
        category: "Kendi tarifim",
        place: "Benim mutfağım",
        region: "Türkiye geneli",
        photo,
        ingredients,
        steps: method,
        extraAllergens: extra,
      });
      setNotice("Tarif defterine kaydedildi.");
      router.replace("/tarif/" + id);
    } catch (e) {
      setBusy(false);
      setErr(e.message);
    }
  }
  return (
    <Shell active="/defter">
      <View
        style={{ width: "100%", maxWidth: 720, alignSelf: "center", gap: 14 }}
      >
        <Tap
          onPress={() => router.replace("/defter")}
          style={[row, { gap: 7, alignSelf: "flex-start" }]}
        >
          <ArrowLeft size={16} color={c.green} />
          <T size={13} face={bold}>
            Defterime dön
          </T>
        </Tap>
        <T face={serif} size={35}>
          Yeni tarif
        </T>
        <Tap
          label="Tarif fotoğrafı seç"
          onPress={choose}
          style={{
            height: 154,
            borderWidth: 1,
            borderStyle: "dashed",
            borderColor: "#A7AD99",
            borderRadius: 12,
            overflow: "hidden",
            backgroundColor: c.pale,
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          {photo ? (
            <Image
              source={{ uri: photo }}
              style={{ width: "100%", height: "100%" }}
            />
          ) : (
            <>
              <Camera size={24} color={c.green} />
              <T face={bold} color={c.green}>
                Yemeğin fotoğrafını ekle
              </T>
            </>
          )}
        </Tap>
        <Field
          title="Tarif adı"
          placeholder="Örneğin anneannemin mücveri"
          value={name}
          onChangeText={setName}
          maxLength={90}
        />
        <View style={[row, { gap: 12 }]}>
          <Field
            title="Kaç kişilik?"
            style={{ flex: 1 }}
            value={servings}
            keyboardType="number-pad"
            onChangeText={setServings}
          />
          <Field
            title="Süre (dk)"
            style={{ flex: 1 }}
            value={minutes}
            keyboardType="number-pad"
            onChangeText={setMinutes}
          />
        </View>
        <T face={serif} size={23}>
          Malzemeler
        </T>
        <T size={13} color={c.muted}>
          Besin değerlerini hesaplamak için malzemeyi seç ve tarifin tamamında
          kullandığın gramı gir.
        </T>
        {ingredients.map((i) => (
          <View
            key={i.food}
            style={[
              row,
              {
                justifyContent: "space-between",
                borderBottomWidth: 1,
                borderColor: c.faint,
                paddingBottom: 6,
              },
            ]}
          >
            <T>
              {i.food} · {i.grams} g
            </T>
            <Tap
              label={i.food + " malzemesini kaldır"}
              onPress={() =>
                setIngredients(ingredients.filter((v) => v.food !== i.food))
              }
            >
              <X size={18} color={c.muted} />
            </Tap>
          </View>
        ))}
        <Field
          title="Malzeme ara"
          value={query}
          placeholder="Örneğin yoğurt"
          onChangeText={(v) => {
            setQuery(v);
            setFood("");
          }}
        />
        {!food && (
          <View style={[row, { gap: 6, flexWrap: "wrap" }]}>
            {matches.map((v) => (
              <Chip
                key={v}
                onPress={() => {
                  setFood(v);
                  setQuery(v);
                }}
              >
                {v}
              </Chip>
            ))}
            {!matches.length && (
              <T size={13} color={c.muted}>
                Malzeme sözlüğünde eşleşme bulunamadı.
              </T>
            )}
          </View>
        )}
        <View style={[row, { gap: 8 }]}>
          <Field
            style={{ flex: 1 }}
            value={qty}
            onChangeText={setQty}
            keyboardType="decimal-pad"
            placeholder="Miktar (g)"
          />
          <Btn kind="subtle" icon={Plus} onPress={add}>
            Malzemeyi ekle
          </Btn>
        </View>
        <Field
          title="Hazırlanışı"
          placeholder="Her adımı ayrı satıra yaz"
          multiline
          value={steps}
          maxLength={8000}
          onChangeText={setSteps}
        />
        <T face={bold} size={14}>
          Ürün etiketindeki ek alerjenler
        </T>
        <View style={[row, { flexWrap: "wrap", gap: 6 }]}>
          {allergens.map((a) => (
            <Chip
              key={a}
              selected={extra.includes(a)}
              onPress={() =>
                setExtra(
                  extra.includes(a)
                    ? extra.filter((x) => x !== a)
                    : [...extra, a],
                )
              }
            >
              {a}
            </Chip>
          ))}
        </View>
        {!!err && (
          <T color={c.rust} accessibilityLiveRegion="polite">
            {err}
          </T>
        )}
        <Btn icon={Check} disabled={busy} onPress={save}>
          {busy ? "Kaydediliyor…" : "Tarifi kaydet"}
        </Btn>
      </View>
    </Shell>
  );
}
