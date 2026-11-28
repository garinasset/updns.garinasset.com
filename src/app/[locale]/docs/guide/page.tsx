import { readFile } from "node:fs/promises";
import path from "node:path";
import GithubSlugger from "github-slugger";
import ReactMarkdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { copy, getLocale, github } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { GuideNav } from "@/components/guide-nav";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  return pageMetadata(locale, "/docs", copy[locale].guideTitle, copy[locale].guideLead);
}

export default async function Guide({ params }: { params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  const t = copy[locale];
  const file = locale === "zh" ? "GUIDE.md" : "GUIDE.en.md";
  const guide = await readFile(path.join(process.cwd(), "content", "updns", file), "utf8");
  const slugger = new GithubSlugger();
  const headings = [...guide.matchAll(/^## (.+)$/gm)].map(([, title]) => ({ title, id: slugger.slug(title) }));
  function resolveLink(href: string) {
    if (/^mailto:/i.test(href)) {
      const url = new URL(href);
      if (!url.searchParams.has("subject")) url.searchParams.set("subject", "updns");
      return url.href;
    }
    if (href.startsWith("#") || /^[a-z][a-z0-9+.-]*:/i.test(href)) return href;
    if (href === "./GUIDE.md") return "/zh/docs";
    if (href === "./GUIDE.en.md") return "/en/docs";
    return new URL(href, `${github}/blob/main/docs/${file}`).href;
  }
  return <section className="section"><div className="container docs-layout"><GuideNav headings={headings} label={t.guideTitle} title={t.guideTitle}/>
    <div className="docs-content"><p className="eyebrow">UPDNS / GUIDE</p><h1 className="content-title">{t.guideTitle}</h1><p className="lead">{t.guideLead}</p><div className="notice">{t.guideUpdated} <a href={`${github}/blob/main/docs/${file}`}>{t.guideSource}</a></div>
      <article className="markdown"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={{
        a: ({ href, children }) => <a href={href ? resolveLink(href) : undefined}>{children}</a>,
        img: ({ alt }) => <span className="badge-text">{alt}</span>
      }}>{guide}</ReactMarkdown></article></div></div></section>;
}
