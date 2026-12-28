import {defineConfig} from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
    base: '/',
    head: [
        ['link', {rel: 'icon', href: '/favicon.ico'}],
        ['script', {src: '/language-switch.js'}]
    ],
    locales: {
        root: {
            label: 'English',
            lang: 'en',
            title: 'MooTool',
            description: 'Handy desktop toolset for developers',
            themeConfig: {
                siteTitle: 'MooTool',
                nav: [
                    {text: 'Home', link: '/'},
                    {text: 'Docs', link: '/overview'},
                    {text: 'Changelog', link: 'https://github.com/rememberber/MooTool/releases'}
                ],
                sidebar: [
                    {
                        text: 'The Handiest All-in-One Toolbox',
                        items: [
                            {text: 'Overview', link: '/overview'},
                            {text: 'Classic Feature Map', link: '/function-map'}
                        ]
                    }
                ],
                returnToTopLabel: 'Back to top',
                footer: {
                    message: 'Desktop product license: see the MooTool source repository.',
                    copyright: 'Copyright © 2024-present RememBerBer'
                }
            }
        },
        zh: {
            label: '简体中文',
            lang: 'zh-CN',
            link: '/zh/',
            title: 'MooTool',
            description: '开发者常备桌面小工具',
            themeConfig: {
                siteTitle: 'MooTool',
                nav: [
                    {text: '首页', link: '/zh/'},
                    {text: '文档', link: '/zh/overview'},
                    {text: '更新日志', link: 'https://github.com/rememberber/MooTool/releases'}
                ],
                sidebar: [
                    {
                        text: '最趁手的All-in-One工具箱',
                        items: [
                            {text: '版本概览', link: '/zh/overview'},
                            {text: 'Classic 功能地图', link: '/zh/function-map'}
                        ]
                    }
                ],
                returnToTopLabel: '返回顶部',
                footer: {
                    message: '桌面产品许可见 MooTool 源码仓库。',
                    copyright: 'Copyright © 2024-present RememBerBer'
                }
            }
        },
        ja: {
            label: '日本語',
            lang: 'ja',
            link: '/ja/',
            title: 'MooTool',
            description: '開発者向けデスクトップツールセット',
            themeConfig: {
                siteTitle: 'MooTool',
                nav: [
                    {text: 'ホーム', link: '/ja/'},
                    {text: 'ドキュメント', link: '/ja/overview'},
                    {text: '更新履歴', link: 'https://github.com/rememberber/MooTool/releases'}
                ],
                sidebar: [
                    {
                        text: '最も便利なオールインワンツールボックス',
                        items: [
                            {text: '概要', link: '/ja/overview'},
                            {text: 'Classic 機能マップ', link: '/ja/function-map'}
                        ]
                    }
                ],
                returnToTopLabel: 'トップに戻る',
                footer: {
                    message: 'デスクトップ製品のライセンスは MooTool ソースリポジトリを参照。',
                    copyright: 'Copyright © 2024-present RememBerBer'
                }
            }
        }
    },
    themeConfig: {
        logo: '/logo/logo-128.png',
        socialLinks: [
            {icon: 'github', link: 'https://github.com/rememberber/MooTool'}
        ],
        aside: 'left'
    }
})
