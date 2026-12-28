# エディションを選ぶ

MooTool には独立したデスクトップ版があります。各エディションはインストール、データ、バージョン、更新チャネルが異なります。バージョン番号を横断比較せず、用途と環境に合わせて選択してください。

| エディション | 対応環境と状況 | ダウンロード / ソース |
| --- | --- | --- |
| **Next Electron** — 推奨の総合デスクトップ版（Electron / React）。 | Windows / Linux / macOS; 安定版 | [ダウンロード 1.5.0](https://github.com/rememberber/MooTool/releases/tag/next-electron-v1.5.0) · [製品ドキュメント](https://github.com/rememberber/MooTool/tree/master/next) |
| **Classic (Java)** — オリジナルの Java / Swing 版。継続メンテナンス中。 | Windows / Linux / macOS; 安定版 | [ダウンロード 2.0.1](https://github.com/rememberber/MooTool/releases/tag/v2.0.1) · [製品ドキュメント](https://github.com/rememberber/MooTool) |
| **Next Tauri** — Tauri 2 / Rust の軽量版。27 ツールを搭載。 | Windows / Linux / macOS; 安定版 | [ダウンロード 1.1.0](https://github.com/rememberber/MooTool/releases/tag/next-tauri-v1.1.0) · [製品ドキュメント](https://github.com/rememberber/MooTool/tree/master/next-tauri) |
| **Next macOS Native** — SwiftUI / AppKit ネイティブワークスペース（macOS 14+）。 | macOS 14+; プレビュー版 | [ダウンロード 0.8.0](https://github.com/rememberber/MooTool/releases/tag/next-macos-native-v0.8.0) · [製品ドキュメント](https://github.com/rememberber/MooTool/tree/master/next-macos-native) |
| **Next Flutter** — Flutter / Dart の開発中デスクトップ版。 | 対象：Windows / Linux / macOS; 開発版 | [製品ドキュメント](https://github.com/rememberber/MooTool/tree/master/next-flutter) |
| **Next Compose** — Kotlin / Compose Desktop。macOS アプリイメージを検証済み。 | 対象：Windows / Linux / macOS; 開発版 | [製品ドキュメント](https://github.com/rememberber/MooTool/tree/master/next-compose) |
| **Next FX** — JavaFX の初期開発版。macOS アプリイメージを実装済み。 | 対象：Windows / Linux / macOS; 開発版 | [製品ドキュメント](https://github.com/rememberber/MooTool/tree/master/next-fx) |

[すべての公式リリース](https://github.com/rememberber/MooTool/releases)

## インストールと安全な更新

1. 選択したエディションのリリースページから OS と CPU に合うファイルを選びます（macOS は Apple Silicon/ARM64 または Intel/x64）。詳細は各製品の README を参照してください。対象 OS のすべてのアーキテクチャにパッケージがあるとは限りません。
2. macOS：DMG が提供されている場合は開いて、アプリを「アプリケーション」にドラッグします。Windows：対応するインストーラーまたはポータブル版（提供時）を使用します。Linux：互換性のある Debian 系 OS には DEB、または提供されている AppImage を使用し、実行権限を設定します。
3. 更新チャネルはエディションごとに独立しています。「バージョン情報／更新」設定から確認し、対応するインストール方式では検証済み更新を明示的に承認して再起動時にインストールできます。システム管理や上書き更新非対応の場合は手動更新を利用してください。他のエディションの更新で置き換えないでください。
4. macOS の ad-hoc 署名は Apple の公証ではありません。Windows でも Authenticode 署名のないパッケージがあります。公式配布元と利用可能な整合性情報を確認し、OS の安全機能を回避しないでください。
5. データ移行と更新は別の操作です。先にバックアップし、対応エディションの移行プレビューを確認してから実行します。Electron と Tauri の移行、エクスポート、認証情報の保護については各製品の説明を参照してください。

## 各エディションの違い

- **Classic 2.0.1**：従来の Java UI とツールセットを維持。[Classic 機能マップ](/ja/function-map)を参照してください。Java/Groovy 実行機能はサンドボックスではありません。
- **Electron 1.5.0**：コマンドパレット、独立ツールウィンドウ、再利用可能な処理、プライバシー設定、HTTP の保護された保存、PDF ページ整理、一括リネームのプリセットを搭載。AI 連携は同梱ランタイムを使用し、登録には対応する固定インストール先が必要です。[Electron ドキュメント](https://github.com/rememberber/MooTool/tree/master/next)を参照。
- **Tauri 1.1.0**：27 ツール、ネイティブ独立ウィンドウ、Git 同期を任意で利用できるローカルメモと JSON 保管庫、プライベートモード、保護された HTTP ワークスペース、PDF 整理、リネームのプリセットと制限付き処理レシピを搭載。AI 連携には Node.js 20+ が必要で、文書の読み取り許可は初期状態で無効です。[Tauri ドキュメント](https://github.com/rememberber/MooTool/tree/master/next-tauri)を参照。
- **ネイティブ版と開発版**：対応機能と検証済み環境は異なります。Classic の機能マップやスクリーンショットから同等の機能を推定せず、各製品の説明をご覧ください。

編集・変換の多くはローカル処理です。HTTP、翻訳、Git リモート、ネットワークツール、AI クライアントは明示的な操作により外部サービスと通信する場合があります。送信先と権限を確認し、機密情報を共有履歴に残さず、信頼できないコードを実行しないでください。

## Classic の過去の画面例

以下はオリジナルの Java / Swing 版の参考画像です。現在の Electron、Tauri、macOS Native の UI ではありません。新しいスクリーンショットは各製品の README を参照してください。

![Overview](/assets/screen_shoot/quick_note_2_mac.png)
![Overview](/assets/screen_shoot/quick_replace_mac.png)
![Overview](/assets/screen_shoot/time_mac_2.png)
![Overview](/assets/screen_shoot/json_mac_2.png)
![Overview](/assets/screen_shoot/host_mac_2.png)
![Overview](/assets/screen_shoot/http_mac_2.png)
![Overview](/assets/screen_shoot/encode_mac_2.png)
![Overview](/assets/screen_shoot/qr_code_mac_2.png)
![Overview](/assets/screen_shoot/crypto_mac_2.png)
![Overview](/assets/screen_shoot/calculator_mac_2.png)
![Overview](/assets/screen_shoot/net_mac_2.png)
![Overview](/assets/screen_shoot/color_board_mac_2.png)
![Overview](/assets/screen_shoot/regex_mac_2.png)
![Overview](/assets/screen_shoot/cron_mac_2.png)
![Overview](/assets/screen_shoot/java_mac_2.png)
![Overview](/assets/screen_shoot/diff_mac.png)
![Overview](/assets/screen_shoot/mt-favoriteColor.png)
![Overview](/assets/screen_shoot/quick_note_light_mac.png)
![Overview](/assets/screen_shoot/theme.png)
