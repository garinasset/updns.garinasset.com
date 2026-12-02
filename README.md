# [道岔 DNS 官方主页](https://updns.garinasset.com)

基于 [![Next.js](https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white)](https://nextjs.org/)  的 © 嘉林网络基础设施 [道岔 DNS](https://updns.garinasset.com) 官方主页. 

## 🧩 技术栈

| 技术 | 作用 |
| --- | --- |
| [![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/) | Web 应用框架，负责应用页面与服务端能力 |
| [![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/) | JavaScript 运行环境，为应用提供服务端运行能力 |
| [![NVM](https://img.shields.io/badge/NVM-000000?logo=nvm&logoColor=white)](https://github.com/nvm-sh/nvm) | Node.js 版本管理，解决不同项目的 Node.js 版本隔离问题 |
| [![npm](https://img.shields.io/badge/npm-CB3837?logo=npm&logoColor=white)](https://docs.npmjs.com/) | 依赖管理与项目构建，统一管理 Node.js 项目依赖 |
| [![PM2](https://img.shields.io/badge/PM2-2B037A?logo=pm2&logoColor=white)](https://pm2.io/) | Node.js 进程管理，负责应用常驻、重启、日志与零停机 Reload |
| [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/) | 代码托管与版本管理 |
| [![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)](https://docs.github.com/en/actions) | CI/CD 自动化，将代码变更自动部署到生产服务器 |
| [![Nginx](https://img.shields.io/badge/Nginx-009639?logo=nginx&logoColor=white)](https://nginx.org/) | 反向代理与 HTTPS 入口，将域名请求转发至应用进程 |
| [![Cloudflare](https://img.shields.io/badge/Cloudflare-F38020?logo=cloudflare&logoColor=white)](https://www.cloudflare.com/) | DNS、HTTPS 与负载均衡，连接用户与多台生产服务器 |

## 🚀 部署设计

**GitHub → GitHub Actions → SSH → 服务器集群 → PM2 → Nginx → Cloudflare**

采用 **GitHub Actions + SSH** 实现自动部署，服务器集群保持相同的应用环境，由 PM2 管理 Node.js 进程，Nginx 提供 Web 入口，Cloudflare Load Balancing 负责多节点流量调度。

## 🔗 应用

[https://updns.garinasset.com](https://updns.garinasset.com)

`GET /healthz` 用于检查网站是否能够响应请求，正常时返回 HTTP 200 和文本 `ok`；不检查外部服务或 DNS 服务。

## 📚 官方文档

[Next.js](https://nextjs.org/docs) ·
[Node.js](https://nodejs.org/docs) ·
[NVM](https://github.com/nvm-sh/nvm) ·
[npm](https://docs.npmjs.com/) ·
[PM2](https://pm2.io/docs/runtime/overview/) ·
[GitHub Actions](https://docs.github.com/en/actions) ·
[Nginx](https://nginx.org/en/docs/) ·
[Cloudflare Load Balancing](https://developers.cloudflare.com/load-balancing/)


## 内容与国际化

- 中文和英文分别位于 `/zh`、`/en`；语言切换保留当前页面。语言注册与界面文案在 `src/lib/i18n.ts`，文章内容在 `src/lib/posts.ts`。增加语言时需补齐注册信息、全部界面与文章翻译、对应指南文件及指南映射，并核对站点地图的语言链接。
- 首页安装步骤位于 `src/components/install-guide.tsx`；文档入口直接展示完整指南，原 `/docs/guide` 链接仍可访问。界面图标通过 jsDelivr 加载固定版本的 Lucide 图标字体和 Font Awesome Brands；CDN 不可用时图标可能不显示，文字与主要操作仍可使用。网站标识采用 Lucide 的 route 图标，其许可见 `LICENSE-LUCIDE`。
- `content/updns/GUIDE.md` 和 `GUIDE.en.md` 是产品仓库文档快照，原始版本为 `7ca31839b5099ae66674deaab69eb8d8a719df9d`。产品文档更新时应同步两份文件、核对站内链接和安装指引，并更新此版本记录。网站运行时读取这些文件，部署时须随应用一起发布。