"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Heading = { title: string; id: string; level: number; children: Heading[] };

export function GuideNav({
  headings,
  label,
  title
}: {
  headings: Heading[];
  label: string;
  title: string;
}) {
  const [active, setActive] = useState<string>();
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set());
  const asideRef = useRef<HTMLElement>(null);
  const flatHeadings = useMemo(() => headings.flatMap(heading => [heading, ...flatten(heading.children)]), [headings]);

  function flatten(items: Heading[]): Heading[] {
    return items.flatMap(heading => [heading, ...flatten(heading.children)]);
  }

  function toggleCollapsed(id: string) {
    setCollapsed(previous => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  useEffect(() => {
    function update() {
      const threshold = (document.querySelector("header")?.getBoundingClientRect().height ?? 0) + 32;
      let current: string | undefined;
      for (const heading of flatHeadings) {
        const element = document.getElementById(heading.id);
        if (element && element.getBoundingClientRect().top <= threshold) current = heading.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = flatHeadings.at(-1)?.id;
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
  }, [flatHeadings]);

  useEffect(() => {
    const aside = asideRef.current;
    if (!active || !aside || getComputedStyle(aside).position !== "sticky") return;
    const link = Array.from(aside.querySelectorAll("a")).find(item => item.getAttribute("href") === `#${active}`);
    if (!link || link.offsetParent === null) return;
    const container = aside.getBoundingClientRect();
    const target = link.getBoundingClientRect();
    if (target.top < container.top) aside.scrollTop -= container.top - target.top;
    else if (target.bottom > container.bottom) aside.scrollTop += target.bottom - container.bottom;
  }, [active]);

  function renderHeadingItems(items: Heading[]) {
    return items.map(heading => {
      const hasChildren = heading.children.length > 0;
      const canCollapse = heading.level > 1 && hasChildren;
      const isExpanded = !collapsed.has(heading.id);
      return <li key={heading.id}>
        <div className="guide-nav-item">
          <a
            data-level={heading.level}
            href={`#${heading.id}`}
            aria-current={active === heading.id ? "location" : undefined}
            aria-expanded={canCollapse ? isExpanded : undefined}
            aria-controls={canCollapse ? `${heading.id}-children` : undefined}
            onClick={canCollapse ? () => toggleCollapsed(heading.id) : undefined}
          >
            {canCollapse && <span className="guide-nav-toggle-icon" aria-hidden="true" />}
            {heading.title}
          </a>
        </div>
        {hasChildren && <ul id={`${heading.id}-children`} hidden={canCollapse && !isExpanded}>{renderHeadingItems(heading.children)}</ul>}
      </li>;
    });
  }

  return <aside ref={asideRef} className="docs-aside guide-aside" aria-label={label}>
    <strong>{title}</strong>
    <ul>{renderHeadingItems(headings)}</ul>
  </aside>;
}
