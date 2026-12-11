import { useCallback, useEffect, useId, useRef, useState } from "react";
import { appText, DemoButton, DemoFrame, hostText, Readout, useLocaleText } from "./shared";

/*
 * 真實的 Shadow DOM 實驗：注入「舊專案風格」的全域 CSS，觀察選擇器被擋住、繼承卻滲進去，
 * 再在 shadow root 第一層加上 all: initial 切斷繼承。
 */

const SHADOW_CSS = `
.scope{display:block;padding:14px;border:2px dashed #c2410c;border-radius:8px}
.scope.cut{all:initial;display:block;padding:14px;border:2px dashed #c2410c;border-radius:8px;
  font:15px/1.5 "Inter Variable","Noto Sans TC Variable",sans-serif;color:var(--foreground)}
p{margin:0 0 10px}
button{font:inherit;background:#c2410c;color:#fff;border:0;border-radius:6px;padding:8px 14px}
`;

const TEXT = {
  title: { zh: "實驗：注入舊專案風格的全域 CSS", en: "Experiment: inject old-platform-style global CSS" },
  descPrefix: { zh: "注入的規則只作用在這個實驗區：", en: "The injected rules only apply inside this demo: " },
  descAnd: { zh: " 與 ", en: " and " },
  descSuffix: { zh: "。shadow root 內有自己的 ", en: ". The shadow root has its own " },
  descEnd: { zh: " 規則。", en: " rule." },
  inject: { zh: "注入舊專案全域 CSS", en: "Inject global CSS" },
  cut: { zh: "在 shadow 第一層加 all: initial", en: "Add all: initial at the shadow's top level" },
  outside: { zh: "外面（宿主的 document）", en: "Outside (the host's document)" },
  outsideText: { zh: "我是外面的文字。", en: "I'm text outside." },
  outsideButton: { zh: "外面的按鈕", en: "Outside button" },
  inside: { zh: "容器元素 → #shadow-root（子應用）", en: "Container → #shadow-root (micro app)" },
  insideText: { zh: "我是 shadow root 裡的文字。", en: "I'm text inside the shadow root." },
  insideButton: { zh: "裡面的按鈕", en: "Inside button" },
  containerFont: { zh: "容器元素的字型", en: "Container font" },
  innerFont: { zh: "shadow 內 <p> 的字型", en: "Font of <p> in the shadow" },
  spacing: { zh: "字距", en: "letter-spacing" },
  outsideBg: { zh: "外面按鈕的背景", en: "Outside button background" },
  insideBg: { zh: "裡面按鈕的背景", en: "Inside button background" },
  idle: {
    zh: "尚未注入。注意外面的按鈕沒有變橘：shadow root 裡的 button 規則出不去。",
    en: "Nothing injected yet. Note that the outside button isn't orange: the button rule in the shadow root can't get out.",
  },
  leaked: {
    zh: "裡面的按鈕沒變黃：外面的選擇器進不去。但文字變成 serif、字距變寬：外面的 * 選得到容器元素，字型從它繼承進來。",
    en: "The inside button didn't turn yellow: outside selectors can't get in. But the text turned serif with wider spacing: the outside * matches the container, and the font is inherited from it.",
  },
  sealed: {
    zh: "選擇器擋住了（裡面的按鈕沒變黃），繼承也被 all: initial 切斷，字型回到原本的設定。",
    en: "Selectors are blocked (the inside button isn't yellow), and all: initial cuts off inheritance, so the font is back to its own setting.",
  },
};

const firstFamily = (el: Element) => getComputedStyle(el).fontFamily.split(",")[0].replace(/"/g, "");

export default function ShadowIsolationDemo() {
  const t = useLocaleText();
  const zoneId = `iso-${useId().replace(/:/g, "")}`;
  const hostRef = useRef<HTMLDivElement>(null);
  const outsideButtonRef = useRef<HTMLButtonElement>(null);
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const [hostile, setHostile] = useState(false);
  const [cut, setCut] = useState(false);
  const [reading, setReading] = useState("");
  const insideText = t(TEXT.insideText);
  const insideButton = t(TEXT.insideButton);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || host.shadowRoot) return;
    const shadow = host.attachShadow({ mode: "open" });
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(SHADOW_CSS);
    shadow.adoptedStyleSheets = [sheet];
    const scope = document.createElement("div");
    scope.className = "scope";
    const p = document.createElement("p");
    p.textContent = insideText;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = insideButton;
    scope.append(p, button);
    shadow.append(scope);
    scopeRef.current = scope;
  }, [insideText, insideButton]);

  const read = useCallback(() => {
    const host = hostRef.current;
    const shadow = host?.shadowRoot;
    const outside = outsideButtonRef.current;
    if (!host || !shadow || !outside) return;
    const p = shadow.querySelector("p");
    const inner = shadow.querySelector("button");
    if (!p || !inner) return;
    const verdict = hostile ? (cut ? t(TEXT.sealed) : t(TEXT.leaked)) : t(TEXT.idle);
    setReading(
      `${t(TEXT.containerFont)} → ${firstFamily(host)}\n` +
        `${t(TEXT.innerFont)} → ${firstFamily(p)} (${t(TEXT.spacing)} ${getComputedStyle(p).letterSpacing})\n` +
        `${t(TEXT.outsideBg)} → ${getComputedStyle(outside).backgroundColor}\n` +
        `${t(TEXT.insideBg)} → ${getComputedStyle(inner).backgroundColor}\n\n${verdict}`,
    );
  }, [hostile, cut, t]);

  useEffect(() => {
    let style: HTMLStyleElement | null = null;
    if (hostile) {
      style = document.createElement("style");
      style.textContent = `#${zoneId} *{font-family:"Times New Roman",Times,serif !important;letter-spacing:.12em}
#${zoneId} button{background:#ffeb3b !important;color:#111 !important;border:2px dashed #c00 !important}`;
      document.head.append(style);
    }
    scopeRef.current?.classList.toggle("cut", cut);
    const frame = requestAnimationFrame(read);
    return () => {
      cancelAnimationFrame(frame);
      style?.remove();
    };
  }, [hostile, cut, zoneId, read]);

  return (
    <DemoFrame
      title={t(TEXT.title)}
      description={
        <>
          {t(TEXT.descPrefix)}
          <code>* {"{ font-family: serif; letter-spacing: .12em }"}</code>
          {t(TEXT.descAnd)}
          <code>button {"{ background: yellow }"}</code>
          {t(TEXT.descSuffix)}
          <code>button</code>
          {t(TEXT.descEnd)}
        </>
      }
    >
      <div className="flex flex-wrap gap-2">
        <DemoButton pressed={hostile} onClick={() => setHostile((v) => !v)}>
          {t(TEXT.inject)}
        </DemoButton>
        <DemoButton pressed={cut} onClick={() => setCut((v) => !v)}>
          {t(TEXT.cut)}
        </DemoButton>
      </div>
      <div id={zoneId} className="mt-3.5 rounded-lg border border-solid border-border bg-background p-4">
        <div className="mb-3 rounded-lg border border-solid border-border p-3">
          <span className={`mb-1.5 block text-xs font-semibold ${hostText}`}>{t(TEXT.outside)}</span>
          <p className="mt-0 mb-2">{t(TEXT.outsideText)}</p>
          <button ref={outsideButtonRef} type="button">
            {t(TEXT.outsideButton)}
          </button>
        </div>
        <span className={`mb-1.5 block text-xs font-semibold ${appText}`}>{t(TEXT.inside)}</span>
        <div ref={hostRef} />
      </div>
      <Readout>{reading}</Readout>
    </DemoFrame>
  );
}
