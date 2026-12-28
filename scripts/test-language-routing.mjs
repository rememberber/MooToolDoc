import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFile } from 'node:fs/promises'
import { runInNewContext } from 'node:vm'

const source=await readFile(new URL('../docs/public/language-switch.js',import.meta.url),'utf8')
const routes=JSON.parse(await readFile(new URL('../docs/.vitepress/data/routes.json',import.meta.url),'utf8'))
const site='https://mootool.luoboduner.com'
function run(path, language, preference, target, defaultPrevented=false) {
  const current=new URL(path,site), storage=new Map(preference?[['mootool:preferred-locale',preference]]:[])
  const actions=[];let listener
  const context={
    window:{__MOOTOOL_ROUTES__:routes},navigator:{languages:[language],language},
    location:{origin:site,pathname:current.pathname,search:current.search,hash:current.hash,href:current.href,
      replace:x=>actions.push(['replace',x]),assign:x=>actions.push(['assign',x])},
    document:{addEventListener:(name,callback)=>{if(name==='click') listener=callback}},
    localStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)},
    URL,Set,decodeURIComponent
  }
  runInNewContext(source,context)
  if(target)listener({target:{closest:()=>({href:new URL(target,site).href})},defaultPrevented,preventDefault:()=>{}})
  return {actions,preference:storage.get('mootool:preferred-locale')}
}
test('auto-language only redirects routes with real translations; preserves query and stable aliases',()=>{
  assert.deepEqual(run('/overview?source=test#install-and-update-safely','zh-CN').actions,[['replace','/zh/overview?source=test#install']])
  assert.deepEqual(run('/overview#install','ja-JP').actions,[['replace','/ja/overview#install']])
  assert.deepEqual(run('/api-examples','zh-CN').actions,[])
  assert.deepEqual(run('/unknown.html','ja-JP').actions,[])
})
test('explicit language wins; translated historic anchors normalize without switching locale',()=>{
  assert.deepEqual(run('/ja/overview','zh-CN').actions,[])
  assert.deepEqual(run('/zh/overview#'+encodeURIComponent('安装与安全更新'),'en-US').actions,[['replace','/zh/overview#install']])
  assert.deepEqual(run('/overview','ja-JP','en').actions,[])
})
test('manual selection persists even if theme router has already prevented default',()=>{
  const selection=run('/zh/overview','zh-CN',undefined,'/overview',true)
  assert.equal(selection.preference,'en')
  assert.deepEqual(run('/overview','zh-CN',selection.preference).actions,[])
  const manual=run('/ja/guide/install#update','ja-JP',undefined,'/zh/guide/install',true)
  assert.equal(manual.preference,'zh')
  assert.deepEqual(manual.actions,[['assign','/zh/guide/install#update']])
})
