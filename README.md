# Flysoft Personal Website V2

Flysoft 的个人主页 · [flysoft.top](https://flysoft.top)

深色个人空间：中央玻璃窗口、六板块导航、底部 Dock。重点呈现个人介绍和真实作品，GitHub 公开动态与网易云听歌记录作为补充。

## 技术栈

Next.js 16.2.4、React 19.2.4、TypeScript、Tailwind CSS v4、Framer Motion、Vercel Analytics。保留 Vercel + Cloudflare 部署方式，无新增运行时依赖。

## 本地运行与验证

```sh
npm install
npm run dev
npm run lint
npm run test:feeds
npm run build
npm start
```

开发预览为 http://localhost:3000。生产预览须先构建。

## 交互与结构

- `#home`、`#about`、`#skills`、`#projects`、`#blog`、`#contact` 支持直达、刷新与浏览器前后退。
- 按 1–6 切换板块；输入框、textarea、contenteditable 和组合键不触发导航。
- 每个板块保留独立滚动位置，切换后焦点移入内容；Dock 和链接提供键盘焦点样式。
- 静态板块由 Server Component 输出，客户端只管理导航、数据和必要交互；无 JavaScript 时可阅读全部静态内容。
- 访客时区的时钟独立更新，避免整页每秒重渲染。
- `prefers-reduced-motion` 禁用背景、板块和悬停过渡，Dock 同时遵循系统偏好。

## 设计与内容维护

`app/globals.css` 的 `:root` 管理颜色、材质、边框和圆角；子内容使用轻表面，只有窗口与 Dock 使用背景模糊。短屏使用可滚动内容区，不压缩正文；移动端预留安全区域。

项目内容位于 `components/sections/ProjectsSection.tsx`。项目共用卡片结构、排版与图标样式，按视口宽度显示一至三列；不使用虚构截图，不把反馈仓库当作产品功能证据，也不添加无法公开核验的仓库链接。博客保持尚无正式文章的事实。

项目页目前收录 RoamHub、Modern Image Viewer 和 frp-nest-panel。

`public/avatar.jpg` 来自原有 GitHub 公开头像，已保存为本地资源，避免头像 CDN 超时影响首屏。更换头像时同步更新此文件。

## 数据接口

- `/api/github`：GitHub 公开事件；支持不再携带 commits 的 PushEvent。
- `/api/music`：网易云公开周听歌记录。
- 上游请求 8 秒超时，检查 HTTP 和数据结构；成功缓存 300 秒并允许陈旧缓存后台更新，失败返回 503 且不缓存。
- 客户端 12 秒超时，支持加载、空、失败、重试和封面降级；首页各展示最多五条有效记录。
- `scripts/test-feeds.mjs` 直接测试当前路由与校验代码，替换网络边界，无额外测试框架。

## SEO

动态 `/opengraph-image` 同时用于 OpenGraph 与 Twitter，使用本地绘制且不依赖远程头像。canonical、robots 和 sitemap 指向真实首页；hash 板块不冒充独立页面。

## 分支与部署

- `master` 为生产分支，推送可能触发 Vercel 生产部署。
- `dev` 为开发分支。
