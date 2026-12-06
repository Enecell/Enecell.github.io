# Enecell 个人网站

纯 HTML / CSS / 原生 JS 的静态单页网站，无外部依赖。首屏为头像 + 网名 + 简介，下方为关于 / 项目 / 经历 / 技能分区。支持浅色 / 深色主题，默认跟随系统，也可手动切换。

## 预览

直接双击 `index.html`，或：

```bash
cd 产物
python -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 文件说明

- `index.html` — 页面结构与全部文案
- `assets/css/style.css` — 样式、配色、背景
- `assets/js/main.js` — 导航高亮、入场动效、回到顶部
- `assets/images/` — 头像、背景图、项目配图

## 常用修改

- **主题**：点击导航栏右侧的太阳 / 月亮图标切换，选择会记住
- **文案**：改 `index.html`
- **头像**：替换 `assets/images/avatar.jpg`（正方形照片）
- **随机背景**：改 `index.html` 的 `<head>` 里 `backgrounds` 数组
- **背景清晰度**：改 `style.css` 里 `body` 的遮罩透明度（当前 `0.62`，越小图越明显）
- **配色 / 字体 / 间距**：改 `style.css` 顶部 `:root`
- **项目配图**：覆盖 `assets/images/` 下同名文件

## 部署

把 `index.html` 和 `assets/` 放到 GitHub 仓库根目录，Settings → Pages 选择 `main` 分支 `/ (root)`。


