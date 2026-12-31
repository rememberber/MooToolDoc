---
title: "インストール・更新・移行"
description: "対応する版を選択し、安全にインストール・更新してデータを保持します。"
---

# インストール・更新・移行

モダンなデスクトップ版の実用ガイドです。機能や対応環境は版によって異なります。

## パッケージを選択 {#choose}
[ダウンロード](/ja/overview)から開始します。Electron、Tauri、CPUI、Flutter、Compose、FX、macOS Native、Java Classic は独立したアプリです。用途と CPU に対応するファイルを選びます。Apple Silicon は ARM64、Intel Mac は x64。Compose 1.0.0 は Intel Mac 非対応です。FX 1.0.1 は Intel Mac に対応します。

## OS ごとのインストール {#install}
- macOS：DMG を開き「アプリケーション」にドラッグし、そこから起動します。
- Windows：x64 セットアップ EXE、提供されている場合は MSI を使用します。ポータブル版は明示され、ファイル関連付けや AI 登録に対応しない場合があります。
- CPUI / Flutter / FX Windows：ポータブル ZIP を書き込み可能なアプリ用フォルダーに展開して実行します。
- Linux：互換性のある Debian 系 OS には DEB、AppImage は実行権限を設定します。Classic の RPM は対応環境のみで使用してください。FX の Linux TAR.GZ は書き込み可能なアプリ用フォルダーに展開して起動してください。

macOS の公式パッケージには Apple 公証のない ad-hoc 署名、Windows には Authenticode 署名がないものがあります。公式配布元と利用可能な検証情報を確認し、OS の安全機能を無効にしないでください。

## 安全な更新 {#update}
設定またはバージョン情報から確認・ダウンロードを行います。最近の Classic、Electron、Tauri は検証済み更新をサポートし、新規インストールでは自動確認・バックグラウンドダウンロードが有効です。再起動インストールは明示的に承認します。対応する書き込み可能な環境では独立ヘルパーが置き換えと失敗時の復旧を行い、他の方式では OS インストーラーに従い手動更新を利用できます。別エディションを上書きしないでください。

CPUI と Flutter は検証済みバックグラウンドダウンロードと macOS の確認後再起動更新に対応します。Windows/Linux は手動で更新します。

Compose と FX はそれぞれ専用の署名付き更新チャネルを使用し、対応する書き込み可能な環境で確認後の再起動更新をサポートします。必要に応じて手動で更新してください。

## データの移行 {#migration}
先にバックアップし、移行確認まで元のアプリを残します。Next の設定で対応するインポート・復元を選び、プレビューや元のパスを確認してください。Tauri は Java/Electron からの移行をサポートし、現在の Tauri データを事前バックアップします。元ファイルは変更しません。文書ディレクトリ、HTTP リクエスト、設定、ショートカットを確認し、必要に応じて OS に保護された認証情報を再設定します。開発版との互換性を仮定しないでください。[Electron](https://github.com/rememberber/MooTool/tree/master/next)・[Tauri](https://github.com/rememberber/MooTool/tree/master/next-tauri) を参照。
