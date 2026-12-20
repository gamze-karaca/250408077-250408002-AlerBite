import AsyncStorage from "@react-native-async-storage/async-storage";
import { getRandomValues } from "expo-crypto";
import * as Picker from "expo-image-picker";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
export const storage = AsyncStorage;
export const randomBytes = (n) => getRandomValues(new Uint8Array(n));
export async function pickPhoto() {
  const result = await Picker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.8,
  });
  if (result.canceled) return null;
  const asset = result.assets[0];
  const context = ImageManipulator.manipulate(asset.uri);
  if (Math.max(asset.width, asset.height) > 760)
    context.resize(
      asset.width >= asset.height ? { width: 760 } : { height: 760 },
    );
  const image = await context.renderAsync();
  try {
    const result = await image.saveAsync({
      compress: 0.7,
      format: SaveFormat.JPEG,
      base64: true,
    });
    return "data:image/jpeg;base64," + result.base64;
  } finally {
    image.release();
    context.release();
  }
}
