import { notFound } from "next/navigation";

export const organizationName = "嘉林网络基础设施";
export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];
export const localeInfo: Record<Locale, { label: string; shortLabel: string; htmlLang: string }> = {
  zh: { label: "简体中文", shortLabel: "中文", htmlLang: "zh-CN" },
  en: { label: "English", shortLabel: "EN", htmlLang: "en" }
};

export function getLocale(value: string): Locale {
  if (locales.includes(value as Locale)) return value as Locale;
  notFound();
}

export const copy = {
  zh: {
    brand: "道岔 DNS", org: organizationName, nav: ["博客", "文档", "技术支持"],
    navPaths: ["/blog", "/docs", "/support"],
    contact: "联系支持", quote: "获取支持报价", github: "查看 GitHub", language: "选择语言", home: "首页",
    eyebrow: "为 OpenWrt 而造的本地 DNS",
    titleA: "让 DNS 解析", titleB: "拥有更灵活的控制能力。",
    intro: "一个运行在 OpenWrt 上的本地 DNS 服务器。为不同域名选择上游，管理缓存，并让解析结果与你的网络规则协同工作。",
    start: "免费使用", explore: "了解道岔 DNS", open: "开源", built: "为 OpenWrt 构建",
    flowLabel: "工作原理", flowTitle: "从查询到响应，每一步都有规则。",
    flowText: "updns 先根据域名规则处理拦截，再检查本地记录和有效缓存；需要时，向选定的上游发起查询。解析得到的地址还可以写入 nftables 集合。",
    flowSteps: ["客户端查询", "域名规则", "本地记录与缓存", "必要时查询上游"], flowNote: "可选 · nftables set 联动",
    featuresLabel: "产品功能", featuresTitle: "把 DNS 配置成适合你的样子。",
    featuresIntro: "从日常解析到网络规则联动，道岔 DNS 提供了一套实用、清晰的工具。",
    features: [
      ["01", "按域名选择路径", "为不同域名配置规则与上游，结合严格顺序、并发查询或动态调度策略。"],
      ["02", "让缓存主动工作", "基于 TTL 缓存并主动预取，减少重复查询，让常用记录保持新鲜。"],
      ["03", "连接 DNS 与网络", "按规则将适用的解析地址写入 nftables set，供路由或过滤使用。"],
      ["04", "看见解析过程", "使用命令行审计匹配规则、缓存或上游路径、响应和 nftables 集合。"]
    ],
    productLink: "了解所有功能", docsLabel: "文档", docsTitle: "从安装到配置，我们都写好了。",
    docsText: "了解安装条件、运行模式和配置选项。遇到问题时，也可以通过指南查找排查方法。",
    guide: "阅读完整指南", blogLabel: "博客", blogTitle: "了解 DNS，也了解你的网络。",
    blogText: "从基础概念到实用配置，我们把复杂的问题讲清楚。", allPosts: "浏览所有文章",
    supportLabel: "技术支持", supportTitle: "需要一些帮助？", supportText: "道岔 DNS 开源且可自行使用。如果你需要部署、排障、定制开发或服务支持方面的协助，我们提供付费技术支持。",
    diagramLabel: "解析路径示意", diagramTitle: "你的网络，你的规则", diagramDomain: "DNS 查询", diagramRule: "域名规则", diagramRuleValue: "选择处理方式", diagramLocal: "本地记录与缓存", diagramUpstream: "上游 DNS", diagramNote: "根据规则处理；具体路径取决于配置。",
    docsFeature: ["构建、安装与测试", "配置与技术细节", "故障排查"],
    docsFeatureAnchors: ["构建安装与测试", "配置与技术细节", "故障排查"],
    footerText: "让 DNS 解析拥有更灵活的控制能力。", sitemap: "网站地图", resources: "资源", source: "源代码", downloads: "软件下载", license: "开源许可证", email: "联系我们", rights: organizationName,
    productEyebrow: "产品 / 道岔 DNS", productTitle: "一个更灵活的 OpenWrt DNS 服务器。",
    productIntro: "道岔 DNS（updns）是面向 OpenWrt 的本地 DNS 服务器。它可以独立运行，也可以作为 dnsmasq 的上游。",
    capabilities: "按你的网络方式工作", capabilitiesText: "从查询入口到网络联动，每个能力都服务于更清晰的控制。",
    capabilitiesList: [
      ["灵活的 DNS 路由", "通过域名列表与有序规则，灵活选择上游 DNS、地址族及拦截策略，实现精细化的域名解析控制。"],
      ["加密的上游传输", "支持 UDP、TCP、DNS over TLS（DoT）和 DNS over HTTPS（DoH），提供多样化的上游 DNS 连接方式。"],
      ["智能缓存与主动预取", "依据 TTL 缓存 DNS 响应，并在记录到期前主动刷新，减少重复查询，提升解析效率。"],
      ["原生 OpenWrt 集成", "支持通过 LuCI 和 UCI 进行配置，使用 procd 管理服务，并可与 dnsmasq、nftables 无缝协作。"],
      ["DNS 查询审计", "通过 updns <domain> 查询域名的匹配规则、解析路径及响应结果，快速定位解析问题。"],
      ["灵活的拦截与地址族控制", "支持 NXDOMAIN 和 Zero-IP 拦截方式，并可按规则独立控制 IPv4（A）与 IPv6（AAAA）记录的返回。"]
    ],
    docsEyebrow: "文档 / 起步", docsHeading: "从安装到理解，\n每一步都有据可依。",
    docsIntro: "开始之前，请确认设备运行 OpenWrt 25.12。官方预编译 APK 目前仅面向该系列及其可用架构。",
    installLabel: "开始使用", installTitle: "安装道岔 DNS", installIntro: "在 OpenWrt 25.12 上，通过已签名的软件源安装。执行前请独立核对公钥指纹；请勿使用 --allow-untrusted。",
    verify: "确认 SHA-256 与上方预期值完全一致后，再继续安装：",
    afterInstall: "安装后，在 LuCI 的「服务 → 道岔 DNS」启用并保存应用。新安装默认未启用，默认监听 UDP/TCP 153 端口。按需求选择独立运行或作为 dnsmasq 上游，切换前请备份配置、确认端口和现有 DNS 服务。",
    readFull: "阅读更多文档", docsCards: [
      ["配置与规则", "了解上游、域名列表、规则优先级和缓存行为。"],
      ["运行模式", "选择独立 DNS 或 dnsmasq 上游，并了解对应配置。"],
      ["排查与审计", "使用日志、状态和审计命令诊断解析问题。"]
    ],
    guideTitle: "文档", guideLead: "项目维护的完整技术指南，涵盖配置、运行模式、故障排查、构建与开发。",
    guideContentsTitle: "目录",
    guideSource: "在 GitHub 查看原文", guideUpdated: "此指南是随网站发布的项目文档快照。使用前请核对上游最新版本。",
    blogEyebrow: "博客 / 网络笔记", blogHeading: "把复杂的 DNS，\n讲得简单一点。",
    blogIntro: "概念解释、配置思路与实用教程，让网络里的每一次解析更容易理解。",
    readArticle: "阅读文章", backBlog: "返回博客", relatedDocs: "继续阅读完整指南",
    supportEyebrow: "支持 / 联系我们", supportHeading: "好的网络，\n值得可靠的支持。",
    supportIntro: "道岔 DNS 开源且可自行使用。如果你需要部署、排障、定制开发或服务支持方面的协助，我们提供付费技术支持。",
    supportCards: [
      ["部署与配置", "结合现有 OpenWrt 网络，讨论安装、运行模式与规则配置。"],
      ["问题排查", "协助分析解析路径、上游连接、缓存及 nftables 联动问题。"],
      ["定制开发", "根据你的业务需求，讨论功能扩展、集成与实施范围。"]
    ],
    inquiryTitle: "告诉我们你的需求", inquiryText: "请在邮件中介绍你的使用场景、OpenWrt 与 updns 版本、设备架构、问题现象和期望的支持范围。请勿发送密码、密钥或其他敏感信息。",
    inquiryNote: "服务范围、交付方式和费用以沟通及双方约定为准。", mail: "发送邮件获取报价",
    community: "自助与社区", communityText: "先查阅完整文档；如果是开源项目问题，也可以在 GitHub 提交 issue。", issues: "前往 GitHub Issues",
    backHome: "返回首页", notFound: "页面未找到"
  },
  en: {
    brand: "Turnout DNS", org: "Garin Network Infrastructure", nav: ["Blog", "Docs", "Technical support"],
    navPaths: ["/blog", "/docs", "/support"],
    contact: "Contact support", quote: "Request a quote", github: "View on GitHub", language: "Choose language", home: "Home",
    eyebrow: "LOCAL DNS, BUILT FOR OPENWRT",
    titleA: "More flexible control", titleB: "over DNS resolution.",
    intro: "A local DNS server for OpenWrt. Choose upstreams for different domains, manage your cache, and connect DNS answers to your network rules.",
    start: "Use for free", explore: "Explore Turnout DNS", open: "Open source", built: "Built for OpenWrt",
    flowLabel: "HOW IT WORKS", flowTitle: "From query to answer, with rules you control.",
    flowText: "updns applies blocking rules first, then checks local records and valid cache. When needed, it queries the selected upstream. Resolved addresses can also be added to nftables sets.",
    flowSteps: ["Client query", "Domain rules", "Local records and cache", "Query upstream if needed"], flowNote: "Optional · nftables set integration",
    featuresLabel: "FEATURES", featuresTitle: "Make DNS work for your network.",
    featuresIntro: "From everyday resolution to network integration, Turnout DNS gives you practical tools to stay in control.",
    features: [
      ["01", "Choose a path by domain", "Configure rules and upstreams for domains, with strict order, concurrent queries, or dynamic scheduling."],
      ["02", "Put your cache to work", "Cache eligible responses by TTL and proactively refresh records before they expire."],
      ["03", "Connect DNS and your network", "Add applicable resolved addresses to nftables sets by rule for routing or filtering."],
      ["04", "See the resolution path", "Audit matched rules, cache or upstream paths, responses, and nftables sets from the command line."]
    ],
    productLink: "Explore all features", docsLabel: "DOCUMENTATION", docsTitle: "Everything you need to get started.",
    docsText: "Learn about installation, operating modes, and configuration. Find troubleshooting guidance when you need it.",
    guide: "Read the full guide", blogLabel: "BLOG", blogTitle: "Understand DNS and your network.",
    blogText: "Practical configuration and straightforward explanations of DNS concepts.", allPosts: "Browse all articles",
    supportLabel: "TECHNICAL SUPPORT", supportTitle: "Need a hand?", supportText: "Turnout DNS is open source and available for self-service use. Paid technical support is available for deployment, troubleshooting, custom development, and service support.",
    diagramLabel: "ILLUSTRATIVE RESOLUTION PATH", diagramTitle: "Your network, your rules", diagramDomain: "DNS query", diagramRule: "Domain rules", diagramRuleValue: "Choose how to handle it", diagramLocal: "Local records & cache", diagramUpstream: "Upstream DNS", diagramNote: "Handling and resolution paths depend on your configuration.",
    docsFeature: ["Build, Installation, and Testing", "Configuration and Technical Details", "Troubleshooting"],
    docsFeatureAnchors: ["build-installation-and-testing", "configuration-and-technical-details", "troubleshooting"],
    footerText: "More flexible control over DNS resolution.", sitemap: "Sitemap", resources: "Resources", source: "Source code", downloads: "Downloads", license: "Open-source license", email: "Contact", rights: organizationName,
    productEyebrow: "PRODUCT / TURNOUT DNS", productTitle: "A more flexible DNS server for OpenWrt.",
    productIntro: "Turnout DNS (updns) is a local DNS server for OpenWrt. Run it independently or as an upstream for dnsmasq.",
    capabilities: "Works with your network", capabilitiesText: "From the first query to network integration, each capability is designed for clearer control.",
    capabilitiesList: [
      ["Flexible DNS routing", "Use domain lists and ordered rules to choose upstream DNS servers, address families, and blocking policies for fine-grained control over resolution."],
      ["Encrypted upstream transport", "Choose from UDP, TCP, DNS over TLS (DoT), and DNS over HTTPS (DoH) for flexible upstream DNS connections."],
      ["Smart caching and proactive prefetch", "Cache DNS responses according to their TTL and refresh records before they expire to reduce repeated queries and improve resolution efficiency."],
      ["Native OpenWrt integration", "Configure with LuCI and UCI, manage the service with procd, and integrate with dnsmasq and nftables."],
      ["DNS query auditing", "Use updns <domain> to inspect matched rules, resolution paths, and responses to quickly diagnose DNS issues."],
      ["Flexible blocking and address family control", "Use NXDOMAIN or Zero-IP blocking and independently control returned IPv4 (A) and IPv6 (AAAA) records by rule."]
    ],
    docsEyebrow: "DOCS / GETTING STARTED", docsHeading: "From installation to insight,\nevery step explained.",
    docsIntro: "Before you start, check that your device runs OpenWrt 25.12. Official prebuilt APKs currently target that release series and available architectures.",
    installLabel: "GET STARTED", installTitle: "Install Turnout DNS", installIntro: "On OpenWrt 25.12, install from the signed package feed. Independently verify the public-key fingerprint before proceeding; do not use --allow-untrusted.",
    verify: "Only continue after confirming the SHA-256 matches the expected value above:",
    afterInstall: "After installation, enable and save/apply the service under Services → Turnout DNS in LuCI. Fresh installs are disabled by default and listen on UDP/TCP port 153. Choose standalone or dnsmasq-upstream operation; back up configuration and check existing DNS services and ports before switching.",
    readFull: "Read more documentation", docsCards: [
      ["Configuration & rules", "Understand upstreams, domain lists, rule order, and cache behavior."],
      ["Operating modes", "Choose between standalone DNS and a dnsmasq upstream."],
      ["Troubleshooting & audit", "Diagnose resolution with logs, status, and audit commands."]
    ],
    guideTitle: "Docs", guideLead: "The project's full technical guide: configuration, operating modes, troubleshooting, builds, and development.",
    guideContentsTitle: "Contents",
    guideSource: "View the source on GitHub", guideUpdated: "This guide is a project-documentation snapshot published with the website. Check the upstream version before use.",
    blogEyebrow: "BLOG / NETWORK NOTES", blogHeading: "Making complex DNS\na little simpler.",
    blogIntro: "Concepts, configuration ideas, and practical tutorials to help you understand every query.",
    readArticle: "Read article", backBlog: "Back to blog", relatedDocs: "Continue to the complete guide",
    supportEyebrow: "SUPPORT / GET IN TOUCH", supportHeading: "A good network deserves\nreliable support.",
    supportIntro: "Turnout DNS is open source and available for self-service use. Paid technical support is available for deployment, troubleshooting, custom development, and service support.",
    supportCards: [
      ["Deployment & configuration", "Discuss installation, operating modes, and rule configuration for your OpenWrt network."],
      ["Troubleshooting", "Get help investigating resolution paths, upstream connectivity, cache, and nftables integration."],
      ["Custom development", "Discuss feature extensions, integration, and implementation scope for your requirements."]
    ],
    inquiryTitle: "Tell us what you need", inquiryText: "Include your use case, OpenWrt and updns versions, device architecture, symptoms, and desired scope of support. Please do not send passwords, keys, or other sensitive information.",
    inquiryNote: "Scope, delivery, and fees are subject to discussion and mutual agreement.", mail: "Email us for a quote",
    community: "Self-service & community", communityText: "Start with the complete documentation. For open-source project issues, you can also open a GitHub issue.", issues: "Go to GitHub Issues",
    backHome: "Back to home", notFound: "Page not found"
  }
} satisfies Record<Locale, Record<string, string | string[] | string[][]>>;

export const github = "https://github.com/garinasset/updns";
export const mailto = "mailto:contact@garinasset.com?subject=updns";
