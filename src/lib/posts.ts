import type { Locale } from "./i18n";

type Article = {
  category: string;
  title: string;
  description: string;
  reading: string;
  sections: { title: string; paragraphs: string[]; code?: string; example?: { command: string; output: string; explanation: string; note?: string } }[];
};

type Post = { slug: string; content: Record<Locale, Article> };

const auditExcerpt = `Domain       : google.com.
Query Type   : A / AAAA
Query Path   : Cache Hit
Matched Rule : US Access
Upstream     : A=Google-DoH / AAAA=Google-DoH
Action       : IPv4 + IPv6
Response     : NOERROR`;

const auditReport = `╭─ updns ──────────────────────────────────────────╮
│  DOMAIN
│  Domain       : google.com.
│  Query Type   : A / AAAA
│  Query Path   : Cache Hit
│
│  DNS RESOLUTION
│  Matched Rule : US Access
│  Upstream     : A=Google-DoH / AAAA=Google-DoH
│  Action       : IPv4 + IPv6
│  Response     : NOERROR
│
│  NFT SETS
│  IPv4         : inet/fw4/us4
│                 ✓ Contains resolved IPv4
│  IPv6         : inet/fw4/us6
│                 ✓ Contains resolved IPv6
│
│  ANSWERS
│  • 142.251.219.142
│  • 2607:f8b0:4005:818::200e
╰──────────────────────────────────────────────────╯`;

const statusLive = `╭─ SERVICE ─────────────────────────────────────────────────────────╮
│  Status       : Running                                           │
│  Listen       : :153 UDP / TCP                                    │
╰───────────────────────────────────────────────────────────────────╯
╭─ CACHE ───────────────────────────────────────────────────────────╮
│  Status       : Enabled                                           │
│  Entries      : 3 / 2048                                          │
│  Record Types : A, AAAA, CNAME, SRV, HTTPS, SVCB                   │
│  Prefetch     : Enabled                                           │
╰───────────────────────────────────────────────────────────────────╯
╭─ CACHE HIT RANKING ───────────────────────────────────────────────╮
│  DOMAIN                                     TYPE       HIT COUNT  │
│  example.com.                               A                 42  │
│  example.com.                               AAAA              15  │
│  example.net.                               A                  4  │
╰───────────────────────────────────────────────────────────────────╯
q quit | Wheel/↑↓ PgUp/PgDn | 3 entries | 1s`;

const statusSnapshot = `╭─ updns ──────────────────────────────────────────╮
│
│  SERVICE
│  ──────────────────────────────────────────────
│  Status       : Running
│  Listen       : :153 UDP / TCP
│
│  CACHE
│  ──────────────────────────────────────────────
│  Status       : Enabled
│  Entries      : 3 / 2048
│  Record Types : A, AAAA, CNAME, SRV, HTTPS, SVCB
│  Prefetch     : Enabled
│
│  CACHE HIT RANKING
│  ──────────────────────────────────────────────
│  DOMAIN                   TYPE       HIT COUNT
│  example.com.             A          42
│  example.com.             AAAA       15
│  example.net.             A          4
│
│  Showing 3 of 3 entries
│
╰──────────────────────────────────────────────────╯`;

