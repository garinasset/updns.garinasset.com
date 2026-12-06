import { readFile } from "node:fs/promises";
import path from "node:path";
import GithubSlugger from "github-slugger";
import ReactMarkdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { copy, getLocale, github } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { GuideNav } from "@/components/guide-nav";

type Heading = { title: string; id: string; level: number; children: Heading[] };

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
  const headings: Heading[] = [];
  const parents: Heading[] = [];
  for (const [, hashes, title] of guide.matchAll(/^(#{1,6})\s+(.+?)\s*#*\s*$/gm)) {
    const heading: Heading = { title, id: slugger.slug(title), level: hashes.length, children: [] };
    while ((parents.at(-1)?.level ?? 0) >= heading.level) parents.pop();
    const parent = parents.at(-1);
    (parent ? parent.children : headings).push(heading);
    parents.push(heading);
  }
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
  function renderContents(items: Heading[]) {
    return <ol>{items.map(heading => <li key={heading.id}>
      <a href={`#${heading.id}`}>{heading.title}</a>
      {heading.children.length > 0 && renderContents(heading.children)}
    </li>)}</ol>;
  }
  return <section className="section"><div className="container docs-layout"><GuideNav headings={headings} label={t.guideTitle} title={t.guideTitle}/>
    <div className="docs-content"><h1 className="content-title">{t.guideTitle}</h1><p className="lead">{t.guideLead}</p><div className="notice">{t.guideUpdated} <a href={`${github}/blob/main/docs/${file}`}>{t.guideSource}</a></div>
      <nav className="guide-toc" aria-label={t.guideContentsTitle}>
        <h2>{t.guideContentsTitle}</h2>
        {renderContents(headings)}
      </nav>
      <article className="markdown"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={{
        a: ({ href, children }) => <a href={href ? resolveLink(href) : undefined}>{children}</a>,
        img: ({ alt }) => <span className="badge-text">{alt}</span>
      }}>{guide}</ReactMarkdown></article></div></div></section>;
}
