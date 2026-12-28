---
title: "AI 接入 · MCP 与 Skill"
description: "在明确授权下连接本地 AI 客户端，使用合成样例测试。"
---

# AI 接入 · MCP 与 Skill

面向现代桌面版的实用操作指南，功能与平台支持以所选产品为准。

## 选择版本与客户端 {#connect}
Next Electron 和 Tauri 支持本地 AI 接入。Codex、Claude Code 支持 MCP、Skill 或两者，Cursor 支持 MCP。Electron 复用内置运行时，需要固定安装位置且安装方式受支持；Tauri 接入需要本机 Node.js 20+ 与正确的运行环境路径。在设置 → AI 接入选择客户端，预览变更并测试，明确安装后重新加载 AI 客户端。

## 使用安全样例 {#example}
可要求 AI 格式化合成 JSON `{"sample":true}`，或生成 UUID。工具接收调用传入的数据，AI 客户端本身未必离线，避免在提示里使用真实密钥。本地工具执行与 AI 客户端网络行为是两个独立边界。

## 文档权限与卸载 {#permissions}
随手记和 JSON 文档只读权限分别授权，默认关闭。仅开启所需文档库，更换目录或撤销权限后应重新核对授权状态。文档内容会返回给发起调用的客户端。部分便携安装方式不支持一键注册，请参考官方手动配置指引，不猜测路径。可在设置页修复或卸载接入。

[Electron AI 接入指南](https://github.com/rememberber/MooTool/tree/master/next/doc/mootool-ai-integration.md) · [Tauri AI 接入文档](https://github.com/rememberber/MooTool/tree/master/next-tauri)
