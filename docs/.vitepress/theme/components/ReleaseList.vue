<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
import data from '../../data/releases.json'
const { lang } = useData()
const locale = computed(() => lang.value.startsWith('zh') ? 1 : lang.value.startsWith('ja') ? 2 : 0)
const names = {electron:'Next Electron',tauri:'Next Tauri',cpui:'Next CPUI',flutter:'Next Flutter',classic:'Classic (Java)',native:'Next macOS Native',compose:'Next Compose',fx:'Next FX'}
const titles = ['Current published versions','当前已发布版本','現在の公開リリース']
const notices = ['Stable and preview editions use separate release channels.', '稳定版与预发布版使用不同的发行通道。', '安定版とプレビュー版は異なる公開チャネルです。']
const history = ['All historical releases on GitHub','GitHub 完整发行历史','GitHub の全リリース履歴']
const channels = {stable:['Stable','稳定版','安定版'],preview:['Preview','预发布版','プレビュー版']}
const notes = {
electron:['Desktop workflows, privacy controls, HTTP protection, PDF organization and rename presets; privacy controls are under Data & Backup.','桌面处理组合、私密设置、HTTP 保护、PDF 整理和重命名预设；私密设置位于数据与备份。','処理フロー、プライバシー、HTTP 保護、PDF 整理と名前変更。プライバシー設定はデータとバックアップにあります。'],
tauri:['27 tools, native tool windows, bounded idle view cache, private mode, and reusable processing recipes.','27 个工具、原生窗口、有界闲置视图缓存、私密模式与复用处理组合。','27 ツール、ネイティブウィンドウ、制限付きビューキャッシュ、プライベートモードと処理レシピ。'],
cpui:['Independent Rust/CPUI tools; verified downloads and confirmed macOS restart updates. Windows/Linux update manually.','独立 Rust / CPUI 工具箱，支持验证下载与确认后的 macOS 重启更新；Windows/Linux 手动更新。','独立した Rust / CPUI ツール。検証済みダウンロードと macOS の確認後再起動更新に対応。Windows/Linux は手動更新。'],
flutter:['26 local tools, resident JSON/notes, large documents, local PDF/image tools, independent verified restart updates on supported Macs.','26 个本地工具、常驻 JSON 与随手记、大文档、本地 PDF/图像工具；支持的 Mac 可在确认后重启更新。','26 のローカルツール、常駐 JSON・ノート、大規模文書、ローカル PDF・画像ツール。対応 Mac は確認後再起動更新に対応。'],
classic:['Original Java UI, stability and safety improvements, with verified restart updates on supported installs.','保留原 Java 界面，优化稳定性与安全性，支持相应安装方式的验证后重启更新。','従来の Java UI、安定性と安全性の改善、対応環境での検証済み再起動更新。'],
native:['First stable macOS Native release. Independent signed updates; separate Apple silicon and Intel installers.','首个 macOS Native 正式版，独立签名更新，Apple 芯片与 Intel 安装包。','macOS Native の初の安定版。独立署名更新、Apple Silicon / Intel 別インストーラー。'],
compose:['First stable Compose release; independent signed restart updates on Apple silicon, Windows x64 and Linux x64. Intel Mac is not supported in this release.','Compose 首个正式版，支持 Apple 芯片、Windows x64 和 Linux x64 的独立签名重启更新；本版不支持 Intel Mac。','Compose の初の安定版。Apple Silicon、Windows x64、Linux x64 の独立署名再起動更新に対応。Intel Mac は対象外です。'],
fx:['JavaFX stable release with independent signed updates and Apple silicon, Intel Mac, Windows x64 and Linux x64 packages.','JavaFX 稳定版，独立签名更新，提供 Apple 芯片、Intel Mac、Windows x64 与 Linux x64 安装包。','JavaFX 安定版。独立署名更新と Apple Silicon、Intel Mac、Windows x64、Linux x64 向けパッケージ。']
}
const published = data.editions.filter(e=>e.tag)
</script>
<template>
  <section class="moo-release-list" aria-labelledby="current-releases">
    <h2 id="current-releases">{{ titles[locale] }}</h2><p>{{ notices[locale] }}</p>
    <ul>
      <li v-for="e in published" :key="e.id"><a :href="data.repository+'/releases/tag/'+e.tag"><strong>{{ names[e.id] }} {{ e.version }}</strong> · {{ channels[e.channel][locale] }} ↗</a><p>{{ notes[e.id][locale] }}</p></li>
    </ul>
    <p><a :href="data.repository+'/releases'">{{ history[locale] }} ↗</a></p>
  </section>
</template>
