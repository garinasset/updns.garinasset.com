"use client";

import { useEffect, useRef, useState } from "react";

type Heading = { title: string; id: string };

export function GuideNav({ headings, label, title }: { headings: Heading[]; label: string; title: string }) {
  const [active, setActive] = useState<string>();
  const asideRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function update() {
      const threshold = (document.querySelector("header")?.getBoundingClientRect().height ?? 0) + 32;
      let current: string | undefined;
      for (const heading of headings) {
        const element = document.getElementById(heading.id);
        if (element && element.getBoundingClientRect().top <= threshold) current = heading.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = headings.at(-1)?.id;
      }
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [headings]);

  useEffect(() => {
    const aside = asideRef.current;
    if (!active || !aside || getComputedStyle(aside).position !== "sticky") return;
    const link = Array.from(aside.querySelectorAll("a")).find(item => item.getAttribute("href") === `#${active}`);
    if (!link) return;
    const container = aside.getBoundingClientRect();
    const target = link.getBoundingClientRect();
    if (target.top < container.top) aside.scrollTop -= container.top - target.top;
    else if (target.bottom > container.bottom) aside.scrollTop += target.bottom - container.bottom;
  }, [active]);

  return <aside ref={asideRef} className="docs-aside guide-aside" aria-label={label}>
    <strong>{title}</strong>
    {headings.map(heading => <a key={heading.id} href={`#${heading.id}`} aria-current={active === heading.id ? "location" : undefined}>{heading.title}</a>)}
  </aside>;
}
