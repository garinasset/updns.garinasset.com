import type { Metadata, Viewport } from "next";
import { Header, Footer } from "@/components/site";
import { copy, getLocale, localeInfo, organizationName } from "@/lib/i18n";
import "../globals.css";

export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  themeColor: "#ffffff"
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = getLocale((await params).locale);
  const t = copy[locale];
  return {
    metadataBase: new URL("https://updns.garinasset.com"),
    title: { default: `${t.brand} | updns - ${organizationName}`, template: `%s | ${t.brand} - ${organizationName}` },
    description: t.intro,
    openGraph: { type: "website", siteName: t.brand, locale: locale === "zh" ? "zh_CN" : "en_US", title: `${t.brand} | updns`, description: t.intro }
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  return <html lang={localeInfo[locale].htmlLang}><head>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/font/lucide.css"/>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.7.2/css/fontawesome.min.css"/>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.7.2/css/brands.min.css"/>
  </head><body><a className="skip-link" href="#main">{locale === "zh" ? "跳至正文" : "Skip to content"}</a><Header locale={locale}/><main id="main">{children}</main><Footer locale={locale}/></body></html>;
}
