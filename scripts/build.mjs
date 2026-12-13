import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
// 此腳本由 Node.js 24 直接執行，載入本機 TypeScript 模組時需保留 .ts 副檔名。
import i18n from "../config/i18n.ts";

// Docusaurus 預設在同一個 Node.js 程序依序建置所有語系，切換語系時仍可能保留上一輪的記憶體。
// yarn build 為每個語系啟動獨立的子程序，等上一個程序結束、釋放記憶體後再建置下一個語系。
const cli = fileURLToPath(import.meta.resolve("@docusaurus/core/bin/docusaurus.mjs"));

// 若使用者已指定語系（例如 yarn build --locale en），就原樣轉交參數，避免又建置全站。
const args = process.argv.slice(2);
const hasLocale = args.some((arg) => arg === "--locale" || arg === "-l" || arg.startsWith("--locale="));

// 預設語系會先清空輸出根目錄 build/。若最後才建置繁中，會連已產生的 build/en/ 一起刪除。
const locales = [i18n.defaultLocale, ...i18n.locales.filter((locale) => locale !== i18n.defaultLocale)];
const builds = hasLocale ? [args] : locales.map((locale) => [...args, "--locale", locale]);

for (const options of builds) {
  // process.execPath 沿用啟動此腳本的 Node.js，stdio 設為 inherit 讓 Vercel 保留建置日誌。
  const result = spawnSync(process.execPath, [cli, "build", ...options], { stdio: "inherit" });
  // 任一語系失敗就停止，避免部署不完整的網站。若程序被訊號終止，status 為 null，改回傳 1。
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
