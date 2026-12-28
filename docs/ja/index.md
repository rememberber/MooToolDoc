---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: "MooTool"
  text: "開発者向けデスクトップツールセット"
  tagline: "Classic、Electron、Tauri など、用途に合うデスクトップ版を選択。"
  image: /logo/logo-256.png
  actions:
    - theme: brand
      text: エディションを選んでダウンロード
      link: /ja/overview
    - theme: alt
      text: Classic 機能マップ
      link: /ja/function-map

features:
  - title: クイックメモ
    icon:
      src: /icon/edit.svg
    details: コードスニペット、よく使うSQL、API、データ、一時的なログなどを記録。<br/>豊富なクイック置換・変換操作をサポート。
  - title: 時間変換
    icon:
      src: /icon/time.svg
    details: Unixタイムスタンプとローカル時間の相互変換。<br/>直感的な操作で、変換履歴を自動保存。ミリ秒・秒レベルのタイムスタンプに対応。
  - title: JSON
    icon:
      src: /icon/json.svg
    details: JSONのフォーマット、圧縮、エスケープ、解析、ソート、変換など。<br/>JSONPath、JSON/XML相互変換、JSON/JavaBean相互変換などに対応。
  - title: Host
    icon:
      src: /icon/check.svg
    details: Host管理。クイック切り替え、追加、削除、インポート、エクスポートに対応。<br/>ローカルHostファイル管理の強力なヘルパー。
  - title: HTTP
    icon:
      src: /icon/global.svg
    details: HTTPリクエストの送信と管理。GET、POST、PUT、DELETE、PATCHなどに対応。<br/>カスタムヘッダー、ボディ、パラメータ、Cookieをサポート。
  - title: エンコード変換
    icon:
      src: /icon/exchange.svg
    details: Base64、URL、Unicode、HEXなど、一般的なエンコード変換に対応。
  - title: QRコード
    icon:
      src: /icon/QRcode.svg
    details: QRコード生成と解析。履歴の扱いはエディションによって異なります。
  - title: 暗号化/ランダム
    icon:
      src: /icon/method.svg
    details: MD5、SHA1、AES、DES、RSAなど、一般的な暗号化アルゴリズムに対応。<br/>ランダム文字列、数字、パスワードの生成をサポート。
  - title: 計算
    icon:
      src: /icon/calculate.svg
    details: 四則演算、進数変換、最大公約数、最小公倍数、順列・組み合わせなど。<br/>履歴を自動保存。
  - title: ネットワーク/IP
    icon:
      src: /icon/network.svg
    details: システムネットワーク照会、IPアドレス変換、Ping、DNS更新、ローカルIPリスト、ドメイン解決など。
  - title: カラーボード
    icon:
      src: /icon/color.svg
    details: カラー管理ツール。スポイト、カラーピッカー、カラー変換、カラーマッチングに対応。
  - title: 画像ヘルパー
    icon:
      src: /icon/image.svg
    details: ローカル画像ホスティング、クリップボード画像の保存先。<br/>画像とBase64の相互変換に対応。
  - title: 翻訳
    icon:
      src: /icon/translate.svg
    details: 翻訳ツール。サービスと利用条件はエディションによって異なります。
  - title: Cron
    icon:
      src: /icon/schedule.svg
    details: Cron式の生成、解析、検証、計算など。<br/>一般的なCron式とお気に入りに対応。
  - title: 正規表現
    icon:
      src: /icon/reg.svg
    details: 正規表現の解析、検証、マッチング。<br/>一般的な正規表現とお気に入りに対応。
  - title: Java / Groovy（Classic）
    icon:
      src: /icon/java.svg
    details: JavaとGroovyコードの解釈実行。
  - title: フォーマッター
    icon:
      src: /icon/format_painter.svg
    details: テキストやファイルのフォーマット。Nginx設定、XML、Java、HTMLなどに対応。
  - title: PDF
    icon:
      src: /icon/pdf.svg
    details: PDF 結合・分割。Next 版ではページ整理にも対応。
  - title: 環境変数
    icon:
      src: /icon/fx.svg
    details: 環境変数の表示。プライバシーとマスク処理は版によって異なります。
  - title: 設定ファイル変換
    icon:
      src: /icon/suffix-yml.svg
    details: YAMLとProperties設定ファイルの相互変換に対応。
  - title: テキスト差分比較
    icon:
      src: /icon/diff.svg
    details: 並列比較、統一差分、差分のコピーに対応。
---

<!--@include: ./overview.md-->
