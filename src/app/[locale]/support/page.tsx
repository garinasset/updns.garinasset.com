import Link from "next/link";
import { QuoteButton } from "@/components/site";
import { copy, getLocale, github, mailto } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  return pageMetadata(locale, "/support", copy[locale].nav[2], copy[locale].supportIntro);
}

export default async function Support({ params }: { params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  const t = copy[locale];
  const supportIcons = ["server", "search", "code-xml"];
  return <section className="section"><div className="container">
    <h1 className="page-title">{t.nav[2]}</h1><p className="page-intro">{t.supportIntro}</p><div className="actions support-actions"><QuoteButton locale={locale}/><Link className="button button-outline" href={`/${locale}/docs`}>{t.guide}</Link></div>
    <div className="capability-grid support-grid">{t.supportCards.map(([title, description], index) => <article className="capability" key={title}><span className="capability-indicator" aria-hidden="true"><i className={`icon-${supportIcons[index]}`}/></span><h2>{title}</h2><p>{description}</p></article>)}</div><div className="inquiry"><div><p className="eyebrow">{t.contact}</p><h2>{t.inquiryTitle}</h2><p>{t.inquiryText}</p><QuoteButton locale={locale}/><p className="inquiry-note">{t.inquiryNote}</p></div><div className="inquiry-email"><span>{t.email}</span><a href={mailto}>contact@garinasset.com</a></div></div><div className="community"><h2>{t.community}</h2><p>{t.communityText}</p><a className="text-link" href={`${github}/issues`}>{t.issues}</a></div></div></section>;
}
