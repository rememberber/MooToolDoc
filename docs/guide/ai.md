---
title: "AI integration with MCP & Skill"
description: "Connect local AI clients using explicit permissions and safe example inputs."
---

# AI integration with MCP & Skill

A practical guide to the modern desktop editions. Features may differ by edition and platform.

## Choose an edition and client {#connect}
The Next Electron and Tauri products provide local AI integration. Codex and Claude Code support MCP, Skill or both; Cursor supports MCP. Electron can reuse its bundled runtime and requires a supported permanent installation; Tauri integration needs local Node.js 20+ and the application runtime path. Choose the client in Settings → AI Access, preview the changes and test before installation. Restart or reload the AI client after configuring.

## Try a safe example {#example}
Ask the client to format a synthetic JSON document such as `{"sample":true}` or generate a UUID. Tools receive only the data passed to the invocation; do not assume the AI client is offline. Avoid real secrets in prompts. The tool's local execution and the AI client's network behavior are separate.

## Document access and removal {#permissions}
Quick Notes and JSON document read access are separately authorized and off by default. Enable only the necessary library; changing a document root or revoking permission requires the appropriate new authorization. Returned content goes to the calling client. If automatic registration is unsupported (such as some portable packages), consult the official manual guidance rather than inventing paths. Use the settings page to repair or uninstall the integration.

[Electron AI integration](https://github.com/rememberber/MooTool/tree/master/next/doc/mootool-ai-integration.md) · [Tauri AI integration](https://github.com/rememberber/MooTool/tree/master/next-tauri)
