# 选择适合你的 MooTool 版本

MooTool 提供独立的桌面产品线，各自拥有安装身份、数据、版本和更新通道。不同产品的版本号不能横向比较，请根据使用场景和系统选择。

| 产品 | 平台与状态 | 下载 / 源码 |
| --- | --- | --- |
| **Next Electron** — 当前推荐的主力桌面版，Electron / React。 | Windows / Linux / macOS; 稳定版 | [下载 1.5.0](https://github.com/rememberber/MooTool/releases/tag/next-electron-v1.5.0) · [产品文档](https://github.com/rememberber/MooTool/tree/master/next) |
| **Classic (Java)** — 原始 Java / Swing 界面，持续维护。 | Windows / Linux / macOS; 稳定版 | [下载 2.0.1](https://github.com/rememberber/MooTool/releases/tag/v2.0.1) · [产品文档](https://github.com/rememberber/MooTool) |
| **Next Tauri** — Tauri 2 / Rust 轻量桌面版，内置 27 个工具。 | Windows / Linux / macOS; 稳定版 | [下载 1.1.0](https://github.com/rememberber/MooTool/releases/tag/next-tauri-v1.1.0) · [产品文档](https://github.com/rememberber/MooTool/tree/master/next-tauri) |
| **Next macOS Native** — SwiftUI / AppKit 原生工作区（macOS 14+）。 | macOS 14+; 预发布版 | [下载 0.8.0](https://github.com/rememberber/MooTool/releases/tag/next-macos-native-v0.8.0) · [产品文档](https://github.com/rememberber/MooTool/tree/master/next-macos-native) |
| **Next Flutter** — Flutter / Dart 桌面版，仍在完善。 | 目标：Windows / Linux / macOS; 开发版 | [产品文档](https://github.com/rememberber/MooTool/tree/master/next-flutter) |
| **Next Compose** — Kotlin / Compose Desktop，已验证 macOS 应用镜像。 | 目标：Windows / Linux / macOS; 开发版 | [产品文档](https://github.com/rememberber/MooTool/tree/master/next-compose) |
| **Next FX** — JavaFX 早期开发版，已实现 macOS app-image。 | 目标：Windows / Linux / macOS; 开发版 | [产品文档](https://github.com/rememberber/MooTool/tree/master/next-fx) |

[全部正式发行与预发布记录](https://github.com/rememberber/MooTool/releases)

## 安装与安全更新

1. 打开所选产品的发行页，根据系统和 CPU 架构选择对应安装包（macOS 区分 Apple 芯片 ARM64 与 Intel x64），具体以各产品 README 为准。目标平台不代表每种架构都已提供安装包。
2. macOS：如提供 DMG，打开并将应用拖入「应用程序」。Windows：选择相应安装程序或便携版（如有）。Linux：DEB 适用于兼容的 Debian 系统；如提供 AppImage，先授予执行权限再启动。
3. 各版本独立接收更新。通过应用的「关于／更新」设置检查对应版本；支持的安装方式可下载并验证更新包，经明确确认后重启安装。受保护、系统管理或不支持原位替换的安装方式保留手动更新选项。不要用另一个产品的更新覆盖当前产品。
4. 部分安装包采用 macOS ad-hoc 签名（未经 Apple 公证），Windows 安装包可能没有 Authenticode 签名。确认官方来源和可用的完整性校验信息，遵循系统安全提示，不绕过系统保护。
5. 迁移与升级是两回事。先备份当前数据，通过支持的迁移功能预览，再确认导入。Electron 和 Tauri 各有自己的数据迁移、导出与凭据保护规则，以产品文档为准。

## 各版本有什么不同？

- **Classic 2.0.1**：保留原有 Java 界面和经典工具集。查看 [Classic 功能地图](/zh/function-map)，其中包括经典的 Java/Groovy 运行工具；代码执行不是沙箱。
- **Electron 1.5.0**：命令面板、独立工具窗口、可复用处理组合、私密设置、HTTP 受保护持久化、PDF 页面整理和批量重命名预设。AI 接入复用内置运行时，支持注册的安装方式需要固定安装位置。见 [Electron 产品文档](https://github.com/rememberber/MooTool/tree/master/next)。
- **Tauri 1.1.0**：27 个工具、原生独立窗口、支持可选 Git 同步的本地随手记与 JSON 文档库、私密模式、受保护的 HTTP 工作区、PDF 页面整理、重命名预设和有界处理组合。AI 接入需要 Node.js 20+；文档读取默认关闭。见 [Tauri 产品文档](https://github.com/rememberber/MooTool/tree/master/next-tauri)。
- **原生及开发版**：功能覆盖、平台验收各不相同。请参考专属产品文档，不能根据 Classic 截图或功能表推断所有版本功能相同。

多数编辑和转换功能在本地执行。HTTP、翻译、Git 远程、网络工具与 AI 客户端调用可能根据显式操作访问外部服务，请核对请求目标与权限。不要在共享历史中保留敏感内容，不执行来源不可信的代码。

## Classic 历史界面截图

以下截图来自原始 Java / Swing 产品，是历史界面展示，并非 Electron、Tauri 或 macOS Native 的现有界面。请查看各产品文档中的最新截图。

![Overview](/assets/screen_shoot/quick_note_2_mac.png)
![Overview](/assets/screen_shoot/quick_replace_mac.png)
![Overview](/assets/screen_shoot/time_mac_2.png)
![Overview](/assets/screen_shoot/json_mac_2.png)
![Overview](/assets/screen_shoot/host_mac_2.png)
![Overview](/assets/screen_shoot/http_mac_2.png)
![Overview](/assets/screen_shoot/encode_mac_2.png)
![Overview](/assets/screen_shoot/qr_code_mac_2.png)
![Overview](/assets/screen_shoot/crypto_mac_2.png)
![Overview](/assets/screen_shoot/calculator_mac_2.png)
![Overview](/assets/screen_shoot/net_mac_2.png)
![Overview](/assets/screen_shoot/color_board_mac_2.png)
![Overview](/assets/screen_shoot/regex_mac_2.png)
![Overview](/assets/screen_shoot/cron_mac_2.png)
![Overview](/assets/screen_shoot/java_mac_2.png)
![Overview](/assets/screen_shoot/diff_mac.png)
![Overview](/assets/screen_shoot/mt-favoriteColor.png)
![Overview](/assets/screen_shoot/quick_note_light_mac.png)
![Overview](/assets/screen_shoot/theme.png)
