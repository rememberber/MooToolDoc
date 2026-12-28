# Choose your edition

MooTool offers independent desktop editions. Their version numbers are not comparable: each has its own installation identity, data and update channel. Choose according to the tools and system you actually need.

| Edition | Platform and status | Download / source |
| --- | --- | --- |
| **Next Electron** — Recommended all-in-one desktop edition with Electron and React. | Windows / Linux / macOS; Stable | [Download 1.5.0](https://github.com/rememberber/MooTool/releases/tag/next-electron-v1.5.0) · [Product README](https://github.com/rememberber/MooTool/tree/master/next) |
| **Classic (Java)** — The original Java / Swing interface, actively maintained. | Windows / Linux / macOS; Stable | [Download 2.0.1](https://github.com/rememberber/MooTool/releases/tag/v2.0.1) · [Product README](https://github.com/rememberber/MooTool) |
| **Next Tauri** — Lightweight Tauri 2 / Rust desktop edition with 27 tools. | Windows / Linux / macOS; Stable | [Download 1.1.0](https://github.com/rememberber/MooTool/releases/tag/next-tauri-v1.1.0) · [Product README](https://github.com/rememberber/MooTool/tree/master/next-tauri) |
| **Next macOS Native** — Native SwiftUI / AppKit workspace (macOS 14+). | macOS 14+; Preview | [Download 0.8.0](https://github.com/rememberber/MooTool/releases/tag/next-macos-native-v0.8.0) · [Product README](https://github.com/rememberber/MooTool/tree/master/next-macos-native) |
| **Next Flutter** — Flutter / Dart desktop work in progress. | Target: Windows / Linux / macOS; Development | [Product README](https://github.com/rememberber/MooTool/tree/master/next-flutter) |
| **Next Compose** — Kotlin / Compose Desktop; macOS application image verified. | Target: Windows / Linux / macOS; Development | [Product README](https://github.com/rememberber/MooTool/tree/master/next-compose) |
| **Next FX** — JavaFX early development; macOS application image verified. | Target: Windows / Linux / macOS; Development | [Product README](https://github.com/rememberber/MooTool/tree/master/next-fx) |

[All official releases](https://github.com/rememberber/MooTool/releases)

## Install and update safely

1. Open the release for your chosen edition, select your operating system and CPU architecture (Apple Silicon/ARM64 or Intel/x64 on macOS), and use the installation instructions in that edition's README. A target platform in the table does not guarantee every architecture has an installer.
2. macOS: open the DMG and drag the app into Applications when applicable. Windows: use the matching setup EXE or portable package if offered. Linux: choose DEB for compatible Debian-based systems or AppImage if available; grant execution permission for AppImage.
3. These editions have independent update channels. Check the app's About or Update settings for the appropriate release; supported builds can download verified updates and install on an explicitly confirmed restart. Keep manual installation available for unsupported or system-managed installation paths. Never install another edition's update over the current one.
4. Some official packages use ad-hoc macOS signing (not Apple notarization) or are not Authenticode-signed on Windows. Verify the release source and available integrity information before opening; do not bypass operating-system security protections.
5. Migration is separate from updating. Back up current data first, preview migration where supported, then explicitly confirm. The Electron and Tauri documentation describes their own data import/export and credential boundaries.

## What is different?

- **Classic 2.0.1**: retains the original Java UI and classic tool set. See the [Classic feature map](/function-map), including the original Java/Groovy runner. Code execution is not a sandbox.
- **Electron 1.5.0**: command palette, detachable tools, reusable workflows, privacy controls, protected HTTP persistence, PDF page organization and batch rename presets. Local AI integration uses its bundled runtime; permanent installation is required for supported registration. See the [Electron guide](https://github.com/rememberber/MooTool/tree/master/next).
- **Tauri 1.1.0**: 27 tools, detachable native WebViews, local-file notes and JSON vaults with optional Git synchronization, private mode, protected HTTP workspace, PDF organization, rename presets and reusable bounded processing recipes. AI integration requires Node.js 20+; notes and JSON read access is off by default. See the [Tauri guide](https://github.com/rememberber/MooTool/tree/master/next-tauri).
- **Native and development editions**: functionality and platform acceptance differ; refer to their own source documentation. Do not infer tool parity from the Classic map or a screenshot.

Most editing and conversions run locally. HTTP, translation, Git remotes, network tools and AI-client access may involve external services by explicit action; review request targets and permissions. Keep sensitive data out of shared histories, and do not run code from an untrusted source.

## Historical Classic screenshots

The screenshots below illustrate the original Java / Swing edition. They are historical and do not describe the current Electron, Tauri or native UI; see each product README for current screenshots.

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
