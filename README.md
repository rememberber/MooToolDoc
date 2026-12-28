# MooTool documentation / MooTool 文档站

The source for the [MooTool website](https://mootool.luoboduner.com/), built with VitePress. This repository contains documentation, not desktop application builds.

这里维护 [MooTool 官方文档站](https://mootool.luoboduner.com/)，桌面产品源码、安装包和发行记录见 [rememberber/MooTool](https://github.com/rememberber/MooTool)。应用各版本具有独立的版本号、安装身份、数据和更新通道。

## Pages / 内容

| Language | Getting started / 版本与安装 | Features / 功能地图 |
| --- | --- | --- |
| English | [Overview](docs/overview.md) | [Feature map](docs/function-map.md) |
| 简体中文 | [概览](docs/zh/overview.md) | [功能地图](docs/zh/function-map.md) |
| 日本語 | [概要](docs/ja/overview.md) | [機能マップ](docs/ja/function-map.md) |

Each locale has its own homepage (`index.md`), overview and feature map. Keep their edition names, release links, feature boundaries and installation guidance aligned. The legacy Classic screenshots are labeled as such.

## Local development / 本地开发

Use Node.js and npm. The existing deployment workflow uses Node.js 20; The production docs build was also verified locally with Node.js 24 / npm 11; use a supported Node.js release. The VitePress dependency is pinned by the committed npm lockfile.

```sh
git clone https://github.com/rememberber/MooToolDoc.git
cd MooToolDoc
npm ci
npm run docs:dev
```

Open the URL printed by VitePress. To check a production build:

```sh
npm run docs:build
npm run docs:preview
```

The generated static site is in `docs/.vitepress/dist`; do not commit generated output or `node_modules`.

## Maintenance and deployment / 维护与部署

- Check [the product README](https://github.com/rememberber/MooTool) and the [official Releases](https://github.com/rememberber/MooTool/releases) before changing version numbers or download links. Do not mix preview builds with stable editions.
- Update all three languages together. Keep English, Chinese and Japanese routes paired, and check home, overview, feature map, screenshots and release links.
- Label screenshots with the actual edition. Link to the corresponding product README for detailed platform-specific behavior, prerequisites, migration and security limitations.
- Run the production build; verify internal links and the language switch. Keep existing VitePress theme and branding intact.
- [GitHub Pages deployment](.github/workflows/deploy.yml) builds and publishes on pushes to `main` or manual workflow dispatch. Only push when ready to deploy the reviewed documentation. The website has its own deployment lifecycle; a change here does not release a desktop version.

## License / 许可

The desktop product's license is described in the [MooTool source repository](https://github.com/rememberber/MooTool/blob/master/LICENSE.txt). This documentation repository does not currently include a separate license file. Do not infer a license for website assets from the desktop project's license.
