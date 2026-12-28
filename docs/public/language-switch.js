;(function () {
  'use strict'
  const data = window.__MOOTOOL_ROUTES__
  if (!data || !Array.isArray(data.routes)) return
  const known = new Set(data.routes)
  const locales = new Set(data.locales)
  const key = 'mootool:preferred-locale'
  const prefix = /^\/(zh|ja)(?=\/|$)/
  function routeOf(pathname) {
    const match = pathname.match(prefix)
    const locale = match?.[1] ?? 'en'
    let route = pathname.replace(prefix, '').replace(/\/index\.html$/, '/').replace(/\.html$/, '')
    route = route.replace(/\/+$/, '') || '/'
    return { locale, route }
  }
  function pathFor(route, locale) {
    return locale === 'en' ? route : '/' + locale + (route === '/' ? '/' : route)
  }
  function browserLocale() {
    for (const language of navigator.languages ?? [navigator.language]) {
      const candidate = String(language).toLowerCase().split('-')[0]
      if (locales.has(candidate)) return candidate
    }
    return 'en'
  }
  function savedLocale() {
    try { const candidate = localStorage.getItem(key); return locales.has(candidate) ? candidate : null }
    catch { return null }
  }
  function stableHash(route, hash) {
    if (!hash) return ''
    try {
      const id = decodeURIComponent(hash.slice(1)).normalize('NFC')
      const aliases = data.anchorAliases?.[route] ?? {}
      const mapped = Object.entries(aliases).find(([from]) => from.normalize('NFC') === id)?.[1]
      return mapped ? '#' + mapped : hash
    } catch { return hash }
  }
  document.addEventListener('click', event => {
    const link = event.target?.closest?.('.VPNavBarTranslations a, .VPNavBarExtra .group.translations a, .VPNavScreenTranslations a')
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    const url = new URL(link.href, location.href)
    const target = routeOf(url.pathname)
    if (url.origin !== location.origin || !known.has(target.route)) return
    try { localStorage.setItem(key, target.locale) } catch { /* storage optional */ }
    const current = routeOf(location.pathname)
    if (current.route === target.route && location.hash) {
      event.preventDefault()
      location.assign(pathFor(target.route, target.locale) + location.search + stableHash(current.route, location.hash))
    }
  }, true)
  const current = routeOf(location.pathname)
  // Unknown routes should show the real 404 rather than being automatically
  // redirected to another nonexistent locale. Explicit non-English paths win.
  if (!known.has(current.route)) return
  const preferred = current.locale === 'en' ? (savedLocale() ?? browserLocale()) : current.locale
  const hash = stableHash(current.route, location.hash)
  if (preferred !== current.locale || hash !== location.hash) {
    location.replace(pathFor(current.route, preferred) + location.search + hash)
  }
})()
