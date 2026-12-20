import React from "react";
import { View } from "react-native";
export function LinearGradient({ colors, locations, style }) {
  return (
    <View
      pointerEvents="none"
      style={[
        style,
        {
          backgroundImage:
            "linear-gradient(to bottom," +
            colors
              .map((v, i) => v + " " + Math.round(locations[i] * 100) + "%")
              .join(",") +
            ")",
        },
      ]}
    />
  );
}
