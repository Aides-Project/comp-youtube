import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import manifest from '../component/component.json' with {type:'json'}
import connector from '../component/connectors/youtube.json' with {type:'json'}

test('YouTube credentials and dependencies stay separate', () => {
  assert.equal(manifest.minAidesVersion, '0.8.6')
  assert.deepEqual(connector.connections, [{id:'youtube',origin:'https://youtube.googleapis.com'}])
  assert.deepEqual(manifest.views.map(view=>view.requires), [['connector:youtubepublic'],['connector:youtube'],['connector:youtube']])
  assert.equal(manifest.skills[0].requires, undefined)
  const skill=readFileSync(new URL('../component/skills/youtube/SKILL.md',import.meta.url),'utf8')
  for (const word of ['visibility','duplicates','order','Never retry automatically','把选中的三节课加入复习列表']) assert.ok(skill.includes(word))
})

test('Only the selected channel is exposed and writes stay in the native view', () => {
  const actions={subscriptions:'read',uploads:'read',playlists:'read',items:'read',preview:'read',create:'create',add:'create',move:'update',remove:'delete'}
  assert.deepEqual(connector.operations.map(x=>x.id),Object.keys(actions))
  for(const op of connector.operations){
    assert.deepEqual(op.resources,['channel'])
    assert.deepEqual(op.effects,[actions[op.id],'outbound'])
    assert.deepEqual(op.availability, op.id==='uploads'?['view','widget']:['view'])
    assert.deepEqual(op.execution,{adapter:'host',version:1,capability:'service',action:actions[op.id],profile:{id:'youtube'}})
    assert.equal(op.input.properties.resource.format,'resource')
    assert.equal(op.output.additionalProperties,false)
    assert.equal(op.input.additionalProperties,false)
    if(['move','remove'].includes(op.id))for(const key of ['item','version','position','playlist','video','revision','visibility'])assert.ok(op.input.required.includes(key))
    if(op.id==='create')assert.deepEqual(op.input.required,['resource','title'])
    if(op.id==='add')for(const key of ['preview','duplicates','visibility','revision'])assert.ok(op.input.required.includes(key))
  }
})
