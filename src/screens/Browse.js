import React, { useMemo, useRef, useState } from "react";
import { View, ScrollView, useWindowDimensions } from "react-native";
import {
  Search,
  SlidersHorizontal,
  Shuffle,
  ChevronDown,
  ArrowRight,
  Plus,
  BookOpen,
  Heart,
  ShieldCheck,
  X,
  Clock3,
} from "lucide-react-native";
import { router } from "expo-router";
import { useKitchen } from "../lib/store";
import { categories, regions, normalize, nutrition } from "../lib/catalog";
import {
  Shell,
  T,
  Label,
  Field,
  Btn,
  Chip,
  RecipeCard,
  Tap,
  row,
  c,
  serif,
  bold,
} from "../ui";
const pageInfo = {
  kesfet: ["Tarif atlası", "YÖRE YÖRE TÜRK MUTFAĞI"],
  defter: ["Tarif defterim", "KİŞİSEL ARŞİV"],
  favoriler: ["Favorilerim", "KİŞİSEL ARŞİV"],
};
export default function Browse({ page = "kesfet" }) {
  const { all, library, setNotice } = useKitchen(),
    { width } = useWindowDimensions(),
    wide = width >= 760,
    explore = page === "kesfet";
  const [q, setQ] = useState(""),
    [category, setCategory] = useState("Tümü"),
    [region, setRegion] = useState("Tümü"),
    [limit, setLimit] = useState(0),
    [filters, setFilters] = useState(false),
    [shown, setShown] = useState(12);
  const ref = useRef(null);
  const base = useMemo(
    () =>
      all.filter((r) =>
        page === "defter"
          ? library.saved.includes(r.id) || r.photo
          : page === "favoriler"
            ? library.favorites.includes(r.id)
            : true,
      ),
    [all, page, library],
  );
  const items = useMemo(
    () =>
      base.filter((r) => {
        if (
          explore &&
          library.excluded.some((a) => nutrition(r).allergens.includes(a))
        )
          return false;
        return (
          (category === "Tümü" || category === r.category) &&
          (region === "Tümü" || region === r.region) &&
          (!limit || r.minutes <= limit) &&
          normalize(
            [
              r.name,
              r.place,
              r.region,
              ...r.ingredients.map((i) => i.food),
            ].join(" "),
          ).includes(normalize(q.trim()))
        );
      }),
    [base, q, category, region, limit, library.excluded, explore],
  );
  function reset() {
    setCategory("Tümü");
    setRegion("Tümü");
    setLimit(0);
    setQ("");
    setShown(12);
  }
  const open = (r) => router.push("/tarif/" + r.id);
  const surprise = () => {
    if (items.length) open(items[Math.floor(Math.random() * items.length)]);
    else setNotice("Bu seçimlerle tarif bulunamadı. Filtreleri genişlet.");
  };
  const [title, eyebrow] = pageInfo[page];
  const columns = width >= 1150 ? 4 : width >= 760 ? 3 : width >= 365 ? 2 : 1;
  const gap = wide ? 16 : 9;
  const totalWidth =
    Math.min(width, 1400) - 2 * (width < 760 ? 18 : width < 1050 ? 34 : 54);
  const cardWidth =
    Math.floor((totalWidth - gap * (columns - 1)) / columns) - 1;
  return (
    <Shell active={"/" + page} scrollRef={ref}>
      <View style={{ gap: 7 }}>
        <Label>{eyebrow}</Label>
        <View
          style={[
            row,
            { justifyContent: "space-between", flexWrap: "wrap", gap: 12 },
          ]}
        >
          <T face={serif} size={wide ? 47 : 35} style={{ letterSpacing: -1.5 }}>
            {title}
          </T>
          {explore ? (
            <Btn kind="subtle" icon={Shuffle} onPress={surprise}>
              Bugün ne pişirsem?
            </Btn>
          ) : page === "defter" ? (
            <Btn icon={Plus} onPress={() => router.push("/yeni")}>
              Tarif ekle
            </Btn>
          ) : null}
        </View>
      </View>
      <View style={[row, { marginTop: 20, gap: 8 }]}>
        <Field
          style={{ flex: 1 }}
          icon={Search}
          value={q}
          onChangeText={(v) => {
            setQ(v);
            setShown(12);
          }}
          placeholder="Tarif, yöre veya malzeme ara"
          trailing={
            q ? (
              <Tap label="Aramayı temizle" onPress={() => setQ("")}>
                <X size={16} color={c.muted} />
              </Tap>
            ) : null
          }
        />
        <Btn
          kind={filters ? "primary" : "outline"}
          icon={SlidersHorizontal}
          onPress={() => setFilters(!filters)}
        >
          Filtreler{limit || region !== "Tümü" ? " •" : ""}
        </Btn>
      </View>
      {filters && (
        <View
          style={{
            padding: 17,
            backgroundColor: c.pale,
            borderRadius: 12,
            gap: 12,
            marginTop: 10,
          }}
        >
          <T face={bold} size={14}>
            Mutfakta ayıracağın süre
          </T>
          <View style={[row, { flexWrap: "wrap", gap: 7 }]}>
            {[0, 15, 30, 60, 90].map((t) => (
              <Chip
                key={t}
                selected={limit === t}
                onPress={() => {
                  setLimit(t);
                  setShown(12);
                }}
                icon={Clock3}
              >
                {t ? t + " dk ve altı" : "Tüm süreler"}
              </Chip>
            ))}
          </View>
          <T face={bold} size={14}>
            Bölge
          </T>
          <View style={[row, { flexWrap: "wrap", gap: 7 }]}>
            {["Tümü", ...regions].map((v) => (
              <Chip
                key={v}
                selected={v === region}
                onPress={() => {
                  setRegion(v);
                  setShown(12);
                }}
              >
                {v}
              </Chip>
            ))}
          </View>
          {explore && (
            <Tap
              onPress={() => router.push("/profil")}
              style={[row, { gap: 7 }]}
            >
              <ShieldCheck size={16} color={c.green} />
              <T size={13} color={c.green} face={bold}>
                Alerjen tercihlerimi düzenle
              </T>
              <ArrowRight size={14} color={c.green} />
            </Tap>
          )}
        </View>
      )}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginVertical: 14 }}
        contentContainerStyle={{ gap: 7 }}
      >
        {[
          "Tümü",
          ...categories,
          ...(all.some((r) => r.category === "Kendi tarifim")
            ? ["Kendi tarifim"]
            : []),
        ].map((v) => (
          <Chip
            key={v}
            selected={v === category}
            onPress={() => {
              setCategory(v);
              setShown(12);
            }}
          >
            {v}
          </Chip>
        ))}
      </ScrollView>
      {explore && library.excluded.length > 0 && (
        <Tap
          onPress={() => router.push("/profil")}
          style={[row, { gap: 7, marginBottom: 10 }]}
        >
          <ShieldCheck size={16} color={c.green} />
          <T size={12} color={c.green}>
            Seçtiğin {library.excluded.length} alerjen keşif listesinden
            çıkarıldı.
          </T>
        </Tap>
      )}
      <T size={12} color={c.muted} face={bold} style={{ marginBottom: 12 }}>
        {items.length} tarif
      </T>
      {items.length ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap }}>
          {items.slice(0, shown).map((r) => (
            <RecipeCard
              key={r.id}
              width={cardWidth}
              recipe={r}
              showSave
              onPress={() => open(r)}
            />
          ))}
        </View>
      ) : (
        <View
          style={{
            minHeight: 205,
            backgroundColor: c.card,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: c.faint,
            padding: 25,
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          {page === "favoriler" ? (
            <Heart color={c.rust} />
          ) : (
            <BookOpen color={c.rust} />
          )}
          <T face={serif} size={24}>
            {base.length
              ? "Eşleşen tarif bulunamadı"
              : page === "favoriler"
                ? "Favorilerin burada birikecek"
                : "Defterin ilk tarifini bekliyor"}
          </T>
          <T size={14} color={c.muted} style={{ textAlign: "center" }}>
            {base.length
              ? "Aramayı veya seçili filtreleri değiştir."
              : page === "favoriler"
                ? "Bir tarif açıp kalbe dokun."
                : "Tarifleri defter simgesiyle kaydet veya kendi tarifini ekle."}
          </T>
          <Btn
            kind="outline"
            onPress={base.length ? reset : () => router.replace("/kesfet")}
          >
            {base.length ? "Aramayı ve filtreleri sıfırla" : "Tarifleri keşfet"}
          </Btn>
        </View>
      )}
      {items.length > shown && (
        <Btn
          kind="outline"
          style={{ alignSelf: "center", marginTop: 22 }}
          icon={ChevronDown}
          onPress={() => setShown(shown + 24)}
        >
          Daha fazla tarif göster
        </Btn>
      )}
    </Shell>
  );
}
