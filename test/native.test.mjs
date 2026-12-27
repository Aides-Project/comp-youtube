import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readFileSync} from 'node:fs'
const read=path=>JSON.parse(readFileSync(new URL('../component/'+path+'.json',import.meta.url)))
const pages=['views/library','views/subscriptions','widgets/uploads'].map(read)
const [library,subscriptions,widget]=pages
const nodes=layout=>layout.flatMap(x=>[x,...nodes(x.children??[])])

test('explicit video preview and stale-item guards survive in the page wiring',()=>{
  const byId=Object.fromEntries(library.actions.map(x=>[x.id,x.input]))
  for(const k of ['preview','revision','visibility','duplicates'])assert.equal(byId.add[k],'$result.'+k)
  for(const k of ['playlist','video','resource'])assert.equal(byId.add[k],byId.preview[k])
  for(const operation of ['move','remove']){
    for(const k of ['item','position','version','video','playlist'])assert.equal(byId[operation][k],'$row.'+k)
    for(const k of ['revision','visibility'])assert.equal(byId[operation][k],'$data.items.'+k)
  }
  assert.deepEqual(library.dataSources.map(x=>x.operation),['playlists','items'])
  assert.equal(library.dataSources[1].input.query,'$state.query')
  assert.deepEqual(nodes(library.layout).filter(x=>x.type==='result').map(x=>x.action),['create','preview','add','move','remove'])
})
test('selected subscription displays uploads and paging codes, with no write or background grant',()=>{
  assert.deepEqual(widget.actions,[])
  assert.equal(widget.target,'subscriptions')
  assert.deepEqual(widget.configuration.required,['resource','channel'])
  assert.equal(widget.dataSources[0].input.channel,'$state.channel')
  assert.deepEqual(nodes(subscriptions.layout).filter(x=>x.itemsKey==='paging').map(x=>x.action),['own','uploads'])
  for(const page of pages){
    assert.equal(page.refresh,undefined)
    for(const control of nodes(page.layout)) assert.equal(control.reference,undefined)
  }
})
test('English and Simplified Chinese provide the same controls and revocation notice',()=>{
  const en=read('locales/en'), zh=read('locales/zh-Hans')
  assert.deepEqual(Object.keys(zh).sort(),Object.keys(en).sort())
  for(const dict of [en,zh]){
    assert.match(dict['help.access'],/security.google.com\/settings\/security\/permissions/)
    for(const page of pages)for(const [,k] of JSON.stringify(page).matchAll(/@l10n:([a-zA-Z_.]+)/g))assert.ok(dict[k],k)
  }
})

test('uploads preview shows one fictional channel across three sizes without a live source',()=>{
  const {version,variants,sample}=widget.widgetPresentation
  assert.equal(widget.size,'medium')
  assert.equal(version,1)
  assert.deepEqual(variants,{small:{maxRows:1},medium:{maxRows:3},large:{maxRows:6}})
  assert.deepEqual(Object.keys(sample),['rows'])
  assert.equal(sample.rows.length,4)
  for(const locale of ['en','zh-Hans']){
    const dict=read('locales/'+locale)
    const rows=sample.rows.map(row=>{
      assert.deepEqual(Object.keys(row).sort(),['detail','title','value'])
      return Object.fromEntries(Object.entries(row).map(([field,key])=>{
        assert.match(key,/^@l10n:widget\.uploads\.sample\.[a-z.]+$/)
        const text=dict[key.slice(6)]
        assert.ok(text.trim())
        assert.doesNotMatch(text,/https?:|\$|UC[A-Za-z0-9_-]{22}/)
        return [field,text]
      }))
    })
    assert.equal(new Set(rows.map(x=>x.detail)).size,1)
    assert.equal(new Set(rows.map(x=>x.title)).size,rows.length)
    for(const row of rows)assert.match(row.value,/\d\d:\d\d/)
  }
})
