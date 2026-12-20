const { defineConfig } = require("eslint/config");
const expo = require("eslint-config-expo/flat");
module.exports = defineConfig([
  expo,
  {
    ignores: [
      "dist/**",
      "web-build/**",
      "node_modules/**",
      "iterator.js",
      "yallist.js",
      "native-export/**",
    ],
  },
  {
    files: ["scripts/standalone/*.js", "src/lib/device.web.js"],
    languageOptions: {
      globals: {
        window: "readonly",
        document: "readonly",
        localStorage: "readonly",
        history: "readonly",
        location: "readonly",
        Image: "readonly",
        Event: "readonly",
        URL: "readonly",
      },
    },
  },
]);
