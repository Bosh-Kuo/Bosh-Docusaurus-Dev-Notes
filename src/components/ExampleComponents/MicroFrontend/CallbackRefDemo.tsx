import { cn } from "cn";
import { useState } from "react";
import { badText, DemoButton, DemoFrame, okText, useLocaleText } from "./shared";

/*
 * 把 callback 交給「只 mount 一次」的子應用時，三種寫法的差異：
 * 直接傳（stale closure）、放進依賴（反覆重新 mount）、用 ref 轉接（latest ref pattern）。
 */

type Key = "direct" | "deps" | "ref";
type Text = { zh: string; en: string };

const STRATEGIES: { key: Key; title: Text; code: string; idle: Text }[] = [
  {
    key: "direct",
    title: { zh: "A. 直接傳 onClose", en: "A. Pass onClose directly" },
    code: "mount(el, { onClose });\n}, []);",
    idle: {
      zh: "mount 時抓住當下的 onClose，之後永遠是它（stale closure）。",
      en: "mount captures the onClose of that moment and keeps it forever (a stale closure).",
    },
  },
  {
    key: "deps",
    title: { zh: "B. 把 onClose 放進依賴", en: "B. Add onClose to the deps" },
    code: "mount(el, { onClose });\n}, [onClose]);",
    idle: {
      zh: "inline 箭頭函式每次 render 都是新的，於是每次都 unmount 再 mount。",
      en: "An inline arrow function is new on every render, so it unmounts and mounts again every time.",
    },
  },
  {
    key: "ref",
    title: { zh: "C. 用 ref 轉接", en: "C. Relay through a ref" },
    code: "onCloseRef.current = onClose;\nmount(el, {\n  onClose: () => onCloseRef.current(),\n});\n}, []);",
    idle: {
      zh: "傳出去的轉接函式永遠不變，被呼叫時才讀 ref 的當下值。",
      en: "The relay function never changes; it reads the ref's current value only when called.",
    },
  },
];

const TEXT = {
  title: {
    zh: "實驗：把 callback 交給只 mount 一次的子應用",
    en: "Experiment: passing a callback to a micro app that mounts once",
  },
  description: {
    zh: "按「父層重新 render」模擬宿主更新，按「加一個節點」模擬使用者在編輯器裡工作，再按「子應用呼叫 onClose」看各自執行到哪個版本。",
    en: "Click “Parent re-renders” to simulate a host update and “Add a node” to simulate work in the editor, then click “Micro app calls onClose” to see which version each approach runs.",
  },
  rerender: { zh: "父層重新 render", en: "Parent re-renders" },
  addNode: { zh: "加一個節點", en: "Add a node" },
  callClose: { zh: "子應用呼叫 onClose", en: "Micro app calls onClose" },
  reset: { zh: "重來", en: "Reset" },
  mounts: { zh: "mount 次數", en: "Mount count" },
  nodes: { zh: "畫布上的節點", en: "Nodes on canvas" },
  ran: { zh: "執行到的 onClose", en: "onClose that ran" },
};

export default function CallbackRefDemo() {
  const t = useLocaleText();
  const [version, setVersion] = useState(1);
  const [nodes, setNodes] = useState(0);
  const [depsNodes, setDepsNodes] = useState(0);
  const [depsMounts, setDepsMounts] = useState(1);
  const [called, setCalled] = useState(false);

  const result: Record<Key, { mounts: number; nodes: number; version: number }> = {
    direct: { mounts: 1, nodes, version: 1 },
    deps: { mounts: depsMounts, nodes: depsNodes, version },
    ref: { mounts: 1, nodes, version },
  };

  const renderLabel = (v: number) => t({ zh: `第 ${v} 次 render 的`, en: `from render #${v}` });

  const verdict = (key: Key) => {
    if (key === "deps" && depsMounts > 1)
      return (
        <span className={badText}>
          {t({
            zh: `重新 mount 了 ${depsMounts - 1} 次：畫布上的節點跟著消失。`,
            en: `Remounted ${depsMounts - 1} time(s): the nodes on the canvas are gone.`,
          })}
        </span>
      );
    const strategy = STRATEGIES.find((s) => s.key === key);
    if (!called) return strategy ? t(strategy.idle) : null;
    if (key === "direct")
      return version > 1 ? (
        <span className={badText}>
          {t({
            zh: `父層已經 render 了 ${version} 次，卻還在用第 1 次的 onClose。`,
            en: `The parent has rendered ${version} times, yet the onClose from render #1 is still in use.`,
          })}
        </span>
      ) : (
        t({
          zh: "父層還沒重新 render，看不出問題。先按「父層重新 render」再試。",
          en: "The parent hasn't re-rendered, so there's no problem yet. Click “Parent re-renders” first.",
        })
      );
    return (
      <span className={okText}>
        {t({ zh: `呼叫到第 ${version} 次 render 的 onClose。`, en: `Called the onClose from render #${version}.` })}
      </span>
    );
  };

  return (
    <DemoFrame title={t(TEXT.title)} description={t(TEXT.description)}>
      <div className="flex flex-wrap items-center gap-2">
        <DemoButton
          onClick={() => {
            setVersion((v) => v + 1);
            setDepsMounts((m) => m + 1);
            setDepsNodes(0);
            setCalled(false);
          }}
        >
          {t(TEXT.rerender)}
        </DemoButton>
        <DemoButton
          onClick={() => {
            setNodes((n) => n + 1);
            setDepsNodes((n) => n + 1);
          }}
        >
          {t(TEXT.addNode)}
        </DemoButton>
        <DemoButton primary onClick={() => setCalled(true)}>
          {t(TEXT.callClose)}
        </DemoButton>
        <DemoButton
          onClick={() => {
            setVersion(1);
            setNodes(0);
            setDepsNodes(0);
            setDepsMounts(1);
            setCalled(false);
          }}
        >
          {t(TEXT.reset)}
        </DemoButton>
        <span className="text-sm text-muted-foreground">
          {t({ zh: `父層目前是第 ${version} 次 render`, en: `The parent is on render #${version}` })}
        </span>
      </div>
      <div className="mt-3.5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
        {STRATEGIES.map((s) => (
          <div key={s.key} className="rounded-lg border border-solid border-border bg-background p-3.5">
            <div className="mb-1.5 text-[0.95rem] font-semibold">{t(s.title)}</div>
            <pre className="my-2 bg-[#0f1a20] p-2.5 text-[0.74rem] leading-relaxed text-[#dbe6ea]">{s.code}</pre>
            <dl className="m-0 grid grid-cols-[auto_auto] justify-between gap-x-2.5 gap-y-0.5 text-sm">
              <dt>{t(TEXT.mounts)}</dt>
              <dd className="m-0 font-semibold tabular-nums">{result[s.key].mounts}</dd>
              <dt>{t(TEXT.nodes)}</dt>
              <dd className="m-0 font-semibold tabular-nums">{result[s.key].nodes}</dd>
              <dt>{t(TEXT.ran)}</dt>
              <dd className={cn("m-0 font-semibold", called && (s.key === "direct" && version > 1 ? badText : okText))}>
                {called ? renderLabel(result[s.key].version) : "—"}
              </dd>
            </dl>
            <p className="mt-2 mb-0 text-sm">{verdict(s.key)}</p>
          </div>
        ))}
      </div>
    </DemoFrame>
  );
}
