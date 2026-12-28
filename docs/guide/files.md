---
title: "PDF & batch files"
description: "Organize pages and file names without overwriting originals by default."
---

# PDF & batch files

A practical guide to the modern desktop editions. Features may differ by edition and platform.

## PDF page organization {#pdf}
Use a copied or synthetic PDF for first practice. In Next Electron/Tauri, open PDF organization to inspect actual page thumbnails, reorder, rotate or remove pages, and save a new output. Review all pages before choosing the destination. Classic supports merge and split; it does not imply the same organization surface. Protected or malformed files may fail safely.

## Batch rename {#rename}
Select regular files in a temporary test folder; set literal replacement, prefix/suffix, numbering or supported regex rules. Preserve the final extension by default. Save reusable named rules if desired. Preview conflicts and new names, change any invalid rule, and explicitly execute a fresh preview. Existing destination files are not overwritten; undo/recovery journals apply only to the recognized batch. Keep a backup: external filesystem changes may prevent undo.

Regex syntax and replacement tokens differ by edition; use the bounded engine's documented features instead of arbitrary scripts. The file picker and OCR/preview limits vary by platform. See [Electron file tools](https://github.com/rememberber/MooTool/tree/master/next) and [Tauri file tools](https://github.com/rememberber/MooTool/tree/master/next-tauri).

## Image and OCR {#ocr}
Open a synthetic image in the image helper and use previewed resize, conversion or text recognition where available. macOS Electron uses local Apple Vision, while supported Windows/Linux Electron builds can require an optional verified OCR component download before offline recognition. Tauri and Classic have their own platform limits. Do not infer identical recognition engines or support across editions.
