import React from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Image,
  useWindowDimensions,
  Platform,
} from "react-native";
import {
  CookingPot,
  BookOpen,
  Compass,
  Heart,
  UserRound,
  Check,
  MapPin,
  Clock3,
  ArrowUpRight,
  Bookmark,
} from "lucide-react-native";
import { router } from "expo-router";
import { useKitchen } from "./lib/store";
import { photos } from "./data/photos";
import { imageSource, nutrition } from "./lib/catalog";
export const c = {
  paper: "#F9F6EF",
  card: "#FFFCF6",
  ink: "#222D25",
  muted: "#61695F",
  faint: "#E1DCCD",
  green: "#294B38",
  pale: "#E9EDDF",
  rust: "#A0442A",
  blush: "#F3E5D9",
  white: "#FFFFFF",
};
export const row = { flexDirection: "row", alignItems: "center" };
export const serif = "AtlasSerif",
  italic = "AtlasItalic",
  sans = "AtlasSans",
  bold = "AtlasBold";
export function T({
  children,
  size = 15,
  color = c.ink,
  face = sans,
  style,
  ...props
}) {
  return (
    <Text
      {...props}
      style={[
        {
          fontFamily: face,
          fontSize: size,
          color,
          lineHeight: Math.round(size * 1.36),
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
export function Label({ children, color = c.rust }) {
  return (
    <T size={10} face={bold} color={color} style={{ letterSpacing: 1.8 }}>
      {children}
    </T>
  );
}
export function Tap({ children, onPress, style, label, disabled, ...rest }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      accessibilityState={{ disabled: !!disabled }}
      onPress={onPress}
      {...rest}
      style={({ pressed, hovered }) => [
        style,
        { opacity: disabled ? 0.48 : pressed ? 0.74 : hovered ? 0.9 : 1 },
      ]}
    >
      {children}
    </Pressable>
  );
}
export function Btn({
  children,
  onPress,
  icon: Icon,
  kind = "primary",
  disabled,
  style,
}) {
  const fill =
    kind === "primary"
      ? c.green
      : kind === "rust"
        ? c.rust
        : kind === "subtle"
          ? c.pale
          : "transparent";
  const fg = kind === "primary" || kind === "rust" ? c.white : c.green;
  return (
    <Tap
      onPress={onPress}
      disabled={disabled}
      style={[
        row,
        {
          minHeight: 48,
          paddingHorizontal: 17,
          paddingVertical: 10,
          borderRadius: 10,
          backgroundColor: fill,
          borderWidth: kind === "outline" ? 1 : 0,
          borderColor: c.faint,
          justifyContent: "center",
          gap: 9,
        },
        style,
      ]}
    >
      <T face={bold} size={14} color={fg}>
        {children}
      </T>
      {Icon && <Icon color={fg} size={17} strokeWidth={1.8} />}
    </Tap>
  );
}
export function Circle({
  icon: Icon,
  onPress,
  label,
  active = false,
  inverse = false,
}) {
  const fg = inverse ? "#fff" : active ? c.rust : c.green;
  return (
    <Tap
      label={label}
      onPress={onPress}
      hitSlop={3}
      style={{
        width: 40,
        height: 40,
        borderWidth: 1,
        borderColor: inverse ? "#ffffff82" : c.faint,
        borderRadius: 22,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: inverse ? "#33231670" : c.card,
      }}
    >
      <Icon
        size={18}
        color={fg}
        fill={active ? fg : "none"}
        strokeWidth={1.7}
      />
    </Tap>
  );
}
export function Field({ title, icon: Icon, trailing, style, ...props }) {
  return (
    <View style={[{ gap: 7 }, style]}>
      {title && (
        <T size={13} face={bold}>
          {title}
        </T>
      )}
      <View
        style={[
          row,
          {
            paddingHorizontal: 13,
            borderColor: c.faint,
            borderWidth: 1,
            borderRadius: 10,
            backgroundColor: c.card,
            minHeight: 48,
            gap: 10,
          },
        ]}
      >
        {Icon && <Icon size={17} color={c.muted} />}
        <TextInput
          accessibilityLabel={title || props.placeholder}
          placeholderTextColor="#777C72"
          {...props}
          style={[
            {
              fontFamily: sans,
              color: c.ink,
              fontSize: 15,
              flex: 1,
              minWidth: 0,
              paddingVertical: 13,
            },
            props.multiline && { minHeight: 86, textAlignVertical: "top" },
            Platform.OS === "web" && { outlineStyle: "none" },
          ]}
        />
        {trailing}
      </View>
    </View>
  );
}
export function Chip({ children, selected, onPress, icon: Icon }) {
  return (
    <Tap
      onPress={onPress}
      accessibilityState={{ selected: !!selected }}
      style={[
        row,
        {
          paddingHorizontal: 13,
          paddingVertical: 9,
          borderRadius: 20,
          backgroundColor: selected ? c.green : c.card,
          borderWidth: 1,
          borderColor: selected ? c.green : c.faint,
          gap: 5,
        },
      ]}
    >
      {Icon && <Icon size={14} color={selected ? "white" : c.muted} />}
      <T size={12} face={bold} color={selected ? "white" : c.muted}>
        {children}
      </T>
    </Tap>
  );
}
export function SourceImage({ recipe, style }) {
  return (
    <Image
      accessibilityLabel={recipe.name}
      resizeMode="cover"
      source={
        recipe.photo ? { uri: recipe.photo } : imageSource(photos[recipe.id])
      }
      style={[{ backgroundColor: c.faint }, style]}
    />
  );
}
export function Brand() {
  return (
    <View style={[row, { gap: 10 }]}>
      <View
        style={{
          width: 39,
          height: 39,
          borderRadius: 12,
          backgroundColor: c.rust,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CookingPot size={25} color="#fff5df" strokeWidth={1.6} />
      </View>
      <T size={26} face={serif} style={{ letterSpacing: -1 }}>
        Sofra Atlası
      </T>
    </View>
  );
}
const navItems = [
  ["/kesfet", "Keşfet", Compass],
  ["/defter", "Defterim", BookOpen],
  ["/favoriler", "Favoriler", Heart],
  ["/profil", "Profil", UserRound],
];
function Nav({ active, mobile }) {
  return (
    <View
      style={[
        row,
        {
          gap: mobile ? 0 : 6,
          justifyContent: mobile ? "space-around" : "flex-end",
          backgroundColor: c.paper,
        },
        mobile && {
          borderTopWidth: 1,
          borderColor: c.faint,
          paddingVertical: 5,
        },
      ]}
    >
      {navItems.map(([url, name, Icon]) => (
        <Tap
          key={url}
          onPress={() => router.replace(url)}
          style={[
            mobile
              ? { alignItems: "center", gap: 3, padding: 6, minWidth: 56 }
              : [
                  row,
                  {
                    gap: 7,
                    paddingHorizontal: 13,
                    paddingVertical: 9,
                    borderRadius: 20,
                    backgroundColor: active === url ? c.pale : "transparent",
                  },
                ],
          ]}
        >
          <Icon
            size={mobile ? 19 : 16}
            color={active === url ? c.green : c.muted}
            strokeWidth={active === url ? 2.3 : 1.6}
          />
          <T
            face={bold}
            size={mobile ? 10 : 13}
            color={active === url ? c.green : c.muted}
          >
            {name}
          </T>
        </Tap>
      ))}
    </View>
  );
}
export function Shell({ children, active, auth = false, scrollRef }) {
  const { width } = useWindowDimensions(),
    compact = width < 760;
  const { notice } = useKitchen();
  const px = compact ? 18 : width < 1050 ? 34 : 54;
  return (
    <View style={{ flex: 1, backgroundColor: c.paper }}>
      <View style={{ borderBottomWidth: 1, borderColor: c.faint }}>
        <View
          style={[
            row,
            {
              width: "100%",
              maxWidth: 1400,
              alignSelf: "center",
              justifyContent: "space-between",
              paddingHorizontal: px,
              paddingVertical: compact ? 12 : 18,
              gap: 10,
            },
          ]}
        >
          <Brand />
          {auth ? (
            <View style={[row, { gap: 7 }]}>
              <BookOpen size={16} color={c.rust} />
              <T size={12} face={bold} color={c.muted}>
                Türk mutfağı arşivi
              </T>
            </View>
          ) : !compact ? (
            <Nav active={active} />
          ) : (
            <T size={12} face={bold} color={c.muted}>
              AlerBite
            </T>
          )}
        </View>
      </View>
      <ScrollView
        ref={scrollRef}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          width: "100%",
          alignSelf: "center",
          maxWidth: 1400,
          paddingHorizontal: px,
          paddingTop: compact ? 18 : 32,
          paddingBottom: 40,
        }}
      >
        {children}
      </ScrollView>
      {!auth && compact && <Nav active={active} mobile />}
      {notice ? (
        <View
          accessibilityLiveRegion="polite"
          style={[
            row,
            {
              alignSelf: "center",
              position: "absolute",
              bottom: compact && !auth ? 76 : 20,
              backgroundColor: c.green,
              borderRadius: 10,
              paddingHorizontal: 16,
              paddingVertical: 12,
              gap: 8,
              maxWidth: "90%",
            },
          ]}
        >
          <Check size={16} color="white" />
          <T size={13} color="white">
            {notice}
          </T>
        </View>
      ) : null}
    </View>
  );
}
export function Section({ children, action, style }) {
  return (
    <View
      style={[
        row,
        {
          justifyContent: "space-between",
          gap: 10,
          marginTop: 25,
          marginBottom: 14,
        },
        style,
      ]}
    >
      <T size={26} face={serif} style={{ flexShrink: 1, letterSpacing: -0.6 }}>
        {children}
      </T>
      {action}
    </View>
  );
}
export function RecipeCard({
  recipe,
  onPress,
  width,
  compact = false,
  showSave = false,
}) {
  const { library, toggle } = useKitchen();
  return (
    <View
      style={{
        width,
        backgroundColor: c.card,
        borderColor: c.faint,
        borderWidth: 1,
        borderRadius: 13,
        overflow: "hidden",
      }}
    >
      <Tap
        label={recipe.name + " tarifini aç"}
        onPress={onPress}
        style={compact ? row : undefined}
      >
        <SourceImage
          recipe={recipe}
          style={
            compact
              ? { width: 100, height: 106 }
              : { width: "100%", aspectRatio: 1.68 }
          }
        />
        <View
          style={{
            flex: compact ? 1 : undefined,
            paddingHorizontal: compact ? 12 : 15,
            paddingVertical: 12,
            gap: 4,
          }}
        >
          <T
            size={10}
            face={bold}
            color={c.rust}
            style={{ letterSpacing: 1.15 }}
          >
            {recipe.place.toLocaleUpperCase("tr-TR")}
          </T>
          <T size={compact ? 18 : 21} face={serif} numberOfLines={2}>
            {recipe.name}
          </T>
          <View style={[row, { gap: 5, marginTop: 2 }]}>
            <Clock3 size={12} color={c.muted} />
            <T size={12} color={c.muted}>
              {recipe.minutes} dk · {nutrition(recipe).kcal} kcal
            </T>
          </View>
        </View>
        {compact && (
          <View style={{ paddingRight: 12 }}>
            <ArrowUpRight color={c.muted} size={16} />
          </View>
        )}
      </Tap>
      {showSave && (
        <View style={{ position: "absolute", right: 8, top: 8 }}>
          <Circle
            icon={Bookmark}
            active={library.saved.includes(recipe.id)}
            label={
              library.saved.includes(recipe.id)
                ? "Defterden çıkar"
                : "Deftere kaydet"
            }
            onPress={() => toggle("saved", recipe.id)}
          />
        </View>
      )}
    </View>
  );
}
export function Location({ place, color = "white" }) {
  return (
    <View style={[row, { gap: 5 }]}>
      <MapPin size={14} color={color} />
      <T size={12} color={color} face={bold}>
        {place}
      </T>
    </View>
  );
}
