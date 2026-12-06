import assert from "node:assert/strict";
import { createServer } from "node:http";
import { after, before, test } from "node:test";
import next from "next";

const app = next({ dev: false });
let server;
let base;

before(async () => {
  await app.prepare();
  server = createServer(app.getRequestHandler());
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  await app.close();
});

test("healthz responds without caching and supports GET and HEAD", async () => {
  const response = await fetch(`${base}/healthz`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /^text\/plain\b/);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(await response.text(), "ok");

  const head = await fetch(`${base}/healthz`, { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(head.headers.get("cache-control"), "no-store");
  assert.equal(await head.text(), "");
  assert.equal((await fetch(`${base}/healthz`, { method: "POST" })).status, 405);
});

test("localized pages render on the server and link to their translations", async () => {
  for (const [locale, lang, heading, alternate] of [
    ["zh", "zh-CN", "让 DNS 解析", "/en"],
    ["en", "en", "More flexible control", "/zh"]
  ]) {
    const response = await fetch(`${base}/${locale}`);
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.match(html, new RegExp(`<html lang="${lang}"`));
    assert.match(html, new RegExp(`<h1[^>]*>${heading}`));
    assert.ok(html.includes(`href="${alternate}"`));
  }
});

test("localized pages expose the site's theme color", async () => {
  for (const locale of ["zh", "en"]) {
    for (const path of ["", "/docs"]) {
      const html = await (await fetch(`${base}/${locale}${path}`)).text();
      assert.ok(html.includes('<meta name="theme-color" content="#ffffff"/>'));
    }
  }
});

test("page titles and footer use the Chinese organization name in both languages", async () => {
  for (const [locale, titles] of [
    ["zh", [["", "道岔 DNS | updns"], ["/docs", "文档 | 道岔 DNS"], ["/docs/guide", "文档 | 道岔 DNS"], ["/blog", "博客 | 道岔 DNS"], ["/support", "技术支持 | 道岔 DNS"]]],
    ["en", [["", "Turnout DNS | updns"], ["/docs", "Docs | Turnout DNS"], ["/docs/guide", "Docs | Turnout DNS"], ["/blog", "Blog | Turnout DNS"], ["/support", "Technical support | Turnout DNS"]]]
  ]) {
    for (const [path, title] of titles) {
      const html = await (await fetch(`${base}/${locale}${path}`)).text();
      assert.ok(html.includes(`<title>${title} - 嘉林网络基础设施</title>`));
      const footer = html.slice(html.indexOf("<footer"), html.indexOf("</footer>"));
      assert.match(footer.replaceAll("<!-- -->", ""), /© \d{4} 嘉林网络基础设施/);
    }
    for (const slug of ["understanding-updns-status", "how-dns-routing-works", "dns-cache-and-prefetch", "encrypted-dns", "first-updns-audit"]) {
      const html = await (await fetch(`${base}/${locale}/blog/${slug}`)).text();
      assert.match(html, /<title>[^<]+ - 嘉林网络基础设施<\/title>/);
    }
  }
});

test("the header exposes a single language selector outside mobile navigation", async () => {
  for (const [locale, other] of [["zh", "en"], ["en", "zh"]]) {
    const html = await (await fetch(`${base}/${locale}/blog/understanding-updns-status`)).text();
    const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
    assert.equal((header.match(/class="language-switch"/g) ?? []).length, 1);
    assert.match(header, new RegExp(`href="/${other}/blog/understanding-updns-status"`));
    const mobileNav = header.slice(header.indexOf('class="mobile-menu"'), header.indexOf("</details>"));
    assert.ok(!mobileNav.includes('class="language-switch"'));
  }
});

test("navigation indicates the current section for exact and nested routes", async () => {
  for (const locale of ["zh", "en"]) {
    for (const [path, navPath, current] of [
      ["", "", "page"],
      ["/docs", "/docs", "page"],
      ["/docs/guide", "/docs", "location"],
      ["/blog/understanding-updns-status", "/blog", "location"],
      ["/support", "/support", "page"]
    ]) {
      const html = await (await fetch(`${base}/${locale}${path}`)).text();
      const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
      assert.equal((header.match(new RegExp(`aria-current="${current}" href="/${locale}${navPath}"`, "g")) ?? []).length, 2);
    }
  }
});

test("desktop and mobile navigation show the requested links in order", async () => {
  for (const [locale, labels] of [
    ["zh", ["首页", "博客", "文档", "技术支持"]],
    ["en", ["Home", "Blog", "Docs", "Technical support"]]
  ]) {
    const html = await (await fetch(`${base}/${locale}/blog`)).text();
    const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
    for (const nav of header.matchAll(/<nav[^>]*>(.*?)<\/nav>/g)) {
      const links = [...nav[1].matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([^<]*)<\/a>/g)];
      assert.deepEqual(links.map(([, href, label]) => [href, label]), ["", "/blog", "/docs", "/support"].map((path, i) => [`/${locale}${path}`, labels[i]]));
      assert.equal((nav[1].match(/aria-current=/g) ?? []).length, 1);
    }
    assert.equal([...header.matchAll(/<nav[^>]*>/g)].length, 2);
  }
});

test("footer sitemap and support heading match the navigation", async () => {
  for (const [locale, labels] of [
    ["zh", ["首页", "博客", "文档", "技术支持"]],
    ["en", ["Home", "Blog", "Docs", "Technical support"]]
  ]) {
    const html = await (await fetch(`${base}/${locale}/support`)).text();
    assert.ok(html.includes(`<h1 class="page-title">${labels[3]}</h1>`));
    const footer = html.slice(html.indexOf("<footer"), html.indexOf("</footer>"));
    const sitemap = footer.slice(footer.indexOf('<div class="footer-column">'), footer.indexOf("</div>", footer.indexOf('<div class="footer-column">')));
    const links = [...sitemap.matchAll(/<a href="([^"]*)"><i class="icon-([^"]*)"[^>]*><\/i><span>([^<]*)<\/span><\/a>/g)];
    assert.deepEqual(links.map(([, href, icon, label]) => [href, icon, label]), ["", "/blog", "/docs", "/support"].map((path, i) => [`/${locale}${path}`, ["house", "newspaper", "book-open", "life-buoy"][i], labels[i]]));
  }
});

test("guide snapshots and paid support are available in both languages", async () => {
  for (const [locale, title, heading] of [["zh", "文档", "配置与技术细节"], ["en", "Docs", "Configuration and Technical Details"]]) {
    const guide = await fetch(`${base}/${locale}/docs`);
    const html = await guide.text();
    assert.equal(guide.status, 200);
    assert.ok(html.includes(`<h1 class="content-title">${title}</h1>`));
    assert.ok(!html.includes("UPDNS / GUIDE"));
    assert.ok(html.includes(heading));
    assert.ok(html.includes("general.enabled"));
    const support = await fetch(`${base}/${locale}/support`);
    assert.equal(support.status, 200);
    assert.ok((await support.text()).includes("mailto:contact@garinasset.com"));
  }
});

test("guide navigation includes every heading with its nesting level", async () => {
  for (const locale of ["zh", "en"]) {
    const html = await (await fetch(`${base}/${locale}/docs`)).text();
    const article = html.match(/<article class="markdown">([\s\S]*?)<\/article>/)?.[1];
    const aside = html.match(/<aside class="docs-aside guide-aside"[\s\S]*?<\/aside>/)?.[0];
    const toc = html.match(/<nav class="guide-toc"[\s\S]*?<\/nav>/)?.[0];
    assert.ok(article);
    assert.ok(aside);
    assert.ok(toc);

    const articleHeadings = [...article.matchAll(/<h([1-6])\b[^>]*id="([^"]+)"/g)]
      .map(([, level, id]) => [level, id]);
    const navHeadings = [...aside.matchAll(/<a\b([^>]*)>(.*?)<\/a>/gs)]
      .map(([, attributes]) => {
        const level = attributes.match(/data-level="([1-6])"/)?.[1];
        const id = attributes.match(/href="#([^"]+)"/)?.[1];
        return level && id ? [level, id] : null;
      })
      .filter(Boolean);

    assert.deepEqual(navHeadings, articleHeadings);
    assert.deepEqual([...toc.matchAll(/<a\b[^>]*href="#([^"]+)"/g)].map(([, id]) => id), articleHeadings.map(([, id]) => id));
    assert.ok(navHeadings.some(([level]) => level === "1"));
    assert.ok(navHeadings.some(([level]) => level === "3"));
    assert.ok(navHeadings.some(([level]) => level === "4"));
    const rootHeading = aside.match(/<a\b[^>]*data-level="1"[^>]*>/)?.[0];
    assert.ok(rootHeading);
    assert.doesNotMatch(rootHeading, /aria-expanded=/);
    assert.match(aside, /<a\b(?=[^>]*data-level="[2-6]")(?=[^>]*aria-expanded="true")(?=[^>]*aria-controls=)[^>]*>/);
  }
});

test("homepage documentation links use the names and anchors of guide sections", async () => {
  for (const [locale, sections] of [
    ["zh", [["构建安装与测试", "构建、安装与测试"], ["配置与技术细节", "配置与技术细节"], ["故障排查", "故障排查"]]],
    ["en", [["build-installation-and-testing", "Build, Installation, and Testing"], ["configuration-and-technical-details", "Configuration and Technical Details"], ["troubleshooting", "Troubleshooting"]]]
  ]) {
    const home = await (await fetch(`${base}/${locale}`)).text();
    const guide = await (await fetch(`${base}/${locale}/docs`)).text();
    for (const [anchor, title] of sections) {
      assert.match(home, new RegExp(`href="/${locale}/docs#${anchor}"[^>]*>.*?<strong>${title}</strong>`));
      assert.ok(guide.includes(`id="${anchor}">${title}</h2>`));
    }
  }
});

test("email links use the updns subject and the footer has no quote link", async () => {
  for (const locale of ["zh", "en"]) {
    for (const path of ["", "/docs", "/support"]) {
      const html = await (await fetch(`${base}/${locale}${path}`)).text();
      const emailLinks = [...html.matchAll(/href="(mailto:[^"]+)"/g)];
      assert.ok(emailLinks.length > 0);
      for (const [, href] of emailLinks) assert.equal(new URL(href.replaceAll("&amp;", "&")).searchParams.get("subject"), "updns");
      const footer = html.slice(html.indexOf("<footer"), html.indexOf("</footer>"));
      assert.ok(!footer.includes(locale === "zh" ? "获取支持报价" : "Request a quote"));
    }
  }
});

test("product content lives on the homepage and old product links redirect", async () => {
  for (const [locale, capability] of [["zh", "拦截与地址族控制"], ["en", "Flexible blocking and address family control"]]) {
    const home = await (await fetch(`${base}/${locale}`)).text();
    assert.ok(home.includes(capability));
    assert.ok(home.includes('id="capabilities"'));
    assert.ok(!home.includes(`href="/${locale}/product"`));
    const product = await fetch(`${base}/${locale}/product`, { redirect: "manual" });
    assert.equal(product.status, 308);
    assert.equal(product.headers.get("location"), `/${locale}#capabilities`);
  }
});

test("homepage presents the requested Chinese feature descriptions", async () => {
  const home = await (await fetch(`${base}/zh`)).text();
  for (const [title, description] of [
    ["灵活的 DNS 路由", "通过域名列表与有序规则，灵活选择上游 DNS、地址族及拦截策略，实现精细化的域名解析控制。"],
    ["加密的上游传输", "支持 UDP、TCP、DNS over TLS（DoT）和 DNS over HTTPS（DoH），提供多样化的上游 DNS 连接方式。"],
    ["智能缓存与主动预取", "依据 TTL 缓存 DNS 响应，并在记录到期前主动刷新，减少重复查询，提升解析效率。"],
    ["原生 OpenWrt 集成", "支持通过 LuCI 和 UCI 进行配置，使用 procd 管理服务，并可与 dnsmasq、nftables 无缝协作。"],
    ["DNS 查询审计", "通过 <code>updns &lt;domain&gt;</code> 查询域名的匹配规则、解析路径及响应结果，快速定位解析问题。"],
    ["灵活的拦截与地址族控制", "支持 NXDOMAIN 和 Zero-IP 拦截方式，并可按规则独立控制 IPv4（A）与 IPv6（AAAA）记录的返回。"]
  ]) {
    assert.ok(home.includes(`<h3>${title}</h3><p>${description}</p>`));
  }
});

test("installation instructions are on the homepage and documentation opens the complete guide", async () => {
  for (const [locale, moreDocs] of [["zh", "阅读更多文档"], ["en", "Read more documentation"]]) {
    const home = await (await fetch(`${base}/${locale}`)).text();
    const docs = await (await fetch(`${base}/${locale}/docs`)).text();
    assert.ok(home.includes(moreDocs));
    assert.ok(home.includes('href="#install"'));
    assert.ok(home.includes('id="install"'));
    assert.ok(home.includes("sha256sum /tmp/updns-public.pem"));
    assert.ok(home.includes("apk add updns luci-app-updns"));
    assert.ok(home.includes("27ffe5d333a95b10c81de1279078036a00a4d169741a1f26c5e4e98e539aeb4e"));
    assert.ok(!home.includes("# SHA-256:"));
    assert.ok(docs.includes("general.enabled"));
    assert.ok(!docs.includes('id="install"'));
    assert.ok(!docs.includes('href="#install"'));
    const oldGuide = await fetch(`${base}/${locale}/docs/guide`);
    assert.equal(oldGuide.status, 200);
    assert.ok((await oldGuide.text()).includes("general.enabled"));
  }
});

test("homepage offers free use and explains paid support", async () => {
  for (const [locale, start, support] of [
    ["zh", "免费使用", "道岔 DNS 开源且可自行使用。如果你需要部署、排障、定制开发或服务支持方面的协助，我们提供付费技术支持。"],
    ["en", "Use for free", "Turnout DNS is open source and available for self-service use. Paid technical support is available for deployment, troubleshooting, custom development, and service support."]
  ]) {
    const home = await (await fetch(`${base}/${locale}`)).text();
    assert.ok(home.includes(`href="#install">${start}</a>`));
    assert.ok(home.includes(support));
    const supportPage = await (await fetch(`${base}/${locale}/support`)).text();
    assert.ok(supportPage.includes(support));
  }
});

test("homepage highlights only the requested capabilities", async () => {
  for (const [locale, open] of [["zh", "开源"], ["en", "Open source"]]) {
    const home = await (await fetch(`${base}/${locale}`)).text();
    const highlights = home.match(/<div class="hero-meta">(.*?)<\/div>/)?.[1];
    assert.ok(highlights);
    const labels = [...highlights.replaceAll("<!-- -->", "").matchAll(/<span><i class="icon-check" aria-hidden="true"><\/i> ([^<]+)<\/span>/g)].map(([, label]) => label);
    assert.deepEqual(labels, [open, "Luci", "nftables sets"]);
  }
});

test("articles include explained guide-based audit output in both languages", async () => {
  for (const locale of ["zh", "en"]) {
    for (const slug of ["how-dns-routing-works", "dns-cache-and-prefetch", "encrypted-dns", "first-updns-audit"]) {
      const response = await fetch(`${base}/${locale}/blog/${slug}`);
      const html = await response.text();
      assert.equal(response.status, 200);
      assert.ok(html.includes(locale === "zh" ? "示例输出" : "Example output"));
      assert.ok(html.includes("Cache Hit"));
      assert.ok(html.includes(locale === "zh" ? "如何阅读" : "How to read it"));
    }
  }
});

test("audit and encrypted DNS articles explain upstream queries and cache provenance", async () => {
  for (const [locale, queryExplanation, cacheExplanation] of [
    ["zh", "Upstream Query 表示查询转发至上游解析", "这次直接从有效缓存取得结果，没有再次向上游发起查询"],
    ["en", "Upstream Query means the query was forwarded to an upstream for resolution", "this query was answered directly from valid cache without another upstream request"]
  ]) {
    const audit = await (await fetch(`${base}/${locale}/blog/first-updns-audit`)).text();
    const encrypted = await (await fetch(`${base}/${locale}/blog/encrypted-dns`)).text();
    assert.ok(audit.includes(queryExplanation));
    assert.ok(encrypted.includes("A=Google-DoH / AAAA=Google-DoH"));
    assert.ok(encrypted.includes(cacheExplanation));
    assert.ok(encrypted.includes("www.example.com → 93.184.216.34"));
    assert.ok(encrypted.includes("853"));
    assert.ok(encrypted.includes("443"));
  }
});

test("status tutorial is discoverable in both languages and explains an illustrative ranking", async () => {
  for (const [locale, note] of [["zh", "示意数据"], ["en", "Illustrative data"]]) {
    const slug = "understanding-updns-status";
    for (const path of ["", "/blog"]) {
      const listing = await (await fetch(`${base}/${locale}${path}`)).text();
      assert.ok(listing.includes(`/${locale}/blog/${slug}`));
    }
    const response = await fetch(`${base}/${locale}/blog/${slug}`);
    const html = await response.text();
    assert.equal(response.status, 200);
    for (const text of ["<code>updns status</code>", "<code>updns status | cat</code>", "q quit | Wheel/↑↓ PgUp/PgDn | 3 entries | 1s", "CACHE HIT RANKING", "HIT COUNT", "example.com.", "Unavailable", note]) {
      assert.ok(html.includes(text));
    }
  }
});

test("unknown locales and articles return 404", async () => {
  for (const path of ["/fr", "/zh/blog/not-a-post"]) {
    assert.equal((await fetch(base + path)).status, 404);
  }
});
