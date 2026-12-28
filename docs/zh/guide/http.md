---
title: "HTTP 与复用处理组合"
description: "受控发送请求、检查响应、复用有界的本地处理步骤。"
---

# HTTP 与复用处理组合

面向现代桌面版的实用操作指南，功能与平台支持以所选产品为准。

## 第一次 HTTP 请求 {#http}
新建请求、选择 GET，填写你有权访问的服务。可用 `https://example.invalid/api` 作为不会真正访问的占位符。按需配置请求头、参数或请求体，确认目标后再显式发送，检查状态、响应体和响应头。真实密钥或教材数据不要发送至测试站点。

Next Electron/Tauri 提供环境配置、受保护持久化和凭据引用。避免在 URL、导出的 cURL 和共享历史中保存密钥。Tauri HTTPS 凭据绑定源站、默认关闭自动重定向；目的地变化需核对。Classic 的 HTTP 行为不同。

## 复用处理步骤 {#workflows}
在 Next 命令面板新建处理组合，加入支持的 JSON 格式化、JSON Pointer、Base64 或 URL 编解码步骤。明确输入、执行、预览结果后再复制。例如用 JSON Pointer `/items/0/id` 提取样例字段。组合只保存规则，不保存执行时文本，不执行任意脚本。

Electron 与 Tauri 均有处理边界，支持的操作及 JSONPath 子集不一定相同；复杂 JSONPath 使用独立 JSON 工具。正则重命名须另行预览。参见 [Electron 工作流](https://github.com/rememberber/MooTool/tree/master/next)、[Tauri 处理组合](https://github.com/rememberber/MooTool/tree/master/next-tauri)。
