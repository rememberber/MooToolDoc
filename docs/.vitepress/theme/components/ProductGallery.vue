<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
const { lang } = useData()
const locale = computed(() => lang.value.startsWith('zh') ? 1 : lang.value.startsWith('ja') ? 2 : 0)
const title = ['A look inside','实际工作区速览','ワークスペースの画面例']
const desc = ['Representative development and automated-test screenshots using sample data; actual UI varies by release, language and platform.','来自开发记录与自动化验收的示例界面，均使用样例数据；实际界面因版本、语言及平台而异。','開発記録と自動テストの代表的な画面例です。サンプルデータを使用しており、実際の UI は版、言語、OS により異なります。']
const items = [
  {id:'electron-json',width:1440,height:920,name:['Electron · JSON workspace','Electron · JSON 工作台','Electron · JSON ワークスペース'],alt:['Electron JSON editor with sample code, document list and formatting inspector','Electron JSON 示例编辑器、文档列表及格式化面板','Electron のサンプル JSON エディター、文書リスト、整形パネル'],link:'https://github.com/rememberber/MooTool/tree/master/next'},
  {id:'tauri-json',width:1192,height:900,name:['Tauri · JSON inspector','Tauri · JSON 检查器','Tauri · JSON インスペクター'],alt:['Tauri JSON editor with sample local tools data and JSONPath controls','Tauri JSON 示例数据、格式化和 JSONPath 查询面板','Tauri のサンプル JSON データ、整形・JSONPath パネル'],link:'https://github.com/rememberber/MooTool/tree/master/next-tauri'},
  {id:'tauri-notes',width:1192,height:900,name:['Tauri · Quick Notes','Tauri · 随手记','Tauri · クイックメモ'],alt:['Tauri Quick Notes with a sample Markdown note and formatting controls','Tauri 随手记中的示例 Markdown 笔记和编辑工具','Tauri クイックメモのサンプル Markdown 文書と編集ツール'],link:'https://github.com/rememberber/MooTool/tree/master/next-tauri'}
]
</script>
<template>
  <section class="moo-gallery" aria-labelledby="gallery">
    <h2 id="gallery">{{ title[locale] }}</h2>
    <p>{{ desc[locale] }}</p>
    <div class="moo-gallery-grid">
      <figure v-for="item in items" :key="item.id">
        <a :href="'/gallery/'+item.id+'-1200.jpg'" :aria-label="item.alt[locale]">
          <img :src="'/gallery/'+item.id+'-640.jpg'" :srcset="'/gallery/'+item.id+'-640.jpg 640w, /gallery/'+item.id+'-1200.jpg 1200w'" sizes="(max-width: 720px) 92vw, (max-width: 1200px) 45vw, 360px" :width="item.width" :height="item.height" loading="lazy" decoding="async" :alt="item.alt[locale]">
        </a>
        <figcaption><a :href="item.link">{{ item.name[locale] }} ↗</a></figcaption>
      </figure>
    </div>
  </section>
</template>
