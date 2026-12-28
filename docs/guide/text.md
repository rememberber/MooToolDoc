---
title: "JSON & Quick Notes"
description: "Format, query and organize JSON files and local notes."
---

# JSON & Quick Notes

A practical guide to the modern desktop editions. Features may differ by edition and platform.

## JSON workspace {#json}
Open JSON in the sidebar or command palette. Paste a synthetic document such as `{"items":[{"id":17,"name":"sample"}]}`. Format or minify before copying. Use a JSONPath query such as `$.items[0].name` to inspect a field. Check duplicate keys and validation before processing production data. The standalone processing recipe JSONPath subset is more limited than the dedicated JSON inspector.

Next Electron and Tauri support a local file-based JSON workspace. Open a document in the vault, edit and save explicitly; importing a text file creates a separate copy in supported flows. Large documents can have processing limits. Preserve original files and review conversions before replacing downstream data.

## Quick Notes {#notes}
Use the note list to create a local snippet; choose Markdown or code syntax as needed. Search the note body and use the quick transformations to clean data, then review the result. Keep sensitive credentials out of snippets. Next workspaces support Markdown preview, attachments and local files; do not assume the Classic database shares these paths.

## Git and backups {#git}
In Tauri, configure the JSON and Quick Notes directories separately under Settings → Vault. Git synchronization is optional and requires a repository/remote you trust; inspect status, diffs and pending edits before committing or pulling. Electron's file workspace and backup/migration options are described in its own documentation. An exported backup and an optionally synchronized document are not identical.

[Electron JSON/notes documentation](https://github.com/rememberber/MooTool/tree/master/next) · [Tauri workspace documentation](https://github.com/rememberber/MooTool/tree/master/next-tauri) · [Classic feature map](/function-map)
