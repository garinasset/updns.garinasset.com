import type { Metadata } from "next";
import { localeInfo, locales, type Locale } from "./i18n";

export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = `https://updns.garinasset.com/${locale}${path}`;
  const languages = Object.fromEntries(locales.map(item => [localeInfo[item].htmlLang, `https://updns.garinasset.com/${item}${path}`]));
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: { type: "website", url, title, description }
  };
}
