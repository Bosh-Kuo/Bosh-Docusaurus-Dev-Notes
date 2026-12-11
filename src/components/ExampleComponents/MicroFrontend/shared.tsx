import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { cn } from "cn";
import type React from "react";

/*
 * 這組範例的文字（包含步驟說明與程式碼註解）較長，中英文放在同一份資料裡，依目前語系挑選，
 * 不另外拆進 code.json。
 */
export function useLocaleText() {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const isEnglish = currentLocale === "en";
  return <T,>(text: { zh: T; en: T }): T => (isEnglish ? text.en : text.zh);
}

/*
 * Micro-frontend 系列範例共用的樣式。
 * 藍色代表宿主應用（舊平台），橘色代表子應用（新平台），紅色只用在「不可行／被擋住」。
 */
export const hostText = "text-[#2e6f8e] dark:text-[#7ab6d2]";
export const appText = "text-[#c2410c] dark:text-[#ff8a3d]";
export const hostBorder = "border-[#2e6f8e] dark:border-[#7ab6d2]";
export const appBorder = "border-[#c2410c] dark:border-[#ff8a3d]";
export const hostTint = "bg-[#2e6f8e]/10 dark:bg-[#7ab6d2]/12";
export const appTint = "bg-[#c2410c]/10 dark:bg-[#ff8a3d]/12";
export const badText = "text-[#c92a2a] dark:text-[#ff6b6b]";
export const okText = "text-[#1d7a46] dark:text-[#5fd08f]";

export function DemoFrame({
  title,
  description,
  children,
}: {
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="my-8 rounded-xl border border-solid border-border bg-muted p-5">
      <div className="mb-1 text-[1.05rem] font-semibold text-foreground">{title}</div>
      {description && <div className="mb-4 text-[0.92rem] text-muted-foreground">{description}</div>}
      {children}
    </div>
  );
}

export function DemoButton({
  pressed,
  primary,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { pressed?: boolean; primary?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        "min-h-10 cursor-pointer rounded-md border border-solid px-3.5 text-sm font-medium transition-colors disabled:cursor-default disabled:opacity-45",
        primary || pressed
          ? "border-foreground bg-foreground text-background"
          : "border-border bg-background text-foreground hover:bg-accent",
        className,
      )}
      {...props}
    />
  );
}

export function Readout({ children }: { children: React.ReactNode }) {
  return (
    <pre className="mt-3 mb-0 whitespace-pre-wrap rounded-lg border border-solid border-border bg-background p-3 text-[0.82rem] leading-relaxed text-foreground">
      {children}
    </pre>
  );
}