export const posts: Post[] = [
  {
    slug: "understanding-updns-status",
    content: {
      zh: {
        category: "实用教程", title: "读懂 updns status：从缓存命中排名了解 DNS 运行状态",
        description: "查看服务、缓存配置和命中排名，了解这些数字能告诉你什么。", reading: "约 5 分钟",
        sections: [
          { title: "实时监控运行状态", paragraphs: ["连接到运行 updns 的 OpenWrt 设备，在交互终端中直接执行 updns status。它通过本机控制接口读取正在运行的服务状态，持续展示监听端口、缓存配置和缓存命中排名。", "标准输入和输出都是终端时，面板每秒刷新一次；排名可以用方向键、Page Up / Page Down、鼠标滚轮或拖动滚动条浏览，按 q 退出。鼠标操作需要终端支持并转发鼠标事件。"], example: {
            command: "updns status",
            output: statusLive,
            note: "交互界面的单帧示意，域名和数值为虚构数据；实际布局随终端大小变化。",
            explanation: "底部的 1s 表示每秒刷新；3 entries 是此例的缓存条目数。面板会持续更新，示例仅展示其中一帧；按 q 返回命令行。"
          } },
          { title: "输出一次性快照", paragraphs: ["如果标准输出被重定向或通过管道传递，命令会输出一次文本快照，而不是打开实时面板。下面用管道演示快照格式；域名和数值为虚构示例，并非设备实测数据。"], example: {
            command: "updns status | cat",
            output: statusSnapshot,
            note: "根据状态输出格式整理的示意数据；实际内容取决于配置、缓存和终端宽度。",
            explanation: "SERVICE 表示服务状态和 UDP/TCP 监听端口；CACHE 展示缓存是否启用、当前条目数与容量、参与缓存的查询类型以及预取状态。此例中 3 / 2048 表示当前有 3 条缓存记录，容量为 2048 条。"
          } },
          { title: "看懂 CACHE HIT RANKING", paragraphs: ["排名按缓存条目的命中次数降序排列。DOMAIN 是查询域名，TYPE 是查询的 DNS 记录类型，HIT COUNT 是该缓存条目被命中的次数。示例中 example.com 的 A 与 AAAA 是两条独立记录，命中次数分别为 42 和 15。", "这个数字不是网站访问量，也不是全网 DNS 请求总量：它只属于当前缓存条目。条目删除后不保留历史；服务重启或重新加载后，进程内缓存重新建立。查看状态本身不会增加命中次数。", "Entries 可能包含保留用于刷新的过期条目，不能将其全部理解为仍可直接返回的有效答案。排名显示 (none) 时，说明当前没有可列出的缓存条目，不必仅凭这一点判断服务故障。"] },
          { title: "结合配置解读", paragraphs: ["Record Types 展示运行中的缓存类型配置，并不表示只有这些类型能解析；未选中的类型仍可正常解析，只是不读取、写入或预取 DNS 缓存。Prefetch 为 Enabled 表示启用了主动预取，并不意味着每条记录正在刷新。", "如果预期的域名没有出现，先确认缓存已启用、查询类型包含在 Record Types 中，以及查询确实到达 updns。若客户端先查询 dnsmasq，它的缓存命中可能不会转发到 updns；TTL 为 0 的响应也不会缓存。", "想追踪具体一次解析，可在路由器上使用 updns example.com 查看规则、查询路径与响应。审计查询可能更新缓存或 nftables set；它与只读取状态的 updns status 作用不同。"] },
          { title: "状态不可用时", paragraphs: ["如果面板显示 Unavailable 和错误，不会把旧数据当作当前状态。交互模式会继续尝试并在恢复后更新；非交互模式输出一次并以非零状态退出。Unavailable 不一定意味着服务停止，也可能是控制接口不可达。", "检查服务状态与日志，再结合实际错误排查。上面的管道示例仅用于阅读输出：在常见 shell 中，管道的退出状态可能来自 cat，不应据此判断 updns status 是否成功。脚本需要检查退出状态时，可将 updns status 的输出直接重定向到文件，然后立即读取其退出状态。", "快照中的完整域名可能暴露网络活动。保存或分享输出前，请按需删除域名及其他敏感信息；交互界面中的长域名可能因终端宽度显示为省略号。"], code: "/etc/init.d/updns status\nlogread -e updns" }
        ]
      },
      en: {
        category: "PRACTICAL GUIDE", title: "Understanding updns status: reading your cache hit ranking",
        description: "Inspect service and cache settings, then learn what the hit ranking can and cannot tell you.", reading: "5 min read",
        sections: [
          { title: "Monitor live status", paragraphs: ["Connect to the OpenWrt device running updns and run updns status directly in an interactive terminal. It reads the running service through the local control interface and continuously displays the listening port, cache settings, and cache hit ranking.", "When both standard input and output are terminals, the view refreshes every second. Navigate the ranking with the arrow keys, Page Up / Page Down, the mouse wheel, or the scrollbar; press q to quit. Mouse interaction requires a terminal that supports and forwards mouse events."], example: {
            command: "updns status",
            output: statusLive,
            note: "Illustrative single frame of the interactive view; domains and values are fictional, and the layout depends on terminal size.",
            explanation: "The 1s in the footer indicates a one-second refresh interval; 3 entries is the cache entry count in this example. The view keeps updating: this is just one frame. Press q to return to the command line."
          } },
          { title: "Print a one-time snapshot", paragraphs: ["When standard output is redirected or piped, the command prints one text snapshot instead of opening the live view. The pipeline below demonstrates that format; domains and values are illustrative, not readings from a device."], example: {
            command: "updns status | cat",
            output: statusSnapshot,
            note: "Illustrative data based on the status output format; actual content depends on configuration, cache, and terminal width.",
            explanation: "SERVICE shows service status and the UDP/TCP listening port. CACHE shows whether caching is enabled, entry count and capacity, cacheable query types, and prefetch status. Here, 3 / 2048 means 3 current cache entries out of a capacity of 2048."
          } },
          { title: "Read CACHE HIT RANKING", paragraphs: ["Entries are ranked by cache hit count, highest first. DOMAIN is the queried name, TYPE is the DNS record type, and HIT COUNT belongs to that cache entry. In the example, the A and AAAA entries for example.com are separate, with 42 and 15 hits respectively.", "This count is not website traffic or a total of all DNS queries: it belongs to the current entry. Its history is not retained when the entry is deleted; a service restart or reload rebuilds the in-memory cache. Reading status does not increase hit counts.", "Entries can include expired records retained for refresh, so the count does not mean every entry can still be served directly. A (none) ranking means there are no entries to list; that alone does not establish a service failure."] },
          { title: "Interpret the settings", paragraphs: ["Record Types shows the running cache type configuration, not the only types that can be resolved. Unselected query types still resolve normally but do not read, write, or prefetch the DNS cache. Prefetch Enabled means proactive prefetch is enabled, not that every entry is refreshing right now.", "If an expected domain is missing, check that caching is enabled, its query type is listed, and the query actually reaches updns. If a client queries dnsmasq first, a dnsmasq cache hit may never be forwarded to updns; TTL-zero responses are not cached either.", "To follow a specific resolution, run updns example.com on the router to inspect the rule, query path, and response. An audit query can update the cache or nftables sets; unlike the status command, it is not just reading status."] },
          { title: "When status is unavailable", paragraphs: ["If the view shows Unavailable and an error, it does not present stale data as current. Interactive mode keeps retrying and updates when it recovers; non-interactive mode prints one snapshot and exits with a nonzero status. Unavailable does not necessarily mean the service has stopped: the control interface may be unreachable.", "Check service status and logs, then investigate the reported error. The pipeline above is for viewing output only: in common shells its exit status may come from cat, so it should not be used to judge whether updns status succeeded. A script can redirect updns status output directly to a file and immediately inspect its exit status.", "Snapshot output can contain full domains and reveal network activity. Remove domains and other sensitive information before saving or sharing it. Long names may appear truncated in the interactive view depending on terminal width."], code: "/etc/init.d/updns status\nlogread -e updns" }
        ]
      }
    }
  },
  {
    slug: "how-dns-routing-works",
    content: {
      zh: {
        category: "DNS 基础", title: "DNS 路由：为什么不同域名可以走不同的路？",
        description: "把 DNS 想成问路：不同的问题，可以交给不同的向导。",
        reading: "约 4 分钟",
        sections: [
          { title: "先认识一次 DNS 查询", paragraphs: ["当你访问一个域名时，设备通常需要先查询它对应的地址。DNS 服务器接到问题后，可能从本地数据或缓存回答，也可能继续向上游 DNS 询问。", "上游就像向导：不同的向导可能给出不同答案，或适合不同的网络环境。DNS 路由就是根据问题选择处理路径，而不是让所有查询都使用同一个上游。"] },
          { title: "规则如何做决定", paragraphs: ["在 updns 中，域名列表提供匹配范围，规则决定匹配后的处理方式，例如选用哪些上游或直接拦截。规则按配置顺序判断；没有普通规则命中时，可使用兜底规则。", "如果既没有匹配规则，也没有配置兜底规则，updns 使用完整的上游列表。所选查询策略仍然影响它如何查询这些上游。"] },
          { title: "从一个小范围开始", paragraphs: ["先在 LuCI 中配置一个上游和一份域名列表，再建立引用它们的规则。修改配置并应用后，在路由器上审计一个属于列表的域名，再用列表外的域名对照。", "DNS 路由决定的是如何解析，不等同于自动配置网络转发。如果需要基于结果做路由或过滤，还需要正确配置 nftables 集合及相应网络规则。"], example: { command: "updns google.com", output: auditExcerpt, explanation: "此例命中 US Access，A 和 AAAA 的缓存来源均为 Google-DoH。Cache Hit 表明这次使用缓存，并不表示本次又向 Google-DoH 发起了请求；规则名称和上游取决于你的配置。" } },
          { title: "没有得到预期路径？", paragraphs: ["先检查域名列表是否包含目标域名，以及更靠前的规则是否已经匹配。规则命中后只使用该规则引用的上游；该组为空或全部失败时不会自动切换到完整上游列表。", "再对照 LuCI 中的上游协议和连接状态。修改配置可能重启服务并清空进程内缓存，因此重新测试时路径可能与之前不同。"] }
        ]
      },
      en: {
        category: "DNS BASICS", title: "DNS routing: why can domains take different paths?",
        description: "Think of DNS as asking for directions: different questions can go to different guides.",
        reading: "4 min read",
        sections: [
          { title: "A DNS query in brief", paragraphs: ["When you visit a domain, your device usually needs to look up its address first. A DNS server may answer from local data or cache, or ask an upstream DNS server.", "An upstream is like a guide: different guides may offer different answers or suit different networks. DNS routing chooses a handling path for the question instead of using one upstream for everything."] },
          { title: "How rules decide", paragraphs: ["In updns, domain lists define what to match and rules define what to do, such as selecting upstreams or blocking. Rules are evaluated in configuration order; a fallback can handle queries that match no ordinary rule.", "Without a matching or fallback rule, updns uses the full upstream list. The chosen query strategy still determines how those upstreams are queried."] },
          { title: "Start small", paragraphs: ["Configure an upstream and domain list in LuCI, then create a rule referencing them. Save and apply the configuration; audit a domain in the list and compare it with one outside the list.", "DNS routing controls resolution; it does not automatically configure traffic forwarding. Routing or filtering based on results also requires correctly configured nftables sets and network rules."], example: { command: "updns google.com", output: auditExcerpt, explanation: "This example matches US Access and shows Google-DoH as the cached source for both A and AAAA. Cache Hit means this query used cache, not that it contacted Google-DoH again. Your rules and upstreams will differ." } },
          { title: "Not seeing the expected path?", paragraphs: ["Check that the domain is in the list and that an earlier rule did not match first. Once a rule matches, only its referenced upstreams are used; an empty or failing group does not fall back to the full upstream list.", "Then check the upstream protocol and connectivity in LuCI. Applying configuration can restart the service and clear its in-memory cache, so the next query may take a different path."] }
        ]
      }
    }
  },
  {
    slug: "dns-cache-and-prefetch",
    content: {
      zh: {
        category: "DNS 基础", title: "缓存与预取：DNS 为什么不必每次都重新询问？",
        description: "理解 TTL、缓存命中与主动预取，也理解它们的边界。", reading: "约 4 分钟",
        sections: [
          { title: "TTL 是一张有期限的便条", paragraphs: ["DNS 响应中的 TTL 表示记录可以被缓存多久。有效期内再次收到相同查询时，缓存可以直接回答，返回的 TTL 会随时间递减。", "不是所有响应都适合缓存。例如 TTL 为 0 的结果不会缓存；负响应还需要符合条件的 SOA 信息。"] },
          { title: "预取不是使用过期答案", paragraphs: ["updns 可以在记录消耗至少 80% 的原始 TTL 后主动刷新。刷新优先使用该条目原先胜出的上游，失败后才根据策略尝试其他上游。", "如果记录已经过期且正在预取，前台查询会等待该任务；刷新失败时返回失败，不会返回过期数据。"] },
          { title: "用审计观察缓存", paragraphs: ["在服务运行时，连续审计相同域名可以观察路径。第一次不一定是上游查询：其他客户端可能已经填充缓存；预取和 TTL 也会影响结果。"], example: { command: "updns google.com", output: auditExcerpt, explanation: "示例中的 Cache Hit 表示使用了有效缓存。Upstream 显示缓存的原始来源，而不是本次访问的上游；Response 为 NOERROR 表示 DNS 响应成功。" } },
          { title: "运维时应该记住", paragraphs: ["缓存位于进程内，不跨重启持久化。重启或重新加载服务后，缓存重新建立；缓存条目数量也可能包含已过期条目。", "运行 updns status 可查看监听端口、缓存配置和按命中次数排序的条目；交互界面按 q 退出。状态不可用不一定表示服务已停止，还要结合服务状态和日志判断。"], code: "updns status" }
        ]
      },
      en: {
        category: "DNS BASICS", title: "Cache and prefetch: why ask the same DNS question twice?",
        description: "Understand TTL, cache hits, proactive prefetch, and their limits.", reading: "4 min read",
        sections: [
          { title: "TTL is an expiring note", paragraphs: ["A DNS response's TTL says how long a record may be cached. A repeat query can be answered from valid cache, with the returned TTL decreasing over time.", "Not every response is cacheable. For example, TTL-zero responses are not stored, and negative answers need an eligible SOA."] },
          { title: "Prefetch is not serving stale answers", paragraphs: ["updns can proactively refresh entries after at least 80% of their original TTL has elapsed. It first tries the entry's original winning upstream, then falls back according to the selected strategy if that fails.", "If an entry has expired and is being prefetched, a foreground query waits for that task. A failed refresh returns failure, not stale data."] },
          { title: "Observe the cache with an audit", paragraphs: ["With the service running, audit the same domain repeatedly to inspect its path. The first query is not necessarily an upstream query: another client may already have populated the cache, and TTL and prefetch also affect the result."], example: { command: "updns google.com", output: auditExcerpt, explanation: "Cache Hit means a valid cache entry answered this query. Upstream is the entry's original source, not a server contacted this time; NOERROR indicates a successful DNS response." } },
          { title: "What operators should remember", paragraphs: ["Cache lives in process memory and does not persist across restarts. A restart or service reload starts with an empty cache; the displayed entry count may include expired entries.", "Run updns status to see the listening port, cache configuration, and entries ranked by hits; press q to leave the interactive view. An unavailable status does not necessarily mean the service has stopped: also check service status and logs."], code: "updns status" }
        ]
      }
    }
  },
  {
    slug: "encrypted-dns",
    content: {
      zh: {
        category: "DNS 基础", title: "DoH 和 DoT：加密 DNS 到底保护了哪一段？",
        description: "了解 DoH、DoT 与上游加密，并用审计结果读懂缓存来源。", reading: "约 3 分钟",
        sections: [
          { title: "从域名到 IP 地址", paragraphs: ["当你访问一个网站时，设备首先需要知道域名对应的 IP 地址。这个查询过程叫做 DNS 解析。", "例如，下面的域名与地址仅用于说明，并非实时查询结果："], code: "www.example.com → 93.184.216.34" },
          { title: "传统 DNS、DoH 和 DoT 有什么区别？", paragraphs: ["传统 DNS 通常通过 UDP 或 TCP 的 53 端口传输，查询内容没有加密。网络链路上能够观察这些数据的设备可以读取查询的域名。", "DoT（DNS over TLS）为 DNS 通信使用 TLS 加密，标准端口是 853；DoH（DNS over HTTPS）通过 HTTPS 通道传输 DNS，通常使用 443 端口。两者都能保护传输中的查询和响应，让沿途网络更难窥探或篡改内容。", "简单来说，传统 DNS 直接传输查询；DoT 为 DNS 通信加上 TLS；DoH 则将 DNS 查询放入 HTTPS 请求中。", "道岔 DNS（updns）支持使用 DoH 和 DoT 上游，也支持普通 UDP 和 TCP 上游。可以根据网络需求选择上游，并为不同域名使用不同的解析规则。"] },
          { title: "看看 updns 的审计结果", paragraphs: ["下面的示例来自项目指南，假设 Google-DoH 是一个使用 DoH 的上游。实际使用的规则和上游可能不同。"], example: { command: "updns google.com", output: auditExcerpt, explanation: "Upstream 中的 A=Google-DoH 和 AAAA=Google-DoH 表示两类缓存结果的来源是示例中的加密 DoH 上游。Query Path 为 Cache Hit，说明这次直接从有效缓存取得结果，没有再次向上游发起查询。" } },
          { title: "加密保护到哪里？", paragraphs: ["在这个例子中，DoH 保护的是 updns 与上游之间的传输；客户端到路由器的普通 DNS 查询不会因此自动加密。所选上游仍能看到发给它的查询，因此选择可信的上游同样重要。", "加密 DNS 也不等同于 VPN：它不会自动隐藏其他网络连接或网站访问。网站本身的 HTTPS 连接有独立的保护作用。"] }
        ]
      },
      en: {
        category: "DNS BASICS", title: "DoH and DoT: which part of DNS is encrypted?",
        description: "Understand DoH and DoT upstream encryption and read cache sources in an audit.", reading: "3 min read",
        sections: [
          { title: "From a domain to an IP address", paragraphs: ["Before visiting a website, a device needs to find the IP address associated with its domain. This lookup is called DNS resolution.", "For example, the following domain and address illustrate the idea; they are not a live lookup:"], code: "www.example.com → 93.184.216.34" },
          { title: "How do traditional DNS, DoH, and DoT differ?", paragraphs: ["Traditional DNS commonly uses UDP or TCP port 53 without encrypting the query. Devices on the network path that can observe the traffic can read the queried domain.", "DoT (DNS over TLS) encrypts DNS communication with TLS and uses standard port 853; DoH (DNS over HTTPS) carries DNS over HTTPS, usually on port 443. Both protect queries and responses in transit, making them harder for networks along the way to observe or modify.", "In short, traditional DNS sends queries directly; DoT adds TLS to DNS communication; DoH puts DNS queries in HTTPS requests.", "Turnout DNS (updns) supports DoH and DoT upstreams as well as ordinary UDP and TCP. You can choose upstreams for your network and use different resolution rules for different domains."] },
          { title: "See an updns audit", paragraphs: ["This example from the project guide assumes Google-DoH is an upstream using DoH. Your actual rules and upstreams may differ."], example: { command: "updns google.com", output: auditExcerpt, explanation: "Upstream shows A=Google-DoH and AAAA=Google-DoH: both cached answers came from the example's encrypted DoH upstream. Query Path is Cache Hit, so this query was answered directly from valid cache without another upstream request." } },
          { title: "Where does encryption apply?", paragraphs: ["In this example, DoH protects transport between updns and the upstream; it does not automatically encrypt ordinary DNS between clients and the router. The chosen upstream can still see the queries sent to it, so choosing a trusted upstream matters.", "Encrypted DNS is not a VPN: it does not automatically hide other network connections or website visits. A website's HTTPS connection provides separate protection."] }
        ]
      }
    }
  },
  {
    slug: "first-updns-audit",
    content: {
      zh: {
        category: "实用教程", title: "第一次使用 updns 审计：看懂一次解析经过了哪里",
        description: "从一条命令开始，检查规则、路径、上游和响应。", reading: "约 4 分钟",
        sections: [
          { title: "先确认服务已经运行", paragraphs: ["安装后，updns 默认不启用。在 LuCI 的「服务 → 道岔 DNS」启用并保存应用，然后检查服务状态。默认 DNS 监听端口是 153。", "如果服务没有运行，请检查 general.enabled、日志和端口占用。"], code: "/etc/init.d/updns status\nlogread -e updns" },
          { title: "审计一个域名", paragraphs: ["在路由器上运行审计命令，默认分别查询 A 与 AAAA。下面展示项目指南中的示例报告，省略了装饰分隔线；规则、地址和集合会随实际环境变化。", "Cache Hit 表示使用有效缓存；Local Answer 表示本地 hosts 或 DHCP 数据；Upstream Query 表示查询转发至上游解析；Prefetch Hit 表示等待并复用预取结果。"], example: { command: "updns google.com", output: auditReport, explanation: "从上往下看：查询命中 US Access；两类地址均来自 Google-DoH 的缓存；NOERROR 是响应码；NFT SETS 显示示例集合及其包含解析地址的情况，ANSWERS 列出结果。缓存来源不等于本次请求访问了上游。" } },
          { title: "继续追踪", paragraphs: ["可以指定记录类型，例如 MX。检查失败时，报告会列出每种类型的错误；A 和 AAAA 只有一项成功时，命令仍可能以成功状态退出。", "服务运行时审计使用服务的规则和缓存；服务未运行时会独立查询，不能据此判断运行中服务的缓存情况。查询也可能更新 nftables set。", "如需调整路由，先检查域名列表、规则顺序和上游，再重新审计。完整指南提供更详细的状态、日志与故障排查说明。"], code: "updns google.com MX" }
        ]
      },
      en: {
        category: "PRACTICAL GUIDE", title: "Your first updns audit: follow a DNS query",
        description: "Start with one command to inspect the rule, path, upstream, and response.", reading: "4 min read",
        sections: [
          { title: "Make sure the service is running", paragraphs: ["Fresh installations leave updns disabled. Enable and save/apply it under Services → Turnout DNS in LuCI, then check its status. The default DNS listening port is 153.", "If it is not running, check general.enabled, logs, and port conflicts."], code: "/etc/init.d/updns status\nlogread -e updns" },
          { title: "Audit a domain", paragraphs: ["Run the audit on the router; it queries A and AAAA separately by default. This example from the project guide omits decorative separators. Rules, addresses, and sets depend on your environment.", "Cache Hit means valid cache; Local Answer means local hosts or DHCP data; Upstream Query means the query was forwarded to an upstream for resolution; Prefetch Hit means waiting for and reusing a prefetch result."], example: { command: "updns google.com", output: auditReport, explanation: "Reading top to bottom: US Access matched; both address types came from cache sourced from Google-DoH; NOERROR is the response code; NFT SETS shows the example sets and whether they contain the addresses; ANSWERS lists the results. The cache source is not necessarily an upstream contacted during this query." } },
          { title: "Keep investigating", paragraphs: ["You can specify a record type, such as MX. Failures are reported per type; when only one of A or AAAA succeeds, the command may still exit successfully.", "When the service is running, the audit uses its rules and cache. Otherwise it resolves independently, so it cannot show the running service's cache. Queries may also update nftables sets.", "To adjust routing, check the domain list, rule order, and upstreams, then audit again. The complete guide covers status, logs, and troubleshooting in more detail."], code: "updns google.com MX" }
        ]
      }
    }
  }
];
