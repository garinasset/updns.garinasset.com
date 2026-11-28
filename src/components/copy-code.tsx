"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

export function CopyCode({ value, locale }: { value: string; locale: Locale }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    timer.current = setTimeout(() => setStatus("idle"), 3000);
  }

  const label = status === "copied" ? (locale === "zh" ? "已复制" : "Copied")
    : status === "error" ? (locale === "zh" ? "复制失败，请手动复制" : "Copy failed; select text manually")
    : (locale === "zh" ? "复制" : "Copy");
  return <div className="copy-code"><pre><code>{value}</code></pre>
    <button type="button" className="copy-button" onClick={copy} aria-label={locale === "zh" ? "复制命令" : "Copy commands"}>
      <i className={`icon-${status === "copied" ? "check" : "copy"}`} aria-hidden="true"/><span>{label}</span>
    </button>
    <span className="sr-only" role="status">{status === "idle" ? "" : label}</span>
  </div>;
}
