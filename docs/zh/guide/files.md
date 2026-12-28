---
title: "PDF 与批量文件"
description: "预览页面整理与文件名变化，并默认保护原文件。"
---

# PDF 与批量文件

面向现代桌面版的实用操作指南，功能与平台支持以所选产品为准。

## PDF 页面整理 {#pdf}
首次使用请选择样例或备份 PDF。Next Electron/Tauri 支持实际页面缩略图、重排、旋转、删除及另存。检查所有页面，再选择输出位置。Classic 提供合并、拆分，不代表同样的整理界面。遇到受保护或损坏 PDF 可能拒绝处理。

## 批量重命名 {#rename}
在临时文件夹选择普通文件，设置文字替换、前后缀、编号或支持的正则规则。默认保留最后一个扩展名，可保存命名预设。预览新名称及冲突，修正无效规则，再确认执行最新计划。不会默认覆盖已存在文件；撤销和恢复日志只针对已识别的批次。文件系统外部修改可能阻止撤销，仍应保留备份。

各版本正则及替换语法有所差异，请使用其有界引擎支持的语法，不在规则中执行脚本。参见 [Electron 文件工具](https://github.com/rememberber/MooTool/tree/master/next)、[Tauri 文件工具](https://github.com/rememberber/MooTool/tree/master/next-tauri)。

## 图片与 OCR {#ocr}
选择示例图片，按需预览尺寸调整、转换或文字识别。macOS Electron 使用本地 Apple Vision，支持的 Windows/Linux 版首次可能需要下载经过校验的可选 OCR 组件，此后离线识别。Tauri、Classic 的平台和识别能力各不相同，不能直接假设一致。
