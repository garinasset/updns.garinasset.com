import Link from "next/link";
import { InstallGuide } from "@/components/install-guide";
import { SupportBanner } from "@/components/site";
import { copy, getLocale, organizationName } from "@/lib/i18n";
import { posts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  const title = `${copy[locale].brand} | updns`;
  return { ...pageMetadata(locale, "", title, copy[locale].intro), title: { absolute: `${title} - ${organizationName}` } };
}

const featureIcons = ["route", "shield-check", "refresh-cw", "network", "search", "shield-ban"];
const flowIcons = ["laptop", "route", "database", "server"];
const docsIcons = ["terminal", "settings", "wrench"];

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  const t = copy[locale];
  return <>
    <section className="hero"><div className="container hero-layout">
      <div className="hero-copy">
        <p className="hero-kicker">{t.eyebrow}</p>
        <h1>{t.titleA}<br/><em>{t.titleB}</em></h1>
        <p className="hero-description">{t.intro}</p>
        <div className="actions hero-actions">
          <a className="button button-dark" href="#install">{t.start}</a>
          <a className="button button-outline" href="#capabilities">{t.explore}</a>
        </div>
        <div className="hero-meta">{[t.open, "Luci", "nftables sets"].map(label => <span key={label}><i className="icon-check" aria-hidden="true"/> {label}</span>)}</div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-orbit hero-orbit-outer"/><div className="hero-orbit hero-orbit-inner"/>
        <div className="hero-core"><i className="icon-route" aria-hidden="true"/><strong>updns</strong></div>
        <div className="hero-satellite satellite-client"><i className="icon-laptop" aria-hidden="true"/></div>
        <div className="hero-satellite satellite-upstream"><i className="icon-globe" aria-hidden="true"/></div>
        <div className="hero-satellite satellite-secure"><i className="icon-shield-check" aria-hidden="true"/></div>
      </div>
    </div></section>

    <section id="capabilities" className="section features-section"><div className="container">
      <div className="section-heading centered-heading"><div><p className="eyebrow">{t.featuresLabel}</p><h2>{t.featuresTitle}</h2><p>{t.productIntro}</p></div></div>
      <div className="feature-grid">{t.capabilitiesList.map(([title, description], index) => {
        const [before, after] = description.split("updns <domain>");
        return <article className="feature" key={title}><div className="feature-icon"><i className={`icon-${featureIcons[index]}`} aria-hidden="true"/></div><h3>{title}</h3><p>{before}{after !== undefined && <><code>{"updns <domain>"}</code>{after}</>}</p></article>;
      })}</div>
    </div></section>

    <section className="section process-section"><div className="container process-layout">
      <div className="process-copy"><p className="eyebrow">{t.flowLabel}</p><h2>{t.flowTitle}</h2><p className="section-description">{t.flowText}</p><Link className="text-link" href={`/${locale}/docs`}>{t.guide}</Link></div>
      <div className="process-list">
        {t.flowSteps.map((step, index) => <div className="process-step" key={step}><span className="process-step-icon"><i className={`icon-${flowIcons[index]}`} aria-hidden="true"/></span><strong>{step}</strong>{index < t.flowSteps.length - 1 && <span className="process-step-line" aria-hidden="true"/>}</div>)}
        <p>{t.flowNote}</p>
      </div>
    </div></section>

    <section className="section home-install"><div className="container install-layout">
      <div className="install-introduction"><p className="eyebrow">{t.docsLabel}</p><h2>{t.docsTitle}</h2><p className="section-description">{t.docsText}</p>
        <div className="docs-promo-list">{t.docsFeature.map((item, index) => <Link key={item} href={`/${locale}/docs#${t.docsFeatureAnchors[index]}`}><i className={`icon-${docsIcons[index]}`} aria-hidden="true"/><strong>{item}</strong></Link>)}</div>
      </div>
      <InstallGuide locale={locale}/>
    </div></section>

    <section className="section blog-preview"><div className="container">
      <div className="section-heading"><div><p className="eyebrow">{t.blogLabel}</p><h2>{t.blogTitle}</h2></div></div>
      <div className="post-grid">{posts.slice(0,3).map(post => {const a = post.content[locale]; return <Link className="post-card" href={`/${locale}/blog/${post.slug}`} key={post.slug}><div className="post-meta"><span>{a.category}</span><span>{a.reading}</span></div><h3>{a.title}</h3><p>{a.description}</p><span className="post-action">{t.readArticle}</span></Link>;})}</div>
      <Link className="text-link section-link" href={`/${locale}/blog`}>{t.allPosts}</Link>
    </div></section>
    <SupportBanner locale={locale}/>
  </>;
}
