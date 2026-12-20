import React from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { LogOut, ShieldCheck, Heart, Bookmark } from "lucide-react-native";
import { useKitchen } from "../lib/store";
import { allergens } from "../lib/catalog";
import {
  Shell,
  T,
  Btn,
  Label,
  Chip,
  Section,
  c,
  row,
  serif,
  bold,
} from "../ui";
export default function Profile() {
  const { user, library, toggle, logout, setNotice } = useKitchen();
  async function exit() {
    try {
      await logout();
      router.replace("/");
    } catch {
      setNotice("Çıkış kaydedilemedi. Tekrar dene.");
    }
  }
  return (
    <Shell active="/profil">
      <View style={{ maxWidth: 780, gap: 8 }}>
        <Label>KİŞİSEL TARİF DEFTERİN</Label>
        <T face={serif} size={39}>
          {user?.name || "Profil"}
        </T>
        <T color={c.muted}>
          {user?.id === "guest" ? "Misafir profili" : user?.id} · Bu cihazda
          kayıtlı
        </T>
        <View style={[row, { gap: 10, marginVertical: 8, flexWrap: "wrap" }]}>
          <Btn
            kind="subtle"
            icon={Bookmark}
            onPress={() => router.replace("/defter")}
          >
            {
              new Set([...library.saved, ...library.custom.map((r) => r.id)])
                .size
            }{" "}
            kayıt
          </Btn>
          <Btn
            kind="outline"
            icon={Heart}
            onPress={() => router.replace("/favoriler")}
          >
            {library.favorites.length} favori
          </Btn>
        </View>
        <Section>Alerjen tercihlerim</Section>
        <T color={c.muted}>
          Seçtiğin alerjenleri içeren tarifler keşif listesinden ve sürpriz
          önerilerden çıkarılır.
        </T>
        <View style={[row, { flexWrap: "wrap", gap: 8, marginVertical: 10 }]}>
          {allergens.map((a) => (
            <Chip
              key={a}
              selected={library.excluded.includes(a)}
              onPress={() => toggle("excluded", a)}
            >
              {a}
            </Chip>
          ))}
        </View>
        <View
          style={{
            padding: 16,
            borderRadius: 10,
            backgroundColor: c.pale,
            gap: 7,
          }}
        >
          <View style={[row, { gap: 7 }]}>
            <ShieldCheck size={17} color={c.green} />
            <T face={bold} size={14}>
              Malzeme listesi esas alınır
            </T>
          </View>
          <T size={13} color={c.muted}>
            Sert kabuklu meyveler ceviz, badem, fındık ve Antep fıstığı gibi
            malzemeleri kapsar. Paketli ürünlerin içeriği ve mutfaktaki çapraz
            temas değişebilir. Porsiyon değerleri ortalama malzeme
            bileşimlerinden hesaplanır.
          </T>
        </View>
        <Section>Defter hakkında</Section>
        <T size={14} color={c.muted}>
          Hesap, alerjen tercihleri, fotoğraflar ve tarifler bu cihazda
          saklanır. Atlas 128 ev tipi tarif içerir. Katalog görselleri yapay
          zekâyla oluşturulmuş sunum örnekleridir.
        </T>
        <Btn
          kind="outline"
          icon={LogOut}
          style={{ alignSelf: "flex-start", marginTop: 12 }}
          onPress={exit}
        >
          Çıkış yap
        </Btn>
      </View>
    </Shell>
  );
}
