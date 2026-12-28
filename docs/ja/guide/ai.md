---
title: "AI 連携 · MCP と Skill"
description: "明示した権限でローカル AI クライアントを接続し、サンプルで試します。"
---

# AI 連携 · MCP と Skill

モダンなデスクトップ版の実用ガイドです。機能や対応環境は版によって異なります。

## 版とクライアントを選択 {#connect}
Next Electron/Tauri はローカル AI 連携をサポートします。Codex と Claude Code は MCP、Skill、または両方、Cursor は MCP を利用できます。Electron は同梱ランタイムを再利用し、対応する固定インストール先が必要です。Tauri ではローカル Node.js 20+ と実行環境のパスが必要です。設定 → AI 連携でクライアントを選び、変更内容をプレビュー・テストし、承認してインストールしてからクライアントを再読み込みします。

## 安全なサンプル {#example}
AI にサンプル JSON `{"sample":true}` の整形や UUID の生成を依頼します。ツールが受け取るのは呼び出しに渡されたデータです。AI クライアント自身は通信する場合があり、実際の機密情報をプロンプトに含めないでください。

## 文書の権限と解除 {#permissions}
クイックメモと JSON の読み取り権限は個別で、初期状態は無効です。必要な文書庫だけを許可し、場所の変更や許可の撤回後に設定を確認します。文書は呼び出し側クライアントへ返されます。ポータブル版等で自動登録に対応しない場合は公式ガイドに従ってください。設定から修復・削除できます。

[Electron AI ガイド](https://github.com/rememberber/MooTool/tree/master/next/doc/mootool-ai-integration.md) · [Tauri](https://github.com/rememberber/MooTool/tree/master/next-tauri)
