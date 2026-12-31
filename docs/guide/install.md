---
title: "Install, update & migrate"
description: "Choose a supported edition and platform; install, safely update and preserve your local data."
---

# Install, update & migrate

A practical guide to the modern desktop editions. Features may differ by edition and platform.

## Choose a package {#choose}
Start at [Download](/overview). Electron, Tauri, CPUI, Flutter, Compose, FX, macOS Native and Java Classic are separate products; install the edition that fits your workflow and CPU. The direct download labels identify the actual architecture and package. Apple Silicon uses ARM64 and Intel macOS uses x64. Compose 1.0.0 does not provide an Intel Mac installer; FX 1.0.1 does.

## Install on your system {#install}
- macOS: mount the appropriate DMG and drag the app to Applications. Launch it from Applications rather than the mounted image.
- Windows: use the x64 setup EXE or MSI when offered. CPUI, Flutter and FX offer a portable ZIP: extract it to a writable application folder and run the included executable. A portable package is explicitly labeled; portable mode may not register file associations or AI integrations.
- Linux: DEB is for compatible Debian-derived systems. AppImage requires execution permission. Choose the RPM only where the Classic package and system support it. For FX, extract the Linux TAR.GZ into a writable application directory and launch the included application.

Some official macOS packages use ad-hoc signatures and are not Apple-notarized; Windows packages may not have Authenticode signatures. Confirm the official release, exact edition and available checksums/signatures, then follow the normal OS security prompt. Do not disable system protections.

## Update safely {#update}
Find the version/check/download controls in the app's Settings or About page. Recent Classic, Electron and Tauri releases check for updates and support verified downloads; current defaults enable automatic checking and background downloading. Explicitly confirm installation/restart. An independent helper can replace supported writable installations and recover on a failed start; other installer types follow their platform installer, with manual fallback. Do not apply a Tauri update to Electron or Classic (or the reverse). Deleting an installation is not a substitute for a data backup.

CPUI and Flutter support verified background downloads and confirmed macOS restart updates; use manual verified updates on Windows and Linux.

Compose and FX use their own signed update channels and confirmed restart installation on supported writable installations; follow the manual installer fallback when required.

## Move between editions {#migration}
Back up the existing data and keep the source app installed until migration is verified. In Next, use the supported data-import or restore entry in Settings and review the preview, source path and report. Tauri can import Java/Electron data, creating a backup of current Tauri data first. Existing source files stay unchanged. Check local document roots, HTTP requests, settings and shortcuts individually; credentials can depend on the OS credential store and may need re-entry. Do not assume data compatibility with preview or development products. See [Electron documentation](https://github.com/rememberber/MooTool/tree/master/next) and [Tauri migration](https://github.com/rememberber/MooTool/tree/master/next-tauri).
