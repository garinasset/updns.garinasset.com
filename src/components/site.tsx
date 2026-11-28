import Link from "next/link";
import { copy, github, mailto, type Locale } from "@/lib/i18n";
import { DesktopNav, LanguageSwitch, MobileMenu } from "./switch";

export function Mark() {
  return <svg className="mark" viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect width="40" height="40" rx="12" fill="currentColor"/><g transform="translate(7 7) scale(1.0833)" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></g></svg>;
}

export function Header({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <header className="header"><div className="container header-inner">
    <MobileMenu locale={locale}/>
    <Link className="brand" href={`/${locale}`} aria-label={`${t.brand} - ${t.org}`}><Mark /><span>{t.brand}<small>updns</small></span></Link>
    <DesktopNav locale={locale}/>
    <div className="header-actions"><LanguageSwitch locale={locale}/><Link className="button button-dark header-cta" href={`/${locale}/support`}>{t.contact}</Link></div>
  </div></header>;
}

export function Footer({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const navIcons = ["book-open", "newspaper", "life-buoy"];
  return <footer className="footer"><div className="container">
    <div className="footer-top"><div><Link className="brand footer-brand" href={`/${locale}`}><Mark/><span>{t.brand}<small>updns</small></span></Link><p>{t.footerText}</p></div>
      <div className="footer-column"><strong>{t.sitemap}</strong><Link href={`/${locale}`}><i className="icon-house" aria-hidden="true"/><span>{t.home}</span></Link>{t.nav.map((label, i) => <Link key={label} href={`/${locale}${t.navPaths[i]}`}><i className={`icon-${navIcons[i]}`} aria-hidden="true"/><span>{label}</span></Link>)}</div>
      <div className="footer-column"><strong>{t.resources}</strong><a href={github}><i className="fa-brands fa-github" aria-hidden="true"/><span>{t.source}</span></a><a href="https://downloads.garinasset.com/updns/openwrt/"><i className="icon-download" aria-hidden="true"/><span>{t.downloads}</span></a><a href={`${github}/blob/main/LICENSE`}><i className="icon-scale" aria-hidden="true"/><span>{t.license}</span></a></div>
      <div className="footer-column"><strong>{t.email}</strong><a href={mailto}><i className="icon-mail" aria-hidden="true"/><span>contact@garinasset.com</span></a></div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} {t.rights}</span><span>updns · MPL-2.0</span></div>
  </div></footer>;
}

export function SupportBanner({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <section className="support-banner"><div className="container support-banner-inner"><div><p className="eyebrow light">{t.supportLabel}</p><h2>{t.supportTitle}</h2><p>{t.supportText}</p></div><Link href={`/${locale}/support`} className="button button-white">{t.quote}</Link></div></section>;
}

export function QuoteButton({ locale }: { locale: Locale }) {
  return <a className="button button-dark" href={mailto}>{copy[locale].mail}</a>;
}
