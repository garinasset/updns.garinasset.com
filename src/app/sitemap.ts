import type { MetadataRoute } from "next";
import { localeInfo, locales } from "@/lib/i18n";
import { posts } from "@/lib/posts";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/docs", "/blog", "/support", ...posts.map(post => `/blog/${post.slug}`)];
  return locales.flatMap(locale => paths.map(path => ({
    url: `https://updns.garinasset.com/${locale}${path}`,
    alternates: { languages: Object.fromEntries(locales.map(item => [localeInfo[item].htmlLang, `https://updns.garinasset.com/${item}${path}`])) }
  })));
}
