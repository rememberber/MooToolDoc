<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
const { lang } = useData()
const locale = computed(() => lang.value.startsWith('zh') ? 1 : lang.value.startsWith('ja') ? 2 : 0)
const prefix = computed(() => locale.value === 1 ? '/zh' : locale.value === 2 ? '/ja' : '')
const title = ['Find the right workflow','从常用场景开始','よく使うワークフロー']
const items = [
  {path:'text',icon:'json',title:['JSON & Quick Notes','JSON 与随手记','JSON とクイックメモ'],desc:['Format, query and organize local documents.','格式化、查询和整理本地文档。','ローカル文書の整形・検索・整理。']},
  {path:'http',icon:'global',title:['HTTP & workflows','HTTP 与处理组合','HTTP と処理フロー'],desc:['Manage requests and reuse safe processing steps.','管理请求，复用安全处理步骤。','リクエスト管理・安全な処理手順の再利用。']},
  {path:'files',icon:'pdf',title:['PDF & batch files','PDF 与批量文件','PDF と一括ファイル処理'],desc:['Preview page changes and file names before execution.','预览页面整理和重命名结果。','ページ編集や名前変更を実行前に確認。']},
  {path:'privacy',icon:'check',title:['Privacy & data','隐私与数据','プライバシーとデータ'],desc:['Control history, credentials and document access.','管理历史、凭据与文档访问。','履歴、認証情報、文書アクセスを管理。']},
  {path:'ai',icon:'fx',title:['AI integration','AI 接入','AI 連携'],desc:['Connect local MCP and Skill with explicit permissions.','通过明确授权连接本地 MCP 与 Skill。','権限を確認してローカル MCP・Skill を接続。']},
  {path:'install',icon:'exchange',title:['Install & migrate','安装与迁移','インストールと移行'],desc:['Choose your edition, update and back up data.','选择版本、安全升级并备份数据。','版の選択、安全な更新、データのバックアップ。']}
]
</script>
<template>
  <section class="moo-guides" aria-labelledby="guide-grid">
    <h2 id="guide-grid">{{ title[locale] }}</h2>
    <div class="moo-guide-grid">
      <a v-for="item in items" :key="item.path" :href="prefix+'/guide/'+item.path" class="moo-guide-card">
        <img :src="'/icon/'+item.icon+'.svg'" alt="" width="32" height="32" loading="lazy">
        <div><h3>{{ item.title[locale] }}</h3><p>{{ item.desc[locale] }}</p></div><span aria-hidden="true">→</span>
      </a>
    </div>
  </section>
</template>
