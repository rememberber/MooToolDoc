---
title: "Privacy & local data"
description: "Manage history, credentials, permissions and backups consciously."
---

# Privacy & local data

A practical guide to the modern desktop editions. Features may differ by edition and platform.

## Private mode and history {#private-mode}
Next Electron/Tauri offer privacy controls in Settings → Data & Backup. Disable automatic operation histories and draft persistence when working with sensitive data; explicit document saves remain separate. Existing history is not automatically erased: inspect and explicitly clear old entries when appropriate. Environment variables are masked by default in recent Next builds; reveal a single value only when needed and review exports.

## HTTP credentials {#credentials}
Use environment profiles and credential references rather than copying raw tokens into a URL, note or log. Explicitly saved sensitive request/response data is protected using OS credential support; secure storage failures should not silently fall back to plaintext. Restoring data on another device may leave credential-protected entries locked. Review the import/export boundaries of the specific edition.

## Local does not mean no network {#network}
Most formatting, text transforms and local document editing happen on the device. HTTP, network diagnostics, translation, configured Git remotes and AI-client access can communicate with explicit destinations. A code runner executes with its applicable permissions, not as a secure sandbox. Use trusted scripts, review host changes and do not share secret logs.

## Separate data and backups {#backup}
The editions keep independent data and updater identity. Use Settings → Data & Backup to inspect exports or imports, keep an external backup, and verify a restore before deleting any original folder. See [Electron documentation](https://github.com/rememberber/MooTool/tree/master/next) and [Tauri privacy/backup](https://github.com/rememberber/MooTool/tree/master/next-tauri).
