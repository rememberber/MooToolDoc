---
title: "JSON とクイックメモ"
description: "JSON ファイルとローカルメモを整形、検索、整理します。"
---

# JSON とクイックメモ

モダンなデスクトップ版の実用ガイドです。機能や対応環境は版によって異なります。

## JSON ワークスペース {#json}
サイドバーやコマンドパレットから JSON を開きます。サンプル `{"items":[{"id":17,"name":"sample"}]}` を貼り付け、整形または圧縮して結果を確認します。JSONPath `$.items[0].name` で値を検索できます。重複キーと構文を確認してください。処理レシピの JSONPath は独立したインスペクターより限定的です。

Next Electron/Tauri はローカルファイルワークスペースです。文書を開き、編集し、明示的に保存します。対応するインポートは独立したコピーを作成します。大きな文書には制限があり、元ファイルを残して変換結果を確認してください。

## クイックメモ {#notes}
メモを作り、用途に応じ Markdown やコード構文を選択します。本文検索とクイック変換を使い結果を確認します。共有メモに認証情報を保存しないでください。Next では Markdown プレビュー、添付ファイル、ローカルファイルをサポートしますが、Classic と保存パスが同じとは限りません。

## Git とバックアップ {#git}
Tauri の設定 → Vault で JSON とクイックメモのディレクトリを個別設定します。Git 同期は任意です。信頼できるリポジトリとリモートを設定し、差分、ステータス、未保存編集を確認してからコミットやプルを行います。Electron のワークスペース、移行、バックアップは製品説明を参照してください。文書同期はアプリ全体のバックアップとは異なります。

[Electron](https://github.com/rememberber/MooTool/tree/master/next) · [Tauri](https://github.com/rememberber/MooTool/tree/master/next-tauri) · [Classic 機能マップ](/ja/function-map)
