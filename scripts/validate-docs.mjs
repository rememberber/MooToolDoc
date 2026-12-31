import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = async file => fs.readFile(path.join(root,file),'utf8')
const registry = JSON.parse(await read('docs/.vitepress/data/releases.json'))
const routing = JSON.parse(await read('docs/.vitepress/data/routes.json'))
const site = 'https://mootool.luoboduner.com'
assert.equal(registry.repository,'https://github.com/rememberber/MooTool')
assert.deepEqual(routing.locales,['en','zh','ja'])
assert.deepEqual(registry.editions.filter(e=>e.channel==='stable').map(e=>e.id),['electron','tauri','cpui','flutter','classic','native','compose','fx'])
const names=new Set(),tags=new Set()
for(const edition of registry.editions){
  assert.match(edition.id,/^[a-z]+$/); assert(!names.has(edition.id)); names.add(edition.id)
  assert(['stable','preview','development'].includes(edition.channel))
  assert.match(edition.version,/^\d+\.\d+\.\d+(?:-SNAPSHOT)?$/)
  assert.match(edition.sourcePath,/^(?:next(?:-[a-z-]+)?)?$/)
  if(edition.channel==='development'){assert(!edition.tag);assert.equal(edition.downloads.length,0);continue}
  const expected=(edition.id==='classic'?'v':edition.id==='native'?'next-macos-native-v':'next-'+edition.id+'-v')+edition.version
  assert.equal(edition.tag,expected);assert(!tags.has(edition.tag));tags.add(edition.tag)
  assert(edition.downloads.length>0)
  const files=new Set()
  for(const asset of edition.downloads){
    assert(['macos','windows','linux'].includes(asset.platform));assert(['arm64','x64','universal'].includes(asset.arch))
    assert(['DMG','EXE','Portable','Portable ZIP','Portable TAR.GZ','MSI','DEB','RPM','AppImage'].includes(asset.kind))
    assert.match(asset.file,/^[a-zA-Z0-9._-]+$/);assert(asset.file.includes('-'+edition.version+'-'))
    assert(!files.has(asset.file));files.add(asset.file)
    const portableZip = asset.platform==='windows' && asset.arch==='x64' && asset.kind==='Portable ZIP' && ((edition.id==='cpui' && asset.file===`mootool-next-cpui-${edition.version}-windows-x64-portable.zip`) || (edition.id==='flutter' && asset.file===`MooTool-Next-Flutter-${edition.version}-win-x64-portable.zip`))
    const fxArchive = edition.id==='fx' && asset.arch==='x64' && ((asset.platform==='windows' && asset.kind==='Portable ZIP' && asset.file===`MooTool-Next-FX-${edition.version}-windows-x64.zip`) || (asset.platform==='linux' && asset.kind==='Portable TAR.GZ' && asset.file===`MooTool-Next-FX-${edition.version}-linux-x64.tar.gz`))
    assert(portableZip || fxArchive || (!/\.sig$|\.zip$|\.tar\.gz$/.test(asset.file) && !['Portable ZIP','Portable TAR.GZ'].includes(asset.kind)),'Installer list must not contain updater archives or signatures')
  }
}
assert.equal(names.size,8)
const platforms = id => registry.editions.find(e=>e.id===id).downloads.map(a=>a.platform+'/'+a.arch)
assert.deepEqual(platforms('compose'),['macos/arm64','windows/x64','linux/x64'])
assert.deepEqual(platforms('fx'),['macos/arm64','macos/x64','windows/x64','linux/x64'])
const prefix = lang => lang==='en'?'':'/'+lang
const markdown = (lang, route) => 'docs'+prefix(lang)+(route==='/'?'/index':route)+'.md'
const anchorsByRoute = new Map()
for(const route of routing.routes){
  const localeAnchors=[]
  for(const lang of routing.locales){
    const file=markdown(lang,route)
    const content=await read(file)
    assert(content.startsWith('---\ntitle:')||content.startsWith('---\nlayout:'),`Missing page metadata: ${file}`)
    const anchors=Array.from(content.matchAll(/\{#([a-z0-9-]+)\}/g),m=>m[1])
    assert.equal(new Set(anchors).size,anchors.length,`Duplicate anchor in ${file}`)
    localeAnchors.push(anchors)
    if(route==='/'){
      assert(content.includes('<EditionChooser />')&&content.includes('<GuideGrid />'))
      const actions=[...content.matchAll(/^      text: (.+)$/gm)].map(m=>JSON.parse(m[1]))
      assert.equal(actions.length,2);assert(actions.every(x=>typeof x==='string'&&x.length<80))
      assert(!content.includes('@include'))
    }
  }
  assert.deepEqual(localeAnchors[0],localeAnchors[1],`Chinese anchors differ: ${route}`)
  assert.deepEqual(localeAnchors[0],localeAnchors[2],`Japanese anchors differ: ${route}`)
  anchorsByRoute.set(route,new Set(localeAnchors[0]))
}
assert.equal(new Set(routing.routes).size,routing.routes.length)
for(const [route,aliases] of Object.entries(routing.anchorAliases)){
  assert(anchorsByRoute.has(route));for(const target of Object.values(aliases)) assert(anchorsByRoute.get(route).has(target),`Unknown anchor mapping: ${route}#${target}`)
}
const screenshots = ['electron-json','tauri-json','tauri-notes']
for(const name of screenshots)for(const size of [640,1200]){
  const info=await fs.stat(path.join(root,`docs/public/gallery/${name}-${size}.jpg`))
  assert(info.size<150_000,`Gallery thumbnail too large: ${name}-${size}`)
}
console.log(`Validated ${names.size} editions, ${tags.size} public release tags, ${routing.routes.length*3} locale sources and 6 gallery images.`)
if(process.argv.includes('--verify-public')){
  for (const edition of registry.editions.filter(e=>e.tag)){
    const endpoint=`https://api.github.com/repos/rememberber/MooTool/releases/tags/${edition.tag}`
    let release
    for(let attempt=0;attempt<3;attempt++){
      try{
        const response=await fetch(endpoint,{headers:{Accept:'application/vnd.github+json',...(process.env.GITHUB_TOKEN?{Authorization:`Bearer ${process.env.GITHUB_TOKEN}`}:{})},signal:AbortSignal.timeout(15000)})
        assert(response.ok,`GitHub release lookup failed: ${response.status} ${edition.tag}`)
        release=await response.json(); break
      }catch(error){if(attempt===2)throw error;await new Promise(resolve=>setTimeout(resolve,500*(attempt+1)))}
    }
    assert.equal(release.tag_name,edition.tag);assert.equal(release.draft,false)
    assert.equal(release.prerelease,edition.channel==='preview')
    const remote=new Set(release.assets.map(asset=>asset.name))
    for(const asset of edition.downloads) assert(remote.has(asset.file),`Missing published asset: ${asset.file}`)
    console.log(`Verified published release and ${edition.downloads.length} exact assets: ${edition.tag}`)
  }
}
if(process.argv.includes('--dist')){
  const dist=path.join(root,'docs/.vitepress/dist')
  const pages=new Map()
  for(const lang of routing.locales)for(const route of routing.routes){
    const key=prefix(lang)+route
    const filename=path.join(dist,key.endsWith('/')?key+'index.html':key+'.html')
    const html=await fs.readFile(filename,'utf8')
    assert(html.includes(`rel="canonical" href="${site+key}"`),`Canonical mismatch: ${key}`)
    for(const hreflang of ['en','zh-CN','ja','x-default']) assert(html.includes(`hreflang="${hreflang}"`),`Missing hreflang on ${key}`)
    assert(html.includes('property="og:title"')&&html.includes('name="description"'),`Missing SEO metadata: ${key}`)
    for(const anchor of anchorsByRoute.get(route)) assert(html.includes(`id="${anchor}"`),`Missing built anchor: ${key}#${anchor}`)
    assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,`Expected exactly one H1: ${key}`)
    pages.set(key,html)
  }
  const decode = x => x.replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"')
  let internal=0
  for(const [route,html] of pages){
    const links=[...html.matchAll(/\b(?:href|src)="([^"]+)"/g)].map(m=>decode(m[1]))
    for(const value of links){
      if(!value||value.startsWith('data:')||value.startsWith('mailto:')||value.startsWith('javascript:'))continue
      const url=new URL(value,site+route)
      if(url.origin!==site)continue
      const pathname=decodeURIComponent(url.pathname).replace(/\.html$/,'').replace(/\/index$/,'/')
      const target=pages.get(pathname)
      if(target){
        if(url.hash&&url.hash!=='#') {
          const id=decodeURIComponent(url.hash.slice(1))
          assert(target.includes(`id="${id}"`)||target.includes(`name="${id}"`),`Broken built anchor: ${route} → ${value}`)
        }
        internal++;continue
      }
      const asset=path.join(dist,url.pathname)
      try{await fs.access(asset);internal++}catch{throw Error(`Broken local asset/link: ${route} → ${value}`)}
    }
  }
  const sitemap=await fs.readFile(path.join(dist,'sitemap.xml'),'utf8')
  assert(sitemap.includes(site+'/zh/guide/install'))
  assert((await fs.readFile(path.join(dist,'robots.txt'),'utf8')).includes(site+'/sitemap.xml'))
  for(const lang of routing.locales){
    const html=pages.get(prefix(lang)+'/overview')
    for(const edition of registry.editions.filter(e=>e.channel==='stable'))for(const asset of edition.downloads)
      assert(html.includes('/releases/download/'+edition.tag+'/'+encodeURIComponent(asset.file)),`Asset link missing: ${lang} ${asset.file}`)
  }
  console.log(`Validated ${pages.size} generated pages, ${internal} internal links/assets, SEO, stable anchors, release URLs and sitemap.`)
}
