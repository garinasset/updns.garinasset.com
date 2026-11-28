import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { copy, getLocale } from "@/lib/i18n";
import { posts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: value, slug } = await params;
  const locale = getLocale(value);
  const post = posts.find(item => item.slug === slug);
  if (!post) notFound();
  return pageMetadata(locale, `/blog/${slug}`, post.content[locale].title, post.content[locale].description);
}
export default async function Article({ params }: Props) {
  const { locale: value, slug } = await params;
  const locale = getLocale(value);
  const t = copy[locale];
  const post = posts.find(item => item.slug === slug);
  if (!post) notFound();
  const a = post.content[locale];
  return <article className="article-page container"><Link className="text-link" href={`/${locale}/blog`}>{t.backBlog}</Link><div className="article-header"><div className="post-meta"><span>{a.category}</span><span>{a.reading}</span></div><h1>{a.title}</h1><p>{a.description}</p></div><div className="article-body">{a.sections.map(section => <section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map(p => <p key={p}>{p}</p>)}{section.code && <pre><code>{section.code}</code></pre>}{section.example && <div className="article-example">
    <h3>{locale === "zh" ? "运行命令" : "Command"}</h3>
    <pre><code>{section.example.command}</code></pre>
    <h3>{locale === "zh" ? "示例输出" : "Example output"}</h3>
    <p className="example-note">{section.example.note ?? (locale === "zh" ? "摘自项目指南，实际输出取决于配置、缓存和网络环境。" : "From the project guide; actual output depends on configuration, cache, and network conditions.")}</p>
    <pre><code>{section.example.output}</code></pre>
    <h3>{locale === "zh" ? "如何阅读" : "How to read it"}</h3>
    <p>{section.example.explanation}</p>
  </div>}</section>)}<div className="article-next"><Link className="text-link" href={`/${locale}/docs`}>{t.relatedDocs}</Link></div></div></article>;
}
