import { defineConfig } from 'vitepress'
import routing from './data/routes.json'

const site = 'https://mootool.luoboduner.com'
const repo = 'https://github.com/rememberber/MooTool'
const href = (prefix: string, path: string) => prefix + path
const toc = {
  en: {
    home:'Home',docs:'Guides',downloads:'Download',history:'Releases',overview:'Choose an edition',gallery:'Gallery',
    start:'Get started',tools:'Tools & workflows',classic:'Classic feature map',install:'Install, update & migrate',
    text:'JSON & Quick Notes',http:'HTTP & workflows',files:'PDF & batch files',privacy:'Privacy & data',ai:'AI integration',
    onPage:'On this page',menu:'Menu',back:'Back to top',skip:'Skip to content',lang:'Change language',
    search:'Search docs',searchNo:'No results',searchReset:'Clear query',searchSelect:'to select',searchNavigate:'to navigate',searchClose:'to close',searchDetails:'Display detailed list',
    notFoundTitle:'Page not found',notFoundQuote:'This page may have moved. Find an edition or search the guides.',notFoundLink:'Back to home',
    copyright:'Desktop product license: see the MooTool source repository.'
  },
  zh: {
    home:'首页',docs:'使用指南',downloads:'下载',history:'更新记录',overview:'选择版本',gallery:'界面速览',
    start:'开始使用',tools:'工具与工作流',classic:'Classic 功能地图',install:'安装、更新与迁移',
    text:'JSON 与随手记',http:'HTTP 与处理组合',files:'PDF 与批量文件',privacy:'隐私与数据',ai:'AI 接入',
    onPage:'本页目录',menu:'目录',back:'返回顶部',skip:'跳到正文',lang:'切换语言',
    search:'搜索文档',searchNo:'未找到结果',searchReset:'清除查询',searchSelect:'选择',searchNavigate:'导航',searchClose:'关闭',searchDetails:'显示详细结果',
    notFoundTitle:'页面不存在',notFoundQuote:'页面可能已经移动。请选择版本或搜索使用指南。',notFoundLink:'返回首页',
    copyright:'桌面产品许可见 MooTool 源码仓库。'
  },
  ja: {
    home:'ホーム',docs:'ガイド',downloads:'ダウンロード',history:'更新履歴',overview:'エディションを選択',gallery:'画面例',
    start:'はじめに',tools:'ツールとワークフロー',classic:'Classic 機能マップ',install:'インストール・更新・移行',
    text:'JSON とクイックメモ',http:'HTTP と処理フロー',files:'PDF と一括ファイル',privacy:'プライバシーとデータ',ai:'AI 連携',
    onPage:'このページの目次',menu:'目次',back:'ページ上部へ',skip:'本文へスキップ',lang:'言語を変更',
    search:'ドキュメント検索',searchNo:'結果がありません',searchReset:'検索をクリア',searchSelect:'選択',searchNavigate:'移動',searchClose:'閉じる',searchDetails:'詳細な結果を表示',
    notFoundTitle:'ページが見つかりません',notFoundQuote:'ページが移動した可能性があります。版を選択するかガイドを検索してください。',notFoundLink:'ホームに戻る',
    copyright:'デスクトップ製品のライセンスは MooTool ソースリポジトリを参照。'
  }
}
type Language = keyof typeof toc
const prefixFor = (lang: Language) => lang === 'en' ? '' : '/' + lang
function searchTranslations(lang: Language) {
  const t = toc[lang]
  return { button: { buttonText:t.search,buttonAriaLabel:t.search },
    modal: { noResultsText:t.searchNo, resetButtonTitle:t.searchReset,displayDetails:t.searchDetails,
      footer: { selectText:t.searchSelect,navigateText:t.searchNavigate,closeText:t.searchClose } } }
}
function localizedTheme(lang: Language) {
  const t = toc[lang], prefix = prefixFor(lang)
  const item = (text:string,path:string) => ({text,link:href(prefix,path)})
  return {
    siteTitle:'MooTool',
    nav:[item(t.home,'/'),item(t.downloads,'/overview'),item(t.docs,'/guide/install'),item(t.history,'/changelog')],
    sidebar:[
      { text:t.start, items:[item(t.overview,'/overview'),item(t.install,'/guide/install'),item(t.history,'/changelog')] },
      { text:t.tools, items:[item(t.text,'/guide/text'),item(t.http,'/guide/http'),item(t.files,'/guide/files'),item(t.privacy,'/guide/privacy'),item(t.ai,'/guide/ai')] },
      { text:t.classic, items:[item(t.classic,'/function-map'),item(t.gallery,'/gallery')] }
    ],
    outline:{label:t.onPage,level:[2,3] as [number,number]},
    sidebarMenuLabel:t.menu,returnToTopLabel:t.back,skipToContentLabel:t.skip,langMenuLabel:t.lang,
    notFound:{title:t.notFoundTitle,quote:t.notFoundQuote,linkLabel:t.notFoundLink,linkText:t.notFoundLink},
    footer:{message:t.copyright,copyright:'Copyright © 2024-present RememBerBer'}
  }
}
const descriptions = {en:'MooTool is an all-in-one desktop developer toolbox. Compare editions, download official packages, and explore local tools.',zh:'MooTool 开发者桌面工具箱。比较 Classic、Electron 与 Tauri，下载官方安装包，了解本地工作流。',ja:'開発者向けデスクトップツールボックス。各エディションを比較し、公式パッケージと使い方を確認できます。'}
function pageRoute(relativePath:string) {
  const locale = relativePath.startsWith('zh/') ? 'zh' : relativePath.startsWith('ja/') ? 'ja' : 'en'
  const route = '/' + relativePath.replace(/^(zh|ja)\//,'').replace(/\.md$/,'').replace(/(^|\/)index$/,'')
  return {locale,route:route.replace(/\/+$/,'') || '/'}
}
export default defineConfig({
  base:'/',
  cleanUrls:true,
  head:[
    ['link',{rel:'icon',href:'/favicon.ico'}],
    ['script',{},'window.__MOOTOOL_ROUTES__='+JSON.stringify(routing).replace(/</g,'\\u003c')],
    ['script',{src:'/language-switch.js'}]
  ],
  locales:{
    root:{ label:'English',lang:'en',title:'MooTool',description:descriptions.en,themeConfig:localizedTheme('en') },
    zh:{ label:'简体中文',lang:'zh-CN',link:'/zh/',title:'MooTool',description:descriptions.zh,themeConfig:localizedTheme('zh') },
    ja:{ label:'日本語',lang:'ja-JP',link:'/ja/',title:'MooTool',description:descriptions.ja,themeConfig:localizedTheme('ja') }
  },
  themeConfig:{
    logo:{src:'/logo/logo-128.png',alt:'MooTool'},
    socialLinks:[{icon:'github',link:repo}],
    aside:true,
    search:{provider:'local',options:{translations:searchTranslations('en'),locales:{zh:{translations:searchTranslations('zh')},ja:{translations:searchTranslations('ja')}}}}
  },
  sitemap:{hostname:site},
  transformHead({pageData}) {
    const { locale,route } = pageRoute(pageData.relativePath)
    if (!routing.routes.includes(route)) return [['meta',{name:'robots',content:'noindex'}]]
    const canonical=site+prefixFor(locale)+route
    return [
      ['link',{rel:'canonical',href:canonical}],
      ...(['en','zh','ja'] as Language[]).map(lang=>['link',{rel:'alternate',hreflang:lang==='zh'?'zh-CN':lang,href:site+prefixFor(lang)+route}] as const),
      ['link',{rel:'alternate',hreflang:'x-default',href:site+route}],
      ['meta',{property:'og:type',content:'website'}],
      ['meta',{property:'og:site_name',content:'MooTool'}],
      ['meta',{property:'og:title',content:pageData.title+' | MooTool'}],
      ['meta',{property:'og:description',content:pageData.description || descriptions[locale]}],
      ['meta',{property:'og:url',content:canonical}],
      ['meta',{property:'og:image',content:site+'/logo/logo-256.png'}],
      ['meta',{name:'twitter:card',content:'summary'}]
    ]
  }
})
