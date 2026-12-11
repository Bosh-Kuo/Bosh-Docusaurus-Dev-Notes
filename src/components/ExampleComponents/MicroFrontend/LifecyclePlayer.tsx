import { cn } from "cn";
import { useEffect, useRef, useState } from "react";
import { appBorder, appTint, DemoButton, hostBorder, useLocaleText } from "./shared";

/*
 * Mount/Unmount 生命週期播放器：逐步顯示宿主與子應用各自做了什麼、實際的 DOM 長怎樣、對應哪段程式碼。
 * 中英文內容放在同一份資料裡，依目前語系挑選。
 */

type Owner = "host" | "mount" | "react" | "browser";
type Who = "host" | "mount" | "react";
type Phase = "open" | "update" | "close";
type Text = { zh: string; en: string };

const NODES: { id: string; depth: number; label: Text; owner: Owner }[] = [
  { id: "body", depth: 0, label: { zh: "<body>", en: "<body>" }, owner: "browser" },
  {
    id: "page",
    depth: 1,
    label: { zh: '<div id="root">  舊平台的畫面', en: '<div id="root">  old platform UI' },
    owner: "host",
  },
  {
    id: "host",
    depth: 1,
    label: { zh: '<div data-slot="flow-editor-host">  容器元素', en: '<div data-slot="flow-editor-host">  container' },
    owner: "host",
  },
  { id: "sr", depth: 2, label: { zh: "#shadow-root (open)", en: "#shadow-root (open)" }, owner: "mount" },
  {
    id: "scope",
    depth: 3,
    label: { zh: '<div data-slot="mfe-theme-scope">', en: '<div data-slot="mfe-theme-scope">' },
    owner: "mount",
  },
  {
    id: "appRoot",
    depth: 4,
    label: { zh: '<div data-slot="mfe-app-root">', en: '<div data-slot="mfe-app-root">' },
    owner: "mount",
  },
  { id: "editor", depth: 5, label: { zh: "流程編輯器的畫面", en: "flow editor UI" }, owner: "react" },
  {
    id: "portal",
    depth: 4,
    label: { zh: '<div data-slot="mfe-portal-root">', en: '<div data-slot="mfe-portal-root">' },
    owner: "mount",
  },
];
const ALL = NODES.map((n) => n.id);

const UI = {
  who: {
    host: { zh: "宿主應用（React 16）", en: "Host app (React 16)" },
    mount: { zh: "子應用的 mount()（純 JS）", en: "Micro app's mount() (plain JS)" },
    react: { zh: "子應用的 React 19", en: "Micro app's React 19" },
  },
  phase: {
    open: { zh: "開啟", en: "Open" },
    update: { zh: "更新", en: "Update" },
    close: { zh: "關閉", en: "Close" },
  },
  varNames: {
    zh: ["containerRef.current", "cancelled", "子應用 chunk", "instanceRef.current"],
    en: ["containerRef.current", "cancelled", "micro app chunk", "instanceRef.current"],
  },
  dom: { zh: "實際的 DOM", en: "The actual DOM" },
  docSheet: {
    zh: "＋ [@property 規則]　只加一次，關閉後保留",
    en: "+ [@property rules]  added once, kept after close",
  },
  legendHost: { zh: "宿主建立", en: "Created by the host" },
  legendMount: { zh: "mount()（純 JS）建立", en: "Created by mount() (plain JS)" },
  legendReact: { zh: "React 19 渲染", en: "Rendered by React 19" },
  prev: { zh: "上一步", en: "Previous" },
  next: { zh: "下一步", en: "Next" },
  play: { zh: "自動播放", en: "Autoplay" },
  pause: { zh: "暫停", en: "Pause" },
  steps: { zh: "步驟", en: "Steps" },
};

const FILES = {
  host: { zh: "宿主 › EditorHost.jsx", en: "Host › EditorHost.jsx" },
  page: { zh: "宿主 › FlowListPage.jsx", en: "Host › FlowListPage.jsx" },
  shadow: { zh: "子應用 › utils/shadowMount.ts", en: "Micro app › utils/shadowMount.ts" },
  entry: { zh: "子應用 › flow-editor/index.tsx", en: "Micro app › flow-editor/index.tsx" },
};

interface Step {
  phase: Phase;
  who: Who;
  file: Text;
  title: Text;
  text: Text;
  code: Text;
  hl: number[];
  show: string[];
  hi: string[];
  notes?: Record<string, Text>;
  docSheet?: boolean;
  vars: { zh: string[]; en: string[] };
}

