---
title: "HTTP & processing workflows"
description: "Send controlled requests, inspect responses and reuse bounded local transforms."
---

# HTTP & processing workflows

A practical guide to the modern desktop editions. Features may differ by edition and platform.

## A first HTTP request {#http}
Create a request and select GET, then enter a service you are authorized to access. Use `https://example.invalid/api` as a placeholder; it is not meant to be reached. Add headers, parameters or body as appropriate, review the target and explicitly send only when it is correct. Inspect status, response body and headers. Do not send confidential payloads to a test service.

Next Electron/Tauri HTTP workspaces offer environment profiles, protected persistence and credential references. Keep credentials out of URLs, copied cURL commands and shareable histories. Tauri binds credentials to the HTTPS origin and disables automatic redirects by default; confirm destination changes. Classic HTTP behavior is different.

## Reusable processing steps {#workflows}
Open the command palette in a Next edition. Create a workflow/processing recipe and add supported transforms such as JSON formatting, JSON Pointer extraction, Base64 or URL encoding. Supply explicit text, run, review the preview, and then copy. For example use JSON Pointer `/items/0/id` on a sample containing an items array. The recipe stores rules rather than input/output, and does not run arbitrary code.

Electron and Tauri use bounded processing; the exact available operations and JSONPath subset differ. Complex JSONPath belongs in the dedicated JSON tool. For regex rename, preview the output separately before execution. See [Electron workflows](https://github.com/rememberber/MooTool/tree/master/next) and [Tauri processing](https://github.com/rememberber/MooTool/tree/master/next-tauri).
