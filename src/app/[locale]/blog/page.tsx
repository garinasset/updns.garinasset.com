import Link from "next/link";
import { copy, getLocale } from "@/lib/i18n";
import { posts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  return pageMetadata(locale, "/blog", copy[locale].nav[1], copy[locale].blogIntro);
}

export default async function Blog({ params }: { params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  const t = copy[locale];
  return <section className="section"><div className="container"><h1 className="page-title">{t.nav[1]}</h1><div className="post-grid blog-grid">{posts.map(post => {const a = post.content[locale]; return <Link className="post-card" href={`/${locale}/blog/${post.slug}`} key={post.slug}><div className="post-meta"><span>{a.category}</span><span>{a.reading}</span></div><h2>{a.title}</h2><p>{a.description}</p><span className="post-action">{t.readArticle}</span></Link>;})}</div></div></section>;
}
