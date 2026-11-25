# 赵炳华个人作品集

基于纯 HTML、CSS 和 JavaScript 的静态作品集网站。项目展示内容和本地页面图片取自赵炳华提供的个人作品集 PDF，无需安装依赖或执行构建。

## 本地预览

在此文件夹启动任意本地静态文件服务器，然后打开其提供的地址。也可以直接打开 `index.html`；使用本地服务器可避免浏览器对本地文件的限制。

## 项目结构

- `index.html`：中文页面内容、作品方向筛选、联系信息和项目详情结构。
- `app.js`：七个项目的数据、详情页码、筛选、详情图库、可拖动 3D 展示和联系方式。
- `styles.css`：响应式样式、动效和 reduced-motion 支持。
- `assets/portfolio/slides/page-XX.webp`：从 PDF 导出的本地作品页面。项目详情按原 PDF 顺序展示；所选主视觉在详情页单独置顶。
- `assets/portfolio/hero-free-flight.webp`：首页 3D 展示使用的海报局部图。

## 修改作品与联系方式

在 `app.js` 顶部编辑 `projects` 数据：每个项目包含标题、分类、封面页、原 PDF 页码和简介。作品页素材按 `page-XX.webp` 命名；`CONTACT_EMAIL` 和 `CONTACT_PHONE` 分别控制邮件及电话链接。

添加、替换或删除项目时，也要同步修改 `index.html` 中的筛选选项和首页文案。请勿把项目画面中的联系方式当作个人联系方式。
