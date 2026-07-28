(function () {
    'use strict'

    const storageKey = 'mootool:preferred-locale'
    const supportedLocales = new Set(['en', 'zh', 'ja'])
    const localePathPattern = /^\/(zh|ja)(?=\/|$)/

    function getPathLocale(pathname) {
        return pathname.match(localePathPattern)?.[1] || 'en'
    }

    function getBrowserLocale() {
        const languages = navigator.languages?.length
            ? navigator.languages
            : [navigator.language]

        for (const language of languages) {
            const locale = language?.toLowerCase().split('-')[0]
            if (supportedLocales.has(locale)) {
                return locale
            }
        }

        return 'en'
    }

    function getSavedLocale() {
        try {
            const locale = localStorage.getItem(storageKey)
            return supportedLocales.has(locale) ? locale : null
        } catch {
            return null
        }
    }

    function saveLocale(locale) {
        try {
            localStorage.setItem(storageKey, locale)
        } catch {
            // Language detection still works when browser storage is unavailable.
        }
    }

    function getLocalizedPath(pathname, locale) {
        const contentPath = pathname.replace(localePathPattern, '') || '/'

        if (locale === 'en') {
            return contentPath
        }

        return contentPath === '/' ? `/${locale}/` : `/${locale}${contentPath}`
    }

    document.addEventListener('click', function (event) {
        const link = event.target?.closest?.(
            '.VPNavBarTranslations a, ' +
            '.VPNavBarExtra .group.translations a, ' +
            '.VPNavScreenTranslations a'
        )

        if (!link) {
            return
        }

        const url = new URL(link.href, window.location.href)
        if (url.origin === window.location.origin) {
            saveLocale(getPathLocale(url.pathname))
        }
    })

    // Non-English URLs are explicit choices, so only auto-localize the
    // default-language route. A saved manual choice takes precedence over the
    // browser language on future visits.
    if (getPathLocale(window.location.pathname) !== 'en') {
        return
    }

    const preferredLocale = getSavedLocale() || getBrowserLocale()
    const localizedPath = getLocalizedPath(
        window.location.pathname,
        preferredLocale
    )

    if (localizedPath !== window.location.pathname) {
        window.location.replace(
            localizedPath + window.location.search + window.location.hash
        )
    }
})()
