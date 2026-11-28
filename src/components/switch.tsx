"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type KeyboardEvent, type RefObject, type SyntheticEvent } from "react";
import { copy, localeInfo, locales, type Locale } from "@/lib/i18n";

function useHeaderMenu(menuRef: RefObject<HTMLDetailsElement | null>) {
  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) {
        menuRef.current?.removeAttribute("open");
      }
    }
    function closeOnResize() {
      menuRef.current?.removeAttribute("open");
    }
    const mobile = window.matchMedia("(max-width: 900px)");
    document.addEventListener("pointerdown", closeOutside);
    mobile.addEventListener("change", closeOnResize);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      mobile.removeEventListener("change", closeOnResize);
    };
  }, [menuRef]);
}

function handleMenuKeyDown(event: KeyboardEvent<HTMLDetailsElement>) {
  if (event.key === "Escape" && event.currentTarget.open) {
    event.currentTarget.open = false;
    event.currentTarget.querySelector("summary")?.focus();
    event.stopPropagation();
  }
}

function handleMenuToggle(event: SyntheticEvent<HTMLDetailsElement>) {
  if (event.currentTarget.open) {
    const current = event.currentTarget;
    current.closest("header")?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(menu => {
      if (menu !== current) menu.open = false;
    });
  }
}

export function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const suffix = pathname.slice(`/${locale}`.length);
  const menuRef = useRef<HTMLDetailsElement>(null);
  useHeaderMenu(menuRef);

  return <details key={pathname} className="language-switch" ref={menuRef} onKeyDown={handleMenuKeyDown} onToggle={handleMenuToggle}
    onPointerEnter={event => {
      if (event.pointerType === "mouse" && window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)").matches) event.currentTarget.open = true;
    }}
    onPointerLeave={event => {
      if (event.pointerType === "mouse" && window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)").matches) event.currentTarget.open = false;
    }}>
    <summary className="language-trigger" aria-label={copy[locale].language}>
      <i className="icon-globe" aria-hidden="true"/>
      <span>{localeInfo[locale].label}</span><span className="language-chevron" aria-hidden="true"/>
    </summary>
    <div className="language-options">
      {locales.map(target => <Link key={target} href={`/${target}${suffix}`} hrefLang={localeInfo[target].htmlLang} lang={localeInfo[target].htmlLang} aria-current={target === locale ? "true" : undefined} onClick={() => menuRef.current?.removeAttribute("open")}>
        {localeInfo[target].label}
      </Link>)}
    </div>
  </details>;
}

function NavigationLinks({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = copy[locale];
  const links = [
    { path: "", label: t.home },
    ...t.nav.map((label, i) => ({ path: t.navPaths[i], label }))
  ];
  return links.map(({ path, label }) => {
    const href = `/${locale}${path}`;
    const current = pathname === href ? "page" : path !== "" && pathname.startsWith(`${href}/`) ? "location" : undefined;
    return <Link key={label} href={href} aria-current={current}>{label}</Link>;
  });
}

export function DesktopNav({ locale }: { locale: Locale }) {
  return <nav className="desktop-nav" aria-label={locale === "zh" ? "主导航" : "Main navigation"}><NavigationLinks locale={locale}/></nav>;
}

export function MobileMenu({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);
  useHeaderMenu(menuRef);
  return <details key={pathname} className="mobile-menu" ref={menuRef} onKeyDown={handleMenuKeyDown} onToggle={handleMenuToggle}><summary aria-label={locale === "zh" ? "导航菜单" : "Navigation menu"}><span></span><span></span></summary><nav aria-label={locale === "zh" ? "移动导航" : "Mobile navigation"} onClick={event => {
    if (event.target instanceof Element && event.target.closest("a")) event.currentTarget.closest("details")?.removeAttribute("open");
  }}><NavigationLinks locale={locale}/></nav></details>;
}
