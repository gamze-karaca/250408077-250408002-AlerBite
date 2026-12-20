import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";
const result = await build({
  entryPoints: ["scripts/standalone/entry.js"],
  bundle: true,
  write: false,
  minify: true,
  legalComments: "inline",
  loader: { ".js": "jsx", ".jpg": "dataurl" },
  resolveExtensions: [".web.js", ".js", ".jsx", ".json", ".mjs"],
  platform: "browser",
  define: { "process.env.NODE_ENV": '"production"', __DEV__: "false" },
  alias: {
    "react-native": "react-native-web",
    "lucide-react-native": "lucide-react",
    "expo-router": path.resolve("scripts/standalone/router.js"),
    "expo-linear-gradient": path.resolve("scripts/standalone/gradient.js"),
  },
});
const fontFamilies = {
  AtlasSerif: "playfair-display/600SemiBold/PlayfairDisplay_600SemiBold",
  AtlasItalic:
    "playfair-display/500Medium_Italic/PlayfairDisplay_500Medium_Italic",
  AtlasSans: "dm-sans/400Regular/DMSans_400Regular",
  AtlasBold: "dm-sans/600SemiBold/DMSans_600SemiBold",
};
const fonts = Object.entries(fontFamilies)
  .map(
    ([name, file]) =>
      "@font-face{font-family:" +
      name +
      ";src:url(data:font/ttf;base64," +
      fs
        .readFileSync("node_modules/@expo-google-fonts/" + file + ".ttf")
        .toString("base64") +
      ") format('truetype');font-display:swap}",
  )
  .join("");
const js = result.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const html =
  '<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#F9F6EF"><title>Sofra Atlası · AlerBite</title><style>' +
  fonts +
  'html,body,#root{margin:0;height:100%;background:#F9F6EF}#root{display:flex}input:focus-visible,textarea:focus-visible,[role=button]:focus-visible{outline:2px solid #A0442A!important;outline-offset:2px}*{box-sizing:border-box}</style></head><body><div id="root"></div><script>' +
  js +
  "</script></body></html>";
const licenses = [
  "@expo-google-fonts/dm-sans/LICENSE_FONT",
  "@expo-google-fonts/playfair-display/LICENSE_FONT",
  "lucide-react/LICENSE",
  "react/LICENSE",
  "react-dom/LICENSE",
  "react-native-web/LICENSE",
  "bcryptjs/LICENSE",
];
const notices = licenses
  .map((file) => file + "\n" + fs.readFileSync("node_modules/" + file, "utf8"))
  .join("\n\n");
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync(
  "dist/Sofra-Atlasi.html",
  html.replace(
    "</head>",
    "<!--\n" + notices.replaceAll("--", "—") + "\n-->\n</head>",
  ),
);
console.log("Tek dosyalık uygulama hazır.");
