<script setup>
import { computed, onMounted, ref } from 'vue'
import { useData } from 'vitepress'
import data from '../../data/releases.json'

const { lang } = useData()
const locale = computed(() => lang.value.startsWith('zh') ? 'zh' : lang.value.startsWith('ja') ? 'ja' : 'en')
const ui = {
  en: {title:'Choose your MooTool',intro:'{count} stable desktop editions. Choose your operating system, then the matching installation package.',platform:'Operating system',all:'All platforms',stable:'Stable',preview:'Preview',development:'Development',release:'Release notes & all assets',docs:'Product docs',extras:'Preview & development editions',extraIntro:'Independent projects in active development; features and tested platforms may vary.',noAsset:'No installer for this platform in this release.',apple:'Apple silicon',intel:'Intel / x64',universal:'Universal',recommended:'Recommended',lightweight:'Lightweight',original:'Original',rust:'Rust native',flutterBadge:'Flutter desktop',manual:'Not sure which package? See installation and updates.',desc:{electron:'The modern all-in-one desktop toolbox.',tauri:'A lightweight native shell with 27 tools.',cpui:'Independent Rust/CPUI native toolbox with a compact desktop workspace.',classic:'The original Java/Swing experience.',native:'Native SwiftUI/AppKit workspace for macOS 14+.',flutter:'Native Flutter workspace with 26 local tools and resident JSON/notes.',compose:'Kotlin / Compose Desktop workspace. Apple silicon, Windows x64 and Linux x64.',fx:'JavaFX local toolbox with independent verified updates.'}},
  zh: {title:'选择适合你的 MooTool',intro:'{count} 个稳定的桌面版本。选择系统，再下载对应的安装包。',platform:'操作系统',all:'全部平台',stable:'稳定版',preview:'预发布版',development:'开发版',release:'版本说明与全部附件',docs:'产品文档',extras:'预发布与开发中的产品',extraIntro:'独立演进的产品，功能与已验证平台可能不同。',noAsset:'此版本未提供该系统的安装包。',apple:'Apple 芯片',intel:'Intel / x64',universal:'通用版',recommended:'推荐主力',lightweight:'轻量原生',original:'经典版',rust:'Rust 原生',flutterBadge:'Flutter 桌面',manual:'不确定如何选择？查看安装与更新指南。',desc:{electron:'现代全能桌面工具箱，工作流丰富。',tauri:'轻量原生外壳，内置 27 个工具。',cpui:'独立 Rust / CPUI 原生工具箱，紧凑桌面工作区。',classic:'保留原始 Java / Swing 体验。',native:'macOS 14+ 的 SwiftUI / AppKit 原生工作区。',flutter:'原生 Flutter 工作台，26 个本地工具，JSON 与随手记常驻。',compose:'Kotlin / Compose Desktop 工作台，支持 Apple 芯片、Windows x64 和 Linux x64。',fx:'JavaFX 本地工具工作台，独立验证更新。'}},
  ja: {title:'用途に合う MooTool を選択',intro:'{count} つの安定版があります。OS を指定し、対応するパッケージを選択してください。',platform:'OS',all:'すべての OS',stable:'安定版',preview:'プレビュー版',development:'開発版',release:'変更履歴と全ファイル',docs:'製品ドキュメント',extras:'プレビュー版と開発版',extraIntro:'独立した開発版です。機能と検証済み環境は異なります。',noAsset:'この OS 向けのパッケージはありません。',apple:'Apple シリコン',intel:'Intel / x64',universal:'ユニバーサル',recommended:'推奨版',lightweight:'軽量版',original:'クラシック版',rust:'Rust ネイティブ',flutterBadge:'Flutter デスクトップ',manual:'パッケージの選び方はインストール・更新ガイドをご覧ください。',desc:{electron:'モダンな総合デスクトップツール。',tauri:'27 ツールを備えた軽量ネイティブ版。',cpui:'独立した Rust / CPUI ネイティブツールとコンパクトな作業空間。',classic:'従来の Java / Swing 版。',native:'macOS 14+ 向け SwiftUI / AppKit 版。',flutter:'26 のローカルツール、常駐 JSON・ノートの Flutter 作業空間。',compose:'Kotlin / Compose Desktop 作業空間。Apple Silicon、Windows x64、Linux x64 に対応。',fx:'JavaFX ローカルツールと専用の検証済み更新。'}}
}
const t = computed(() => ui[locale.value])
const prefix = computed(() => locale.value === 'en' ? '' : '/' + locale.value)
const platform = ref('all')
onMounted(() => {
  const os = navigator.userAgentData?.platform ?? navigator.platform ?? ''
  if (/mac/i.test(os)) platform.value = 'macos'
  else if (/win/i.test(os)) platform.value = 'windows'
  else if (/linux/i.test(os) && !/Android/i.test(navigator.userAgent)) platform.value = 'linux'
})
const stable = data.editions.filter(e => e.channel === 'stable')
const other = data.editions.filter(e => e.channel !== 'stable')
const names = { electron:'Next Electron',tauri:'Next Tauri',cpui:'Next CPUI',classic:'Classic',native:'Next macOS Native',flutter:'Next Flutter',compose:'Next Compose',fx:'Next FX' }
const osNames = {macos:'macOS',windows:'Windows',linux:'Linux'}
const label = (asset) => [platform.value === 'all' ? osNames[asset.platform] : '', asset.arch === 'arm64' ? t.value.apple : asset.arch === 'universal' ? t.value.universal : asset.platform === 'macos' ? t.value.intel : 'x64',asset.kind].filter(Boolean).join(' · ')
const download = (edition, asset) => `${data.repository}/releases/download/${edition.tag}/${encodeURIComponent(asset.file)}`
const release = edition => `${data.repository}/releases/tag/${edition.tag}`
const source = edition => edition.sourcePath ? `${data.repository}/tree/master/${edition.sourcePath}` : data.repository
const selected = edition => edition.downloads.filter(asset => platform.value === 'all' || asset.platform === platform.value)
const highlight = edition => edition.id === 'electron' ? t.value.recommended : edition.id === 'tauri' ? t.value.lightweight : edition.id === 'cpui' ? t.value.rust : edition.id === 'flutter' ? t.value.flutterBadge : edition.id === 'compose' ? 'Compose Desktop' : edition.id === 'fx' ? 'JavaFX' : t.value.original
</script>

