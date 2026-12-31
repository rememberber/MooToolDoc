---
title: "安装、更新与迁移"
description: "选择适配版本、安全安装更新并保护原有数据。"
---

# 安装、更新与迁移

面向现代桌面版的实用操作指南，功能与平台支持以所选产品为准。

## 选择安装包 {#choose}
从[下载页](/zh/overview)开始。Electron、Tauri、CPUI、Flutter、Compose、FX、macOS Native、Java Classic 是独立应用。根据使用场景和 CPU 架构选择匹配安装包。Apple 芯片对应 ARM64，Intel Mac 对应 x64；Compose 1.0.0 暂不提供 Intel Mac 安装包，FX 1.0.1 支持 Intel Mac。

## 按系统安装 {#install}
- macOS：打开对应 DMG，将应用拖至「应用程序」，不要在磁盘映像内长期运行。
- Windows：选择 x64 安装 EXE 或产品提供的 MSI；便携版有独立标识，可能不注册文件关联或 AI 接入。
- CPUI / Flutter / FX Windows：下载便携 ZIP，完全解压到可写应用目录后运行。
- Linux：兼容 Debian 的系统选择 DEB，AppImage 需授予执行权限；仅在适配系统使用 Classic 的 RPM。FX Linux TAR.GZ 解压到可写应用目录后运行。

部分 macOS 安装包采用 ad-hoc 签名而未经 Apple 公证，Windows 安装包可能未签 Authenticode。确认官方来源、产品及校验信息，遵循系统安全提示，不关闭系统保护。

## 安全更新 {#update}
在应用设置或关于页面查找版本、检查与下载入口。近期 Classic、Electron 和 Tauri 版本支持经验证的下载；目前新安装默认开启自动检查更新和静默下载。安装需明确确认重启。独立更新助手适用于支持的可写安装路径并可进行失败时恢复；其他安装方式遵循相应平台安装器，保留手动更新入口。不要跨产品覆盖安装。

CPUI 与 Flutter 支持校验后的静默下载和确认后的 macOS 重启更新；Windows、Linux 请手动更新。

Compose 与 FX 使用各自的签名更新通道，支持适配可写安装路径的确认后重启更新；必要时使用手动安装方式。

## 跨版本迁移 {#migration}
先备份现有数据，保留原应用至实际迁移验收。Next 在设置中使用支持的数据导入或恢复入口，先检查预览、来源目录与报告。Tauri 支持从 Java/Electron 迁移，先备份自身当前数据，来源文件保持不变。逐项检查文档目录、HTTP 请求、设置和快捷键；凭据依赖本机系统凭据库时可能需要重新录入。不要假设预发布或开发版可直接兼容。见 [Electron 文档](https://github.com/rememberber/MooTool/tree/master/next)、[Tauri 迁移文档](https://github.com/rememberber/MooTool/tree/master/next-tauri)。
