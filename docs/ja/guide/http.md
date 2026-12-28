---
title: "HTTP と処理フロー"
description: "リクエストを管理し、応答確認と制限付きローカル処理を再利用。"
---

# HTTP と処理フロー

モダンなデスクトップ版の実用ガイドです。機能や対応環境は版によって異なります。

## 最初の HTTP リクエスト {#http}
新規リクエストで GET を選び、アクセス権のあるサービスを指定します。`https://example.invalid/api` は実際に接続しないプレースホルダーです。ヘッダー、パラメータ、本文を確認してから明示的に送信し、ステータス、応答本文、ヘッダーを確認します。機密データをテストサービスに送信しないでください。

Next Electron/Tauri は環境設定、保護された保存、認証情報の参照を提供します。URL、コピーした cURL、共有履歴に認証情報を含めないでください。Tauri は HTTPS オリジンに認証情報を結び付け、自動リダイレクトは既定で無効です。Classic の挙動は異なります。

## 再利用可能な処理 {#workflows}
Next のコマンドパレットから処理フローを作成し、JSON 整形、JSON Pointer、Base64、URL など対応する手順を追加します。明示的に入力して実行し、プレビューを確認してからコピーします。例：`/items/0/id` でサンプルから値を抽出。保存するのはルールのみで、入出力や任意のスクリプトは保存・実行しません。

Electron と Tauri は制限付き処理を使用し、対応操作と JSONPath の範囲が異なります。複雑な JSONPath は独立した JSON ツールを使います。[Electron](https://github.com/rememberber/MooTool/tree/master/next) · [Tauri](https://github.com/rememberber/MooTool/tree/master/next-tauri)
