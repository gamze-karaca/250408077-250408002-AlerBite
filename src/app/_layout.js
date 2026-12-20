import React from "react";
import { ActivityIndicator, View } from "react-native";
import { Stack } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { KitchenProvider, useKitchen } from "../lib/store";
import { c } from "../ui";
function Routes() {
  const { user, ready } = useKitchen();
  if (!ready) return <ActivityIndicator color={c.green} />;
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: c.paper },
        animation: "fade",
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Protected guard={!!user}>
        {["kesfet", "defter", "favoriler", "profil", "yeni", "tarif/[id]"].map(
          (name) => (
            <Stack.Screen key={name} name={name} />
          ),
        )}
      </Stack.Protected>
    </Stack>
  );
}
export default function Layout() {
  const [fonts, error] = useFonts({
    AtlasSerif: require("@expo-google-fonts/playfair-display/600SemiBold/PlayfairDisplay_600SemiBold.ttf"),
    AtlasItalic: require("@expo-google-fonts/playfair-display/500Medium_Italic/PlayfairDisplay_500Medium_Italic.ttf"),
    AtlasSans: require("@expo-google-fonts/dm-sans/400Regular/DMSans_400Regular.ttf"),
    AtlasBold: require("@expo-google-fonts/dm-sans/600SemiBold/DMSans_600SemiBold.ttf"),
  });
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: c.paper }}>
        <StatusBar style="dark" />
        <KitchenProvider>
          {fonts || error ? (
            <Routes />
          ) : (
            <View style={{ flex: 1, justifyContent: "center" }}>
              <ActivityIndicator color={c.green} />
            </View>
          )}
        </KitchenProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