const SR_NOTE = { sr: { zh: "adoptedStyleSheets = [編輯器 CSS]", en: "adoptedStyleSheets = [editor CSS]" } };
const SCOPE_INITIAL = { zh: "--primary: #FF6900", en: "--primary: #FF6900" };
const SCOPE_UPDATED = { zh: "--primary: #4597A8（已更新）", en: "--primary: #4597A8 (updated)" };
const SCOPE_AFTER = { zh: "--primary: #4597A8", en: "--primary: #4597A8" };
const same = (code: string): Text => ({ zh: code, en: code });
const vars = (zh: string[], en: string[]) => ({ zh, en });
const CONTAINER = { zh: "<div …容器>", en: "<div …container>" };

const STEPS: Step[] = [
  {
    phase: "open",
    who: "host",
    title: { zh: "使用者按下「新增」", en: "The user clicks “New”" },
    text: {
      zh: "宿主把 open 狀態設成 true。這時 DOM 裡還沒有任何和編輯器有關的東西。",
      en: "The host sets its open state to true. Nothing related to the editor exists in the DOM yet.",
    },
    file: FILES.page,
    code: same("const handleCreate = () => setOpen(true);\n\n{open && <EditorHost onClose={() => setOpen(false)} />}"),
    hl: [0, 2],
    show: ["body", "page"],
    hi: ["page"],
    vars: vars(["null", "—", "未載入", "null"], ["null", "—", "not loaded", "null"]),
  },
  {
    phase: "open",
    who: "host",
    title: { zh: "宿主用 portal 在 body 底下建立容器", en: "The host creates the container under body with a portal" },
    text: {
      zh: "容器直接成為 body 的子元素，position: fixed 與 z-index 才不會被祖先元素影響。",
      en: "The container becomes a direct child of body, so ancestors can't interfere with position: fixed and z-index.",
    },
    file: FILES.host,
    code: same(
      "return ReactDOM.createPortal(\n  <div ref={containerRef} style={{ position: 'fixed', inset: 0 }} />,\n  document.body,\n);",
    ),
    hl: [0, 1],
    show: ["body", "page", "host"],
    hi: ["host"],
    vars: vars(["null", "—", "未載入", "null"], ["null", "—", "not loaded", "null"]),
  },
  {
    phase: "open",
    who: "host",
    title: { zh: "commit 完成，ref 指向真實的容器", en: "After commit, the ref points to the real container" },
    text: {
      zh: "containerRef.current 從 null 變成這個 DOM 節點。它是宿主交給子應用的唯一東西。",
      en: "containerRef.current changes from null to this DOM node. It is the only thing the host hands to the micro app.",
    },
    file: FILES.host,
    code: {
      zh: "const containerRef = useRef(null);  // 第一次 render：null\n<div ref={containerRef} />          // commit 後：真實的 <div>",
      en: "const containerRef = useRef(null);  // first render: null\n<div ref={containerRef} />          // after commit: the real <div>",
    },
    hl: [1],
    show: ["body", "page", "host"],
    hi: ["host"],
    vars: vars([CONTAINER.zh, "—", "未載入", "null"], [CONTAINER.en, "—", "not loaded", "null"]),
  },
  {
    phase: "open",
    who: "host",
    title: { zh: "useEffect 開始動態載入子應用", en: "useEffect starts loading the micro app" },
    text: {
      zh: "import() 執行到這行才下載子應用的程式碼，宿主的首頁不會因此變大。",
      en: "import() downloads the micro app only when this line runs, so the host's initial bundle stays the same size.",
    },
    file: FILES.host,
    code: {
      zh: "useEffect(() => {\n  let cancelled = false;\n  import('@new-platform/micro-apps/flow-editor')\n    .then(({ mount }) => { /* 下一步 */ });\n  return () => { cancelled = true; /* … */ };\n}, []);",
      en: "useEffect(() => {\n  let cancelled = false;\n  import('@new-platform/micro-apps/flow-editor')\n    .then(({ mount }) => { /* next step */ });\n  return () => { cancelled = true; /* … */ };\n}, []);",
    },
    hl: [1, 2],
    show: ["body", "page", "host"],
    hi: [],
    vars: vars([CONTAINER.zh, "false", "下載中…", "null"], [CONTAINER.en, "false", "downloading…", "null"]),
  },
  {
    phase: "open",
    who: "host",
    title: { zh: "載入完成，確認沒被取消，呼叫 mount()", en: "Once loaded and not cancelled, call mount()" },
    text: {
      zh: "如果下載期間使用者已經離開，cancelled 會是 true，這裡就不 mount。否則把容器和 props 交給子應用。",
      en: "If the user left during the download, cancelled is true and nothing is mounted. Otherwise the host passes the container and props to the micro app.",
    },
    file: FILES.host,
    code: same(
      ".then(({ mount }) => {\n  if (cancelled || !containerRef.current) return;\n  instanceRef.current = mount(containerRef.current, {\n    primaryColor,\n    onClose: () => onCloseRef.current(),\n  });\n})",
    ),
    hl: [1, 2],
    show: ["body", "page", "host"],
    hi: ["host"],
    vars: vars([CONTAINER.zh, "false", "已載入", "null"], [CONTAINER.en, "false", "loaded", "null"]),
  },
  {
    phase: "open",
    who: "mount",
    title: { zh: "attachShadow：在容器上開 shadow root", en: "attachShadow: open a shadow root on the container" },
    text: {
      zh: "同一個元素只能 attachShadow 一次，所以先看有沒有現成的可以重用。",
      en: "An element can call attachShadow only once, so it reuses an existing shadow root if there is one.",
    },
    file: FILES.shadow,
    code: same(
      "const shadowRoot = host.shadowRoot ?? host.attachShadow({ mode: 'open' });\nshadowRoot.replaceChildren();",
    ),
    hl: [0, 1],
    show: ["body", "page", "host", "sr"],
    hi: ["sr"],
    vars: vars([CONTAINER.zh, "false", "已載入", "null"], [CONTAINER.en, "false", "loaded", "null"]),
  },
  {
    phase: "open",
    who: "mount",
    title: {
      zh: "放樣式：shadow root 一張，document 一張",
      en: "Add styles: one sheet for the shadow root, one for document",
    },
    text: {
      zh: "編輯器的 CSS 只作用在 shadow root 裡；拆出來的 @property 規則附加到 document，只加一次。",
      en: "The editor's CSS applies only inside the shadow root. The extracted @property rules go on document, added only once.",
    },
    file: FILES.shadow,
    code: same(
      "shadowRoot.adoptedStyleSheets = [shadowSheet];\ndocument.adoptedStyleSheets = [...document.adoptedStyleSheets, documentSheet];",
    ),
    hl: [0, 1],
    show: ["body", "page", "host", "sr"],
    hi: ["sr", "doc"],
    notes: SR_NOTE,
    docSheet: true,
    vars: vars([CONTAINER.zh, "false", "已載入", "null"], [CONTAINER.en, "false", "loaded", "null"]),
  },
  {
    phase: "open",
    who: "mount",
    title: { zh: "建立 theme-scope、app-root、portal-root", en: "Create theme-scope, app-root, and portal-root" },
    text: {
      zh: "theme-scope 是主題變數與字型的源頭；app-root 給 React 用；portal-root 讓彈出層留在 shadow root 裡。",
      en: "theme-scope is the source of theme variables and fonts, app-root is for React, and portal-root keeps popups inside the shadow root.",
    },
    file: FILES.shadow,
    code: same(
      "const themeScope = document.createElement('div');\nconst appRoot = document.createElement('div');\nconst portalRoot = document.createElement('div');\nthemeScope.append(appRoot, portalRoot);\nshadowRoot.append(themeScope);",
    ),
    hl: [3, 4],
    show: ["body", "page", "host", "sr", "scope", "appRoot", "portal"],
    hi: ["scope", "appRoot", "portal"],
    notes: SR_NOTE,
    docSheet: true,
    vars: vars([CONTAINER.zh, "false", "已載入", "null"], [CONTAINER.en, "false", "loaded", "null"]),
  },
  {
    phase: "open",
    who: "react",
    title: { zh: "createRoot + render：React 19 接手", en: "createRoot + render: React 19 takes over" },
    text: {
      zh: "在 app-root 上建立獨立的 React 19 root。從這一刻起，app-root 裡面完全由子應用的 React 管理。",
      en: "A separate React 19 root is created on app-root. From now on, everything inside app-root belongs to the micro app's React.",
    },
    file: FILES.entry,
    code: same(
      "const root = createRoot(appRoot);\nroot.render(\n  <PortalContainerContext.Provider value={portalRoot}>\n    <FlowEditor onClose={props.onClose} />\n  </PortalContainerContext.Provider>,\n);",
    ),
    hl: [0, 1],
    show: ALL,
    hi: ["editor", "appRoot"],
    notes: { ...SR_NOTE, scope: SCOPE_INITIAL },
    docSheet: true,
    vars: vars([CONTAINER.zh, "false", "已載入", "null"], [CONTAINER.en, "false", "loaded", "null"]),
  },
  {
    phase: "open",
    who: "mount",
    title: { zh: "mount() 回傳控制器，存進 instanceRef", en: "mount() returns a handle, stored in instanceRef" },
    text: {
      zh: "回傳的物件只有兩個普通函式。宿主之後只靠它們控制子應用，不需要知道裡面是 React 19。",
      en: "The returned object holds just two plain functions. The host controls the micro app through them without knowing it runs React 19.",
    },
    file: FILES.entry,
    code: same(
      "return {\n  update(next) { props = { ...props, ...next }; render(); },\n  unmount() { shadow.unmount(); },\n};",
    ),
    hl: [0, 1, 2],
    show: ALL,
    hi: [],
    notes: { ...SR_NOTE, scope: SCOPE_INITIAL },
    docSheet: true,
    vars: vars(
      [CONTAINER.zh, "false", "已載入", "{ update, unmount }"],
      [CONTAINER.en, "false", "loaded", "{ update, unmount }"],
    ),
  },
  {
    phase: "update",
    who: "host",
    title: { zh: "主題色改變：update()，不重新 mount", en: "Theme color changes: update(), no remount" },
    text: {
      zh: "宿主呼叫 update()，子應用改 theme-scope 上的 CSS 變數並重新 render，畫布上的節點都保留。",
      en: "The host calls update(). The micro app changes the CSS variable on theme-scope and re-renders, keeping every node on the canvas.",
    },
    file: FILES.host,
    code: same("useEffect(() => {\n  instanceRef.current?.update({ primaryColor });\n}, [primaryColor]);"),
    hl: [1],
    show: ALL,
    hi: ["scope"],
    notes: { ...SR_NOTE, scope: SCOPE_UPDATED },
    docSheet: true,
    vars: vars(
      [CONTAINER.zh, "false", "已載入", "{ update, unmount }"],
      [CONTAINER.en, "false", "loaded", "{ update, unmount }"],
    ),
  },
  {
    phase: "close",
    who: "react",
    title: { zh: "使用者在編輯器裡按關閉", en: "The user closes the editor" },
    text: {
      zh: "子應用呼叫 props.onClose()，也就是宿主給的轉接函式，從 React 19 回呼到 React 16。",
      en: "The micro app calls props.onClose(), the relay function from the host, calling back from React 19 into React 16.",
    },
    file: FILES.host,
    code: {
      zh: "onClose: () => onCloseRef.current(),\n// onCloseRef.current 就是：\n() => setOpen(false)",
      en: "onClose: () => onCloseRef.current(),\n// onCloseRef.current is:\n() => setOpen(false)",
    },
    hl: [0, 2],
    show: ALL,
    hi: ["editor"],
    notes: { ...SR_NOTE, scope: SCOPE_AFTER },
    docSheet: true,
    vars: vars(
      [CONTAINER.zh, "false", "已載入", "{ update, unmount }"],
      [CONTAINER.en, "false", "loaded", "{ update, unmount }"],
    ),
  },
  {
    phase: "close",
    who: "host",
    title: {
      zh: "宿主卸載 EditorHost，cleanup 呼叫 unmount()",
      en: "The host unmounts EditorHost; cleanup calls unmount()",
    },
    text: {
      zh: "子應用的 unmount() 讓 React 19 跑完所有 cleanup，再清空 shadow root 的子節點與樣式表。",
      en: "The micro app's unmount() lets React 19 run every cleanup, then clears the shadow root's children and stylesheets.",
    },
    file: FILES.host,
    code: {
      zh: "return () => {\n  cancelled = true;\n  instanceRef.current?.unmount();\n};\n// 子應用的 unmount()：\nroot.unmount();\nshadowRoot.replaceChildren();\nshadowRoot.adoptedStyleSheets = [];",
      en: "return () => {\n  cancelled = true;\n  instanceRef.current?.unmount();\n};\n// the micro app's unmount():\nroot.unmount();\nshadowRoot.replaceChildren();\nshadowRoot.adoptedStyleSheets = [];",
    },
    hl: [2, 5, 6, 7],
    show: ["body", "page", "host", "sr"],
    hi: ["sr"],
    notes: { sr: { zh: "空的（沒有子節點，沒有樣式表）", en: "empty (no children, no stylesheets)" } },
    docSheet: true,
    vars: vars([CONTAINER.zh, "true", "已載入", "null"], [CONTAINER.en, "true", "loaded", "null"]),
  },
  {
    phase: "close",
    who: "host",
    title: { zh: "宿主把容器從 body 移除", en: "The host removes the container from body" },
    text: {
      zh: "EditorHost 不再 render，容器被移除，shadow root 跟著回收。document 層的 @property 刻意保留，下次開啟直接重用。",
      en: "EditorHost no longer renders, so the container and its shadow root go away. The @property rules on document stay on purpose and are reused next time.",
    },
    file: FILES.page,
    code: {
      zh: "{open && <EditorHost … />}\n// open === false → EditorHost 不再 render → 容器被移除",
      en: "{open && <EditorHost … />}\n// open === false → EditorHost stops rendering → container removed",
    },
    hl: [1],
    show: ["body", "page"],
    hi: [],
    docSheet: true,
    vars: vars(["null", "true", "已載入（下次用快取）", "null"], ["null", "true", "loaded (cached next time)", "null"]),
  },
];

