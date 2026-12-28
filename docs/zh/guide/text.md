---
title: "JSON 与随手记"
description: "格式化、查询与管理本地文件及笔记。"
---

# JSON 与随手记

面向现代桌面版的实用操作指南，功能与平台支持以所选产品为准。

## JSON 工作台 {#json}
在侧栏或命令面板打开 JSON。粘贴样例 `{"items":[{"id":17,"name":"sample"}]}`；先格式化或压缩，检查有效性和重复键，再明确复制。用 JSONPath `$.items[0].name` 查询字段。处理组合里的 JSONPath 子集比独立检查器更受限。

Next Electron/Tauri 使用本地文件工作区。选择文档、编辑并明确保存；支持的文件导入流程会创建独立副本。大文件受处理限制，转换后应检查结果并保留原文件。

## 随手记 {#notes}
从笔记列表创建示例片段，按需选择 Markdown 或代码语法。通过正文搜索找回片段，用快捷转换整理文本并预览结果。不要把敏感凭据写入共享笔记。Next 工作区支持 Markdown 预览、附件与本地文件；Classic 的数据库路径与 Next 不保证相同。

## Git 与备份 {#git}
Tauri 在设置 → Vault 分别配置 JSON 与随手记目录。Git 同步为可选项；确认仓库与远程地址可信，再检查差异、状态和未保存内容后提交或拉取。Electron 的文件工作区与迁移、备份以其产品文档为准。同步文档不等于完整应用备份。

[Electron 文档](https://github.com/rememberber/MooTool/tree/master/next) · [Tauri 工作区文档](https://github.com/rememberber/MooTool/tree/master/next-tauri) · [Classic 功能地图](/zh/function-map)
