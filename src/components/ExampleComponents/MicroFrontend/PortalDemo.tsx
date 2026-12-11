import { cn } from "cn";
import { useState } from "react";
import { DemoButton, DemoFrame, useLocaleText } from "./shared";

/*
 * createPortal 的效果：祖先元素有 transform 時，position: fixed 會被困在祖先裡；
 * 用 portal 把容器直接建在 body 底下，才能真正蓋滿畫面。元件樹的位置則完全不變。
 */

const DOM_WITHOUT = {
  zh: `<body>
└ <div id="root">
  └ <main style="transform: …">
    └ 列表頁的 <div>
      └ 容器 <div>        ← 被困在 main 裡`,
  en: `<body>
└ <div id="root">
  └ <main style="transform: …">
    └ list page <div>
      └ container <div>   ← trapped inside main`,
};

const DOM_WITH = {
  zh: `<body>
├ <div id="root">
│ └ <main style="transform: …">
│   └ 列表頁的 <div>
└ 容器 <div>            ← 直接是 body 的子元素`,
  en: `<body>
├ <div id="root">
│ └ <main style="transform: …">
│   └ list page <div>
└ container <div>       ← a direct child of body`,
};

const REACT_TREE = `<App>
└ <Layout>
  └ <FlowListPage>
    └ <EditorHost>
      └ <div ref={containerRef} />`;

const TEXT = {
  title: { zh: "實驗：有沒有 createPortal 的差別", en: "Experiment: with and without createPortal" },
  without: { zh: "不用 portal", en: "No portal" },
  with: { zh: "用 createPortal", en: "Use createPortal" },
  appBar: { zh: "舊平台 AppBar", en: "Old platform AppBar" },
  page: { zh: "列表頁", en: "List page" },
  transform: { zh: "祖先元素有 transform", en: "Ancestor has a transform" },
  container: { zh: "新功能的容器", en: "Feature container" },
  captionWith: {
    zh: "容器建在 body 底下，fixed 以整個視窗為準，蓋過 AppBar 與 Drawer。",
    en: "The container lives under body, so fixed is relative to the viewport and covers the AppBar and Drawer.",
  },
  captionWithout: {
    zh: "祖先有 transform 時，fixed 會改成相對於那個祖先定位，只蓋住主內容區。",
    en: "When an ancestor has a transform, fixed is positioned relative to that ancestor and only covers the main area.",
  },
  domTree: { zh: "實際的 DOM 樹（會變）", en: "Actual DOM tree (changes)" },
  reactTree: { zh: "React 元件樹（不變）", en: "React component tree (unchanged)" },
};

export default function PortalDemo() {
  const t = useLocaleText();
  const [portal, setPortal] = useState(false);
  return (
    <DemoFrame title={t(TEXT.title)}>
      <div className="flex flex-wrap gap-2">
        <DemoButton pressed={!portal} onClick={() => setPortal(false)}>
          {t(TEXT.without)}
        </DemoButton>
        <DemoButton pressed={portal} onClick={() => setPortal(true)}>
          {t(TEXT.with)}
        </DemoButton>
      </div>
      <div className="relative mt-3 h-56 overflow-hidden rounded-lg border border-solid border-border bg-background text-xs">
        <div className="absolute inset-x-0 top-0 z-[3] flex h-9 items-center bg-[#2e6f8e] px-3 text-white">
          {t(TEXT.appBar)}
        </div>
        <div className="absolute top-9 bottom-0 left-0 z-[2] w-24 bg-muted p-2.5 text-muted-foreground">Drawer</div>
        <div className="absolute top-9 right-0 bottom-0 left-24 p-3 text-muted-foreground">
          {t(TEXT.page)}
          <br />
          <span className="mt-1 inline-block rounded border border-dashed border-muted-foreground px-1.5">
            {t(TEXT.transform)}
          </span>
        </div>
        <div
          className={cn(
            "absolute right-0 bottom-0 grid place-items-center bg-[#c2410c] p-2.5 text-center text-sm text-white transition-all duration-500 motion-reduce:transition-none",
            portal ? "top-0 left-0 z-[9]" : "top-9 left-24 z-[1]",
          )}
        >
          {t(TEXT.container)}
          <br />
          position: fixed; inset: 0
        </div>
      </div>
      <p className="mt-2 mb-3 text-sm text-muted-foreground">{portal ? t(TEXT.captionWith) : t(TEXT.captionWithout)}</p>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <div className="mb-1 text-sm font-semibold">{t(TEXT.domTree)}</div>
          <pre className="m-0 bg-background text-[0.78rem] leading-relaxed text-foreground">
            {portal ? t(DOM_WITH) : t(DOM_WITHOUT)}
          </pre>
        </div>
        <div>
          <div className="mb-1 text-sm font-semibold">{t(TEXT.reactTree)}</div>
          <pre className="m-0 bg-background text-[0.78rem] leading-relaxed text-foreground">{REACT_TREE}</pre>
        </div>
      </div>
    </DemoFrame>
  );
}
