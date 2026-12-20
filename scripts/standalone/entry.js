import React from "react";
import { AppRegistry } from "react-native";
import { KitchenProvider, useKitchen } from "../../src/lib/store";
import { usePath, Redirect } from "./router";
import Login from "../../src/screens/Login";
import Browse from "../../src/screens/Browse";
import Detail from "../../src/screens/Detail";
import Profile from "../../src/screens/Profile";
import Create from "../../src/screens/Create";
function Screen() {
  const route = usePath(),
    { ready, user } = useKitchen();
  if (!ready) return null;
  if (!user && route !== "/") return <Redirect href="/" />;
  if (route === "/") return <Login />;
  if (route.startsWith("/tarif/")) return <Detail />;
  if (route === "/profil") return <Profile />;
  if (route === "/yeni") return <Create />;
  if (["/kesfet", "/defter", "/favoriler"].includes(route))
    return <Browse key={route} page={route.slice(1)} />;
  return <Redirect href="/" />;
}
function App() {
  return (
    <KitchenProvider>
      <Screen />
    </KitchenProvider>
  );
}
AppRegistry.registerComponent("Sofra", () => App);
AppRegistry.runApplication("Sofra", {
  rootTag: document.getElementById("root"),
});
