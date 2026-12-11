import { useEffect, useRef, useState } from "react";
import { DemoButton, DemoFrame, Readout, useLocaleText } from "./shared";

/*
 * @property 寫在 shadow root 的樣式表裡會被忽略；搬到 document 後才生效。
 * 模擬 Tailwind v4 的 box-shadow: var(--tw-ring-shadow), var(--tw-shadow) 寫法。
 */

const PROPERTY_RULE = '@property --demo-ring{syntax:"*";inherits:false;initial-value:0 0 #0000}';
const CARD_CSS = `.card{--demo-shadow:0 10px 26px rgba(0,0,0,.32);box-shadow:var(--demo-ring),var(--demo-shadow);
padding:16px 18px;border-radius:10px;background:var(--background);color:var(--foreground);
font:15px/1.5 "Inter Variable","Noto Sans TC Variable",sans-serif;max-width:320px;margin:10px}`;

const TEXT = {
  title: { zh: "實驗：shadow root 裡的 @property", en: "Experiment: @property inside a shadow root" },
  descPrefix: {
    zh: "卡片在 shadow root 內，樣式是 ",
    en: "The card lives in a shadow root and is styled with ",
  },
  descMiddle: { zh: "，而 ", en: ", while " },
  descSuffix: {
    zh: " 只由同一張樣式表裡的 @property 提供初始值。",
    en: " only gets its initial value from an @property rule in the same stylesheet.",
  },
  card: { zh: "我應該要有陰影的卡片", en: "I should have a shadow" },
  hoist: { zh: "把 @property 搬到 document", en: "Move @property to document" },
  unhoist: { zh: "從 document 移除 @property", en: "Remove @property from document" },
  missing: {
    zh: "陰影消失：shadow root 裡的 @property 被忽略，var(--demo-ring) 沒有值，整條 box-shadow 宣告失效。",
    en: "No shadow: the @property in the shadow root is ignored, var(--demo-ring) has no value, and the whole box-shadow declaration becomes invalid.",
  },
  hoisted: {
    zh: "陰影出現了：document 層的 @property 生效，--demo-ring 拿到初始值，整條 box-shadow 合法。",
    en: "The shadow is back: the @property on document takes effect, --demo-ring gets its initial value, and box-shadow is valid again.",
  },
  accepted: {
    zh: "陰影正常：這個瀏覽器在 shadow root 裡也接受了 @property。我在 Chrome 上實測會被忽略，所以仍然搬到 document。",
    en: "The shadow shows: this browser accepts @property inside a shadow root. Chrome ignored it in my tests, so I still move it to document.",
  },
};

export default function PropertyRuleDemo() {
  const t = useLocaleText();
  const hostRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const documentSheetRef = useRef<CSSStyleSheet | null>(null);
  const [hoisted, setHoisted] = useState(false);
  const [reading, setReading] = useState("");
  const cardText = t(TEXT.card);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || host.shadowRoot) return;
    const shadow = host.attachShadow({ mode: "open" });
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(PROPERTY_RULE + CARD_CSS);
    shadow.adoptedStyleSheets = [sheet];
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = cardText;
    shadow.append(card);
    cardRef.current = card;
    const documentSheet = new CSSStyleSheet();
    documentSheet.replaceSync(PROPERTY_RULE);
    documentSheetRef.current = documentSheet;
    return () => {
      document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== documentSheet);
    };
  }, [cardText]);

  useEffect(() => {
    const documentSheet = documentSheetRef.current;
    if (!documentSheet) return;
    const others = document.adoptedStyleSheets.filter((s) => s !== documentSheet);
    document.adoptedStyleSheets = hoisted ? [...others, documentSheet] : others;
    const frame = requestAnimationFrame(() => {
      const card = cardRef.current;
      if (!card) return;
      const shadow = getComputedStyle(card).boxShadow;
      const visible = Boolean(shadow) && shadow !== "none";
      const verdict = visible ? (hoisted ? t(TEXT.hoisted) : t(TEXT.accepted)) : t(TEXT.missing);
      setReading(`getComputedStyle(card).boxShadow → ${shadow}\n\n${verdict}`);
    });
    return () => cancelAnimationFrame(frame);
  }, [hoisted, t]);

  return (
    <DemoFrame
      title={t(TEXT.title)}
      description={
        <>
          {t(TEXT.descPrefix)}
          <code>box-shadow: var(--demo-ring), var(--demo-shadow)</code>
          {t(TEXT.descMiddle)}
          <code>--demo-ring</code>
          {t(TEXT.descSuffix)}
        </>
      }
    >
      <div className="rounded-lg border border-solid border-border bg-background p-3">
        <div ref={hostRef} />
      </div>
      <div className="mt-3">
        <DemoButton pressed={hoisted} onClick={() => setHoisted((v) => !v)}>
          {hoisted ? t(TEXT.unhoist) : t(TEXT.hoist)}
        </DemoButton>
      </div>
      <Readout>{reading}</Readout>
    </DemoFrame>
  );
}
