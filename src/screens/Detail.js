import React, { useRef, useState } from "react";
import { View, useWindowDimensions } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import {
  ArrowLeft,
  Bookmark,
  Heart,
  Clock3,
  UsersRound,
  Minus,
  Plus,
  Check,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  MapPin,
} from "lucide-react-native";
import { useKitchen } from "../lib/store";
import { nutrition } from "../lib/catalog";
import {
  SourceImage,
  Shell,
  T,
  Btn,
  Label,
  Circle,
  Tap,
  Section,
  c,
  row,
  serif,
  bold,
} from "../ui";
export default function Detail() {
  const { id } = useLocalSearchParams(),
    { all } = useKitchen(),
    r = all.find((x) => x.id === id);
  if (!r)
    return (
      <Shell>
        <T>Bu tarif bulunamadı.</T>
        <Btn onPress={() => router.replace("/kesfet")}>Arşive dön</Btn>
      </Shell>
    );
  return <Recipe key={r.id} recipe={r} />;
}
function Recipe({ recipe: r }) {
  const { width } = useWindowDimensions(),
    wide = width >= 850,
    { library, toggle } = useKitchen();
  const [portions, setPortions] = useState(r.servings),
    [checked, setChecked] = useState([]),
    [step, setStep] = useState(-1);
  const ref = useRef(null),
    n = nutrition(r),
    saved = library.saved.includes(r.id),
    liked = library.favorites.includes(r.id);
  const back = () =>
    router.canGoBack() ? router.back() : router.replace("/kesfet");
  return (
    <Shell scrollRef={ref}>
      <Tap
        style={[row, { alignSelf: "flex-start", gap: 7, marginBottom: 14 }]}
        onPress={back}
      >
        <ArrowLeft size={17} color={c.green} />
        <T face={bold} size={13}>
          Geri dön
        </T>
      </Tap>
      <View
        style={{ flexDirection: wide ? "row" : "column", gap: wide ? 30 : 18 }}
      >
        <View style={{ flex: wide ? 1 : undefined }}>
          <SourceImage
            recipe={r}
            style={{
              width: "100%",
              height: wide ? 310 : 210,
              borderRadius: 16,
            }}
          />
        </View>
        <View
          style={{
            flex: wide ? 1.1 : undefined,
            justifyContent: "center",
            gap: 10,
          }}
        >
          <Label>{r.category.toLocaleUpperCase("tr-TR")}</Label>
          <T face={serif} size={wide ? 43 : 32} style={{ letterSpacing: -1.2 }}>
            {r.name}
          </T>
          <View style={[row, { gap: 14, flexWrap: "wrap" }]}>
            {[
              [MapPin, r.place],
              [Clock3, r.minutes + " dk"],
              [UsersRound, r.servings + " kişilik"],
            ].map(([Icon, text]) => (
              <View key={text} style={[row, { gap: 5 }]}>
                <Icon color={c.muted} size={15} />
                <T size={13} color={c.muted}>
                  {text}
                </T>
              </View>
            ))}
          </View>
          <View style={[row, { gap: 9, marginVertical: 6, flexWrap: "wrap" }]}>
            <Btn
              icon={Bookmark}
              kind={saved ? "subtle" : "primary"}
              onPress={() => toggle("saved", r.id)}
            >
              {saved ? "Defterimde" : "Deftere kaydet"}
            </Btn>
            <Btn
              icon={Heart}
              kind={liked ? "rust" : "outline"}
              onPress={() => toggle("favorites", r.id)}
            >
              {liked ? "Favorimde" : "Favoriye ekle"}
            </Btn>
          </View>
          <View
            style={{
              backgroundColor: c.pale,
              padding: 14,
              borderRadius: 12,
              gap: 9,
            }}
          >
            <T size={11} color={c.green} face={bold}>
              PORSİYON BAŞINA · TAHMİNİ
            </T>
            <View style={[row, { justifyContent: "space-between", gap: 6 }]}>
              {[
                [n.kcal, "kcal"],
                [n.macros[0], "g protein"],
                [n.macros[1], "g karb."],
                [n.macros[2], "g yağ"],
              ].map(([v, label]) => (
                <View key={label}>
                  <T face={serif} size={24}>
                    {String(v).replace(".", ",")}
                  </T>
                  <T size={11} color={c.muted}>
                    {label}
                  </T>
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>
      <View
        style={{
          marginTop: 20,
          borderWidth: 1,
          borderColor: "#DFC8B6",
          backgroundColor: "#F6EDE2",
          borderRadius: 12,
          padding: 15,
          gap: 5,
        }}
      >
        <View style={[row, { gap: 7 }]}>
          <ShieldCheck color={c.rust} size={17} />
          <T size={14} face={bold}>
            Alerjen bilgisi
          </T>
        </View>
        <T size={14}>
          {n.allergens.length
            ? n.allergens.join(" · ")
            : "Listelenen malzemelerde etiketli alerjen bulunmuyor."}
        </T>
        <T size={12} color={c.muted}>
          Ürün etiketlerini kontrol et. Markaya bağlı bileşenler ve çapraz temas
          bu listede değerlendirilmez.
        </T>
      </View>
      <View
        style={{ flexDirection: wide ? "row" : "column", gap: wide ? 32 : 2 }}
      >
        <View style={{ flex: wide ? 0.88 : undefined }}>
          <Section>Malzemeler</Section>
          <View
            style={[
              row,
              { gap: 10, justifyContent: "space-between", marginBottom: 10 },
            ]}
          >
            <T color={c.muted} size={13}>
              Porsiyonu ayarla
            </T>
            <View style={[row, { gap: 8 }]}>
              <Circle
                icon={Minus}
                label="Porsiyonu azalt"
                onPress={() => setPortions(Math.max(1, portions - 1))}
              />
              <T face={bold}>{portions}</T>
              <Circle
                icon={Plus}
                label="Porsiyonu artır"
                onPress={() => setPortions(Math.min(30, portions + 1))}
              />
            </View>
          </View>
          {r.ingredients.map(({ food, grams }, i) => (
            <Tap
              key={i}
              onPress={() =>
                setChecked(
                  checked.includes(i)
                    ? checked.filter((x) => x !== i)
                    : [...checked, i],
                )
              }
              style={[
                row,
                {
                  gap: 10,
                  paddingVertical: 10,
                  borderBottomWidth: 1,
                  borderColor: c.faint,
                },
              ]}
            >
              <View
                style={{
                  width: 19,
                  height: 19,
                  borderRadius: 5,
                  borderWidth: 1,
                  borderColor: checked.includes(i) ? c.green : "#BEBEAE",
                  backgroundColor: checked.includes(i)
                    ? c.green
                    : "transparent",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {checked.includes(i) && <Check size={13} color="white" />}
              </View>
              <T
                size={14}
                style={{
                  flex: 1,
                  textDecorationLine: checked.includes(i)
                    ? "line-through"
                    : "none",
                }}
              >
                {food}
              </T>
              <T size={13} face={bold} color={c.muted}>
                {Number(
                  ((grams * portions) / r.servings).toFixed(1),
                ).toLocaleString("tr-TR")}{" "}
                g
              </T>
            </Tap>
          ))}
        </View>
        <View style={{ flex: wide ? 1.2 : undefined }}>
          <Section>Hazırlanışı</Section>
          {step < 0 ? (
            <>
              <Btn kind="subtle" icon={ChefHat} onPress={() => setStep(0)}>
                Adım adım pişir
              </Btn>
              {r.steps.map((s, i) => (
                <View
                  key={i}
                  style={{ flexDirection: "row", gap: 13, paddingTop: 16 }}
                >
                  <T face={serif} size={22} color={c.rust}>
                    {String(i + 1).padStart(2, "0")}
                  </T>
                  <T style={{ flex: 1, paddingTop: 2 }}>{s}</T>
                </View>
              ))}
            </>
          ) : (
            <View
              style={{
                backgroundColor: c.green,
                borderRadius: 15,
                padding: 22,
                gap: 13,
              }}
            >
              <Label color="#D8C69D">
                {step === r.steps.length
                  ? "TAMAMLANDI"
                  : "PİŞİRME MODU  ·  " + (step + 1) + " / " + r.steps.length}
              </Label>
              <T
                color="white"
                face={step === r.steps.length ? serif : undefined}
                size={step === r.steps.length ? 30 : 19}
              >
                {step === r.steps.length ? "Afiyet olsun!" : r.steps[step]}
              </T>
              <View style={[row, { gap: 8 }]}>
                {step > 0 && step < r.steps.length && (
                  <Circle
                    icon={ChevronLeft}
                    label="Önceki adım"
                    inverse
                    onPress={() => setStep(step - 1)}
                  />
                )}
                <Btn
                  kind="subtle"
                  icon={step === r.steps.length ? Check : ChevronRight}
                  onPress={() =>
                    setStep(step === r.steps.length ? -1 : step + 1)
                  }
                >
                  {step === r.steps.length
                    ? "Tarife dön"
                    : step === r.steps.length - 1
                      ? "Pişirmeyi bitir"
                      : "Sonraki adım"}
                </Btn>
              </View>
            </View>
          )}
          <T color={c.muted} size={12} style={{ marginTop: 20 }}>
            Süre yaklaşık mutfak süresidir. Uzun dinlendirme, soğutma ve ön
            ıslatma ayrıca planlanır.
          </T>
        </View>
      </View>
    </Shell>
  );
}
