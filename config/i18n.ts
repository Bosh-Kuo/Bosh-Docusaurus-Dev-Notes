import type { Config } from "@docusaurus/types";

// docusaurus.config.ts 與 scripts/build.mjs 共用這份語系清單，讓建置順序和網站設定保持一致。
export default {
  defaultLocale: "zh-Hant",
  locales: ["zh-Hant", "en"],
  // 單獨執行 build --locale en 時，Docusaurus 預設使用網站根路徑。
  // 明確指定 /en/，讓英文連結保留前綴，並將檔案寫入 build/en/，避免覆蓋繁中站。
  localeConfigs: {
    "zh-Hant": { label: "繁體中文", htmlLang: "zh-Hant", baseUrl: "/" },
    en: { label: "English", htmlLang: "en", baseUrl: "/en/" },
  },
} satisfies Config["i18n"];