<template>
  <section class="moo-editions" aria-labelledby="editions">
    <div class="moo-section-top">
      <div><h2 id="editions">{{ t.title }}</h2><p>{{ t.intro.replace('{count}', stable.length) }}</p></div>
      <label class="moo-platform-label">{{ t.platform }}
        <select v-model="platform" data-platform>
          <option value="all">{{ t.all }}</option>
          <option value="macos">macOS</option>
          <option value="windows">Windows</option>
          <option value="linux">Linux</option>
        </select>
      </label>
    </div>
    <div class="moo-edition-grid">
      <article v-for="edition in stable" :key="edition.id" class="moo-edition" :class="'moo-edition--' + edition.id" :data-edition="edition.id">
        <div class="moo-edition-top"><span class="moo-badge">{{ highlight(edition) }}</span><span class="moo-version">{{ t.stable }} · {{ edition.version }}</span></div>
        <h3>{{ names[edition.id] }}</h3><p class="moo-edition-description">{{ t.desc[edition.id] }}</p>
        <div class="moo-downloads">
          <a v-for="(asset,index) in selected(edition)" :key="asset.file" :href="download(edition,asset)" class="moo-download" :class="{primary:index===0}">{{ label(asset) }} <span aria-hidden="true">↓</span></a>
          <p v-if="!selected(edition).length">{{ t.noAsset }}</p>
        </div>
        <div class="moo-edition-footer"><a :href="release(edition)">{{ t.release }} ↗</a><a :href="source(edition)">{{ t.docs }} ↗</a></div>
      </article>
    </div>
    <p class="moo-install-note"><a :href="prefix+'/guide/install'">{{ t.manual }}</a></p>
    <details v-if="other.length" class="moo-extra-editions">
      <summary>{{ t.extras }}</summary>
      <p>{{ t.extraIntro }}</p>
      <div class="moo-extra-grid">
        <article v-for="edition in other" :key="edition.id" :data-edition="edition.id">
          <span class="moo-version">{{ t[edition.channel] }} · {{ edition.version }}</span>
          <h3>{{ names[edition.id] }}</h3><p>{{ t.desc[edition.id] }}</p>
          <a v-if="edition.tag" :href="release(edition)">{{ t.release }} ↗</a>
          <span v-if="edition.tag"> · </span><a :href="source(edition)">{{ t.docs }} ↗</a>
        </article>
      </div>
    </details>
  </section>
</template>
