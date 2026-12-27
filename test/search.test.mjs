import {test} from 'node:test'
import assert from 'node:assert/strict'
import connector from '../component/connectors/youtubepublic.json' with {type:'json'}
import page from '../component/views/search.json' with {type:'json'}

test('public search has one dedicated View-only account read and no user-selected destination', () => {
  assert.deepEqual(connector.connections, [{id:'youtubepublic',origin:'https://youtube.googleapis.com'}])
  assert.equal(connector.operations.length, 1)
  const [read] = connector.operations
  assert.equal(read.connection, 'youtubepublic')
  assert.equal(read.id, 'search')
  assert.deepEqual(read.execution, {adapter:'host',version:1,capability:'service',action:'read',profile:{id:read.connection}})
  assert.deepEqual(read.effects, ['read','outbound'])
  assert.deepEqual(read.availability, ['view'])
  assert.equal(read.input.additionalProperties, false)
  assert.deepEqual(read.input.required, ['query'])
  assert.deepEqual(read.input.properties, {
    query:{type:'string',minLength:1,maxLength:160},
    pageToken:{type:'string',minLength:1,maxLength:512}
  })
})

test('search does no automatic work and only advances using the last receipt', () => {
  assert.deepEqual(page.dataSources, [])
  assert.equal(page.chat, undefined)
  assert.deepEqual(page.state, {query:''})
  assert.deepEqual(page.actions.map(({id,operation,input}) => ({id,operation,input})), [
    {id:'search',operation:'search',input:{query:'$state.query'}},
    {id:'next',operation:'search',input:{query:'$state.query',pageToken:'$result.nextPageToken'}}
  ])
  const buttons = page.layout.flatMap(control => control.children ?? []).filter(c => c.type === 'button')
  assert.deepEqual(buttons.map(c => c.action), ['search', 'next'])
  assert.equal(page.layout.find(c => c.type === 'search').action,'search')
  for (const field of ['help','terms','privacy']) {
    assert(page.layout.some(c => c.type === 'text' && c.text === '@l10n:search.' + field))
  }
})

test('every page distinguishes empty results from refusal and offers original links without media', () => {
  const output = connector.operations[0].output
  const {items,summary} = output.properties
  assert.equal(items.maxItems,10)
  assert.deepEqual(Object.keys(items.items.properties).sort(), ['channelId','channelTitle','publishedAt','title','url','videoId'])
  for (const shape of [output,items.items,summary.items]) assert.equal(shape.additionalProperties, false)
  for (const value of ['empty','restricted','rateLimited','offline','timeout','invalidPage','unavailable']) {
    assert(summary.items.properties.status.enum.includes(value))
  }
  for (const action of page.actions) {
    const results = page.layout.filter(c => c.type === 'result' && c.action === action.id)
    assert.deepEqual(results.map(c => c.itemsKey), ['summary','items'])
    assert.deepEqual(results[0].fields, ['status','retryAfter'])
    assert.deepEqual(results[1].fields, ['title','channelTitle','publishedAt','videoId','url'])
    assert.equal(results[1].columns.url.format,'lines')
    assert.equal(results[1].columns.publishedAt.timeZone,'local')
  }
})

test('public search explains operator review without soliciting personal credentials', async () => {
  for (const [locale, warning, recovery] of [
    ['en', /Do not enter personal API keys/, /ask the operator/],
    ['zh-Hans', /请勿输入个人 API 密钥/, /联系运营方/]
  ]) {
    const {default:messages} = await import(`../component/locales/${locale}.json`, {with:{type:'json'}})
    assert.match(messages['search.help'], warning)
    assert.match(messages['search.recovery'], recovery)
  }
})
