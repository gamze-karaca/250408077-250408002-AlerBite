import React, { useState } from "react";
import {
  View,
  Image,
  StyleSheet,
  useWindowDimensions,
  ActivityIndicator,
} from "react-native";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  UserRound,
  Clock3,
  ChevronLeft,
  ChevronRight,
  BookOpen,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router, Redirect } from "expo-router";
import { useKitchen } from "../lib/store";
import { recipes, imageSource } from "../lib/catalog";
import { photos } from "../data/photos";
import {
  T,
  Label,
  Tap,
  Btn,
  Field,
  Shell,
  Section,
  RecipeCard,
  Location,
  Circle,
  row,
  c,
  serif,
  italic,
  bold,
} from "../ui";
const covers = [
  {
    r: recipes[64],
    title: "Kayseri mantısı",
    image: require("../../assets/cover.jpg"),
  },
  { r: recipes[33], title: "Yaprak sarma", image: photos["034"] },
  { r: recipes[113], title: "Hatay künefesi", image: photos["114"] },
];
export default function Login() {
  const { width } = useWindowDimensions(),
    wide = width >= 830;
  const { authenticate, guest, ready, user } = useKitchen();
  const [register, setRegister] = useState(false),
    [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [name, setName] = useState(""),
    [visible, setVisible] = useState(false),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [slide, setSlide] = useState(0);
  const cover = covers[slide];
  const action = async (mode, id) => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      if (mode === "guest") await guest();
      else await authenticate({ register, email, password, name });
      router.replace(id ? "/tarif/" + id : "/kesfet");
    } catch (e) {
      setError(e.message || "Giriş yapılamadı. Tekrar dene.");
      setBusy(false);
    }
  };
  if (!ready)
    return (
      <View
        style={{ flex: 1, justifyContent: "center", backgroundColor: c.paper }}
      >
        <ActivityIndicator color={c.green} />
      </View>
    );
  if (user && !busy) return <Redirect href="/kesfet" />;
  const imgH = wide ? 534 : width > 560 ? 320 : 238;
  return (
    <Shell auth>
      <View
        style={{
          flexDirection: wide ? "row" : "column",
          gap: wide ? Math.min(width * 0.05, 84) : 25,
          alignItems: wide ? "center" : "stretch",
        }}
      >
        <View
          style={{
            flex: wide ? 1.24 : undefined,
            height: imgH,
            overflow: "hidden",
            borderRadius: 18,
            backgroundColor: "#422e23",
          }}
        >
          <Image
            source={imageSource(cover.image)}
            resizeMode="cover"
            style={StyleSheet.absoluteFillObject}
          />
          <LinearGradient
            colors={[
              "rgba(21,24,17,0.18)",
              "rgba(21,24,17,0.01)",
              "rgba(20,24,16,0.90)",
            ]}
            locations={[0, 0.42, 1]}
            style={StyleSheet.absoluteFillObject}
          />
          <View
            style={{
              flex: 1,
              justifyContent: "space-between",
              padding: wide ? 28 : 18,
            }}
          >
            <View
              style={[
                row,
                {
                  alignSelf: "flex-start",
                  backgroundColor: "#fffaee",
                  paddingHorizontal: 12,
                  paddingVertical: 7,
                  borderRadius: 22,
                  gap: 6,
                },
              ]}
            >
              <BookOpen size={13} color={c.rust} />
              <Label>ATLASTAN SEÇKİ</Label>
            </View>
            <View style={{ gap: 7 }}>
              <Location place={cover.r.region + "  /  " + cover.r.place} />
              <Tap
                label={cover.r.name + " tarifine git"}
                onPress={() => action("guest", cover.r.id)}
                style={[row, { gap: 10, justifyContent: "space-between" }]}
              >
                <T
                  face={serif}
                  size={wide ? 47 : 32}
                  color="white"
                  style={{ letterSpacing: -1.7, flexShrink: 1 }}
                >
                  {cover.title}
                </T>
                <ArrowUpRight color="white" size={27} />
              </Tap>
              <View
                style={[
                  row,
                  {
                    justifyContent: "space-between",
                    borderTopWidth: 1,
                    borderColor: "#ffffff59",
                    paddingTop: 10,
                  },
                ]}
              >
                <View style={[row, { gap: 7 }]}>
                  <Clock3 color="white" size={14} />
                  <T size={12} color="white">
                    {cover.r.minutes} dk · {cover.r.servings} kişilik
                  </T>
                </View>
                <View style={[row, { gap: 8 }]}>
                  <Circle
                    icon={ChevronLeft}
                    label="Önceki seçki"
                    inverse
                    onPress={() => setSlide((slide + 2) % 3)}
                  />
                  <Circle
                    icon={ChevronRight}
                    label="Sonraki seçki"
                    inverse
                    onPress={() => setSlide((slide + 1) % 3)}
                  />
                </View>
              </View>
            </View>
          </View>
        </View>
        <View
          style={{
            flex: wide ? 0.88 : undefined,
            maxWidth: wide ? 450 : undefined,
            width: "100%",
            paddingRight: width > 1150 ? 20 : 0,
          }}
        >
          <Label>KİŞİSEL TARİF DEFTERİN</Label>
          <T
            face={serif}
            size={wide ? 44 : 35}
            style={{ letterSpacing: -1.8, marginTop: 6 }}
          >
            {register ? "Sofrada yerin hazır." : "Sofrana hoş geldin."}
          </T>
          <T
            color={c.muted}
            size={15}
            style={{ marginTop: 6, marginBottom: 19 }}
          >
            {register
              ? "Tariflerini bu cihazda saklamak için hesabını oluştur."
              : "Yedi bölgeden tarifleri keşfet, sevdiklerini biriktir."}
          </T>
          <View
            style={[
              row,
              {
                backgroundColor: "#ECE9DF",
                borderRadius: 10,
                padding: 4,
                marginBottom: 17,
              },
            ]}
          >
            {["Giriş yap", "Hesap oluştur"].map((v, i) => (
              <Tap
                key={v}
                onPress={() => {
                  setRegister(!!i);
                  setError("");
                }}
                style={{
                  flex: 1,
                  alignItems: "center",
                  padding: 8,
                  borderRadius: 7,
                  backgroundColor: register === !!i ? c.card : "transparent",
                }}
              >
                <T
                  face={bold}
                  size={13}
                  color={register === !!i ? c.ink : c.muted}
                >
                  {v}
                </T>
              </Tap>
            ))}
          </View>
          <View style={{ gap: 12 }}>
            {register && (
              <Field
                title="Adın"
                icon={UserRound}
                placeholder="Sana nasıl hitap edelim?"
                value={name}
                maxLength={50}
                onChangeText={setName}
              />
            )}
            <Field
              title="E-posta adresi"
              icon={Mail}
              placeholder="ornek@eposta.com"
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <Field
              title="Parola"
              icon={LockKeyhole}
              placeholder={register ? "En az 8 karakter" : "Parolanı gir"}
              secureTextEntry={!visible}
              autoCapitalize="none"
              value={password}
              onChangeText={setPassword}
              onSubmitEditing={() => action("auth")}
              trailing={
                <Tap
                  label={visible ? "Parolayı gizle" : "Parolayı göster"}
                  onPress={() => setVisible(!visible)}
                >
                  {visible ? (
                    <EyeOff size={18} color={c.muted} />
                  ) : (
                    <Eye size={18} color={c.muted} />
                  )}
                </Tap>
              }
            />
            {!!error && (
              <T accessibilityLiveRegion="polite" color={c.rust} size={13}>
                {error}
              </T>
            )}
            <Btn
              disabled={busy}
              icon={ArrowRight}
              onPress={() => action("auth")}
            >
              {busy
                ? "Açılıyor…"
                : register
                  ? "Hesabımı oluştur"
                  : "Giriş yap ve keşfet"}
            </Btn>
            <Btn
              disabled={busy}
              kind="outline"
              icon={ArrowUpRight}
              onPress={() => action("guest")}
            >
              Misafir olarak keşfet
            </Btn>
          </View>
        </View>
      </View>
      <Section
        action={
          <T face={italic} size={14} color={c.muted}>
            128 tarif · 7 bölge
          </T>
        }
      >
        Atlas’tan seçmeler
      </Section>
      <View style={{ flexDirection: wide ? "row" : "column", gap: 12 }}>
        {[recipes[16], recipes[32], recipes[112]].map((r) => (
          <View key={r.id} style={{ flex: wide ? 1 : undefined }}>
            <RecipeCard
              recipe={r}
              compact
              onPress={() => action("guest", r.id)}
            />
          </View>
        ))}
      </View>
    </Shell>
  );
}
