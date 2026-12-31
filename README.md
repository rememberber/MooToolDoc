# MooTool documentation / MooTool 文档站

The source for the [MooTool website](https://mootool.luoboduner.com/), built with VitePress. This repository contains documentation, not desktop application builds.

这里维护 [MooTool 官方文档站](https://mootool.luoboduner.com/)。桌面产品源码、安装包及发行记录见 [rememberber/MooTool](https://github.com/rememberber/MooTool)。应用各版本具有独立的版本号、安装身份、数据与更新通道。

## Pages / 内容

| Language | Download & compare | Practical guides |
| --- | --- | --- |
| English | [Editions](docs/overview.md) | [Install and update](docs/guide/install.md) |
| 简体中文 | [版本选择](docs/zh/overview.md) | [安装更新与迁移](docs/zh/guide/install.md) |
| 日本語 | [エディション](docs/ja/overview.md) | [インストールと更新](docs/ja/guide/install.md) |

Each locale has a home, edition chooser, release history, gallery, Classic map and six practical guides. The authoritative route list and stable shared anchors are in `docs/.vitepress/data/routes.json`. Keep translations and stable heading IDs aligned. Legacy Classic screenshots are in a separate lazy-loaded gallery.

## Local development / 本地开发

Use Node.js 24 and npm. Install the exact locked dependency set:

```sh
git clone https://github.com/rememberber/MooToolDoc.git
cd MooToolDoc
npm ci
npm run docs:dev
```

Open the URL printed by VitePress. Verify a production build:

```sh
npm run docs:verify
npm run docs:verify-public
npm run docs:preview
```

`docs:verify` checks release registry structure, locale page and heading parity, gallery size, builds the production site, then validates built links, assets, SEO and sitemap. `docs:verify-public` uses the official public GitHub release API to verify the exact release channels, tags and asset names in the registry; it needs network access but does not download installers or upload user data. The static output is `docs/.vitepress/dist`; do not commit generated output or `node_modules`.

## Release data / 发行数据

Version numbers and direct user-installable download filenames live only in `docs/.vitepress/data/releases.json`.

- Check [official releases](https://github.com/rememberber/MooTool/releases) before making a change. Record the exact published edition tag and asset filenames; never use a mixed global “latest” tag or promote a draft/prerelease to stable.
- The edition chooser and release page derive from this shared registry. Updater archives, metadata and signatures are not user-installable package buttons; CPUI and Flutter Windows portable ZIPs and FX Windows ZIP / Linux TAR.GZ are exact platform-specific installer exceptions. Keep preview and development editions distinct.
- Run both checks after updating a release. Do not assume supported architecture or asset availability across products.

## Documentation maintenance / 文档维护

- Update the three locales together. Use stable ASCII heading IDs for shared anchors. Preserve supported redirects when changing existing routes.
- Label gallery screenshots with actual edition and representative sample data. The modern gallery uses compressed responsive JPEG derivatives of tracked synthetic product/test images. Keep images small and add specific alt text; do not expose personal user data.
- Each guide references the corresponding product documentation. Confirm platform-specific prerequisites, migration/updates, privacy behavior and AI permissions. Do not infer identical feature coverage.
- Local search is bundled at build time. SEO metadata, canonical/alternate language links, sitemap and robots are generated or checked from routes.
- [GitHub Actions workflow](.github/workflows/deploy.yml) validates PRs and verifies the site before deployment. Deployment occurs only on approved pushes to `main` or manual workflow dispatch on `main`. A website deployment does not release a desktop version.

## License / 许可

The desktop product's license is described in the [MooTool source repository](https://github.com/rememberber/MooTool/blob/master/LICENSE.txt). This documentation repository does not currently include a separate license file. Do not infer a license for website assets from the desktop project's license.