const ownerClass: Record<Owner, string> = {
  host: cn("border-l-4", hostBorder),
  mount: cn("border-l-[5px] border-double", appBorder),
  react: cn("border-l-4", appBorder, appTint),
  browser: "border-l-4 border-muted-foreground",
};

const whoClass: Record<Who, string> = {
  host: "bg-[#2e6f8e] text-white dark:bg-[#7ab6d2] dark:text-[#0b1a22]",
  mount: cn("border-2 border-solid", appBorder, "text-[#c2410c] dark:text-[#ff8a3d]"),
  react: "bg-[#c2410c] text-white dark:bg-[#ff8a3d] dark:text-[#1f1206]",
};

export default function LifecyclePlayer() {
  const t = useLocaleText();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const prevRef = useRef<Step>(STEPS[0]);
  const step = STEPS[index];
  const prev = prevRef.current;
  const varValues = t(step.vars);
  const prevValues = t(prev.vars);

  useEffect(() => {
    prevRef.current = step;
  }, [step]);

  useEffect(() => {
    if (!playing) return;
    if (index >= STEPS.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setIndex((i) => i + 1), 3600);
    return () => clearTimeout(timer);
  }, [playing, index]);

  const go = (i: number) => {
    setPlaying(false);
    setIndex(Math.max(0, Math.min(STEPS.length - 1, i)));
  };

  return (
    <div className="my-8 overflow-hidden rounded-xl border border-solid border-border bg-muted">
      <div className="grid grid-cols-1 xl:grid-cols-[5fr_6fr]">
        <div className="flex flex-col gap-3 border-0 border-b border-solid border-border p-5 xl:border-b-0 xl:border-r">
          <span className={cn("self-start rounded-md px-2.5 py-1 text-xs font-semibold", whoClass[step.who])}>
            {t(UI.who[step.who])}
          </span>
          <div className="text-xl font-bold leading-snug text-foreground" aria-live="polite">
            {t(step.title)}
          </div>
          <p className="m-0 text-[0.95rem] text-foreground">{t(step.text)}</p>
          <dl className="mt-auto mb-0 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 rounded-lg border border-solid border-border bg-background p-3 font-mono text-[0.78rem]">
            {t(UI.varNames).map((name, i) => (
              <div key={name} className="contents">
                <dt className="text-muted-foreground">{name}</dt>
                <dd
                  className={cn(
                    "m-0 [overflow-wrap:anywhere]",
                    varValues[i] !== prevValues[i] && "font-bold underline decoration-brand underline-offset-4",
                  )}
                >
                  {varValues[i]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="bg-background p-5">
          <div className="mb-2.5 text-sm font-semibold text-muted-foreground">{t(UI.dom)}</div>
          <div className="flex flex-col gap-1.5">
            {NODES.filter((n) => step.show.includes(n.id)).map((n) => (
              <div
                key={n.id}
                style={{ marginLeft: n.depth * 18 }}
                className={cn(
                  "rounded-r-md border-0 border-solid bg-muted px-2.5 py-1.5 text-[0.8rem] leading-snug",
                  ownerClass[n.owner],
                  step.hi.includes(n.id) && "outline-2 -outline-offset-1 outline-foreground outline-solid",
                  !prev.show.includes(n.id) &&
                    "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-left-2",
                )}
              >
                <code className="break-all border-0 bg-transparent p-0 text-[0.78rem]">{t(n.label)}</code>
                {step.notes?.[n.id] && (
                  <span className="block text-[0.76rem] text-muted-foreground">{t(step.notes[n.id])}</span>
                )}
              </div>
            ))}
            {step.docSheet && (
              <div
                className={cn(
                  "mt-2 rounded-r-md border-0 border-solid bg-muted px-2.5 py-1.5 text-[0.8rem]",
                  ownerClass.mount,
                  step.hi.includes("doc") && "outline-2 -outline-offset-1 outline-foreground outline-solid",
                )}
              >
                <code className="border-0 bg-transparent p-0 text-[0.78rem]">document.adoptedStyleSheets</code>
                <span className="block text-[0.76rem] text-muted-foreground">{t(UI.docSheet)}</span>
              </div>
            )}
          </div>
          <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span>
              <i
                className={cn("mr-1.5 inline-block size-3 rounded-sm align-[-1px]", "bg-[#2e6f8e] dark:bg-[#7ab6d2]")}
              />
              {t(UI.legendHost)}
            </span>
            <span>
              <i
                className={cn("mr-1.5 inline-block size-3 rounded-sm border-2 border-solid align-[-1px]", appBorder)}
              />
              {t(UI.legendMount)}
            </span>
            <span>
              <i
                className={cn("mr-1.5 inline-block size-3 rounded-sm align-[-1px]", "bg-[#c2410c] dark:bg-[#ff8a3d]")}
              />
              {t(UI.legendReact)}
            </span>
          </div>
        </div>
      </div>
      <div className="border-0 border-t border-solid border-border bg-[#0f1a20]">
        <div className="px-4 pt-3 font-mono text-xs text-[#8fa3ab]">{t(step.file)}</div>
        <pre className="m-0 overflow-x-auto rounded-none bg-transparent px-0 pt-2 pb-3.5 text-[0.8rem] leading-relaxed text-[#dbe6ea]">
          {t(step.code)
            .split("\n")
            .map((line, i) => (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: 程式碼行的順序固定
                key={i}
                className={cn(
                  "block whitespace-pre px-4",
                  step.hl.includes(i) && "bg-[#7ab6d2]/20 shadow-[inset_3px_0_0_#7ab6d2]",
                )}
              >
                {line || " "}
              </span>
            ))}
        </pre>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 border-0 border-t border-solid border-border px-4 py-3">
        <div className="flex flex-wrap gap-2">
          <DemoButton onClick={() => go(index - 1)} disabled={index === 0}>
            {t(UI.prev)}
          </DemoButton>
          <DemoButton primary onClick={() => go(index + 1)} disabled={index === STEPS.length - 1}>
            {t(UI.next)}
          </DemoButton>
          <DemoButton
            onClick={() => {
              if (playing) {
                setPlaying(false);
                return;
              }
              if (index === STEPS.length - 1) setIndex(0);
              setPlaying(true);
            }}
          >
            {playing ? t(UI.pause) : t(UI.play)}
          </DemoButton>
        </div>
        <fieldset className="m-0 flex flex-1 flex-wrap gap-1 border-0 p-0" aria-label={t(UI.steps)}>
          {STEPS.map((s, i) => (
            <button
              key={s.title.zh}
              type="button"
              aria-label={`${i + 1}. ${t(s.title)}`}
              aria-current={i === index}
              onClick={() => go(i)}
              className={cn(
                "size-8 cursor-pointer rounded-md border border-solid text-xs font-semibold",
                i === index
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-muted-foreground",
                s.phase === "update" && i !== index && "border-dashed",
                s.phase === "close" && i !== index && "bg-muted",
              )}
            >
              {i + 1}
            </button>
          ))}
        </fieldset>
        <span className="text-xs text-muted-foreground">
          {index + 1} / {STEPS.length} · {t(UI.phase[step.phase])}
        </span>
      </div>
    </div>
  );
}
