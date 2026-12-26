import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import manifest from '../component/component.json' with {type:'json'}
import en from '../component/locales/en.json' with {type:'json'}
import zh from '../component/locales/zh-Hans.json' with {type:'json'}

const [skill] = manifest.skills
const read = path => readFileSync(new URL('../component/' + path, import.meta.url), 'utf8')
const guide = read(skill.entry)

test('planning works without an account, optional dependencies or an Agent route', () => {
  assert.equal(skill.id, 'youtube')
  assert.equal(skill.requires, undefined)
  assert.equal(skill.optionalRequires, undefined)
  assert.equal(manifest.configuration, undefined)
  for (const entry of manifest.connectors) {
    for (const operation of JSON.parse(read(entry.entry)).operations) {
      assert.ok(operation.availability.every(kind => ['view', 'widget'].includes(kind)))
    }
  }
  assert.ok(guide.includes('description: ' + skill.description + '\n'))
  assert.match(guide, /Never call a tool, script, browser or connector/)
  assert.match(guide, /Never request, quote or process credentials, private links, exports, API results or transcripts/)
  assert.match(guide, /only a count, use numbered placeholders/)
  assert.match(guide, /If neither lessons nor a count are known, ask/)
  assert.match(guide, /If unspecified, mark it undecided/)
})

test('both guides preserve repeated lessons and source numbers when moving Basics first', () => {
  const examples = Array.from(guide.matchAll(/^(\d+)\. \[ \] #(\d+) (.+)$/gm), m => m.slice(1))
  for (const [index, labels] of [['Practice','Basics','Practice'],['练习','基础','练习']].entries()) {
    const expected = [2,1,3].map((n,i) => [String(i+1), String(n), labels[n-1]])
    assert.deepEqual(examples.slice(index*3,index*3+3),expected)
    assert.ok(skill.examples[index].includes(labels.join(index ? '、' : ', ')))
  }
  assert.match(guide, /#1 and #3 .*Nothing changed on YouTube/)
  assert.match(guide, /#1 和 #3 .*未修改 YouTube/)
})

test('service approval is visible even before a binding and empty or failed pages lead back to Chat', () => {
  assert.equal(en['component.description'],manifest.description)
  assert.equal(en['skill.youtube.description'],skill.description)
  for (const [dict,pending,independent] of [[en,/pending approval/,/No YouTube connection/],[zh,/待审批/,/无需连接 YouTube/]]) {
    assert.match(dict['component.description'],pending)
    assert.match(dict['skill.youtube.description'],independent)
    for (const group of ['connectors','views','widgets']) {
      for (const entry of manifest[group]) {
        const key = group.slice(0,-1) + '.' + entry.id + '.name'
        assert.equal(en[key],entry.name)
        assert.match(dict[key],pending)
        if (group === 'connectors') continue
        const page = JSON.parse(read(entry.entry))
        assert.equal(page.title,'@l10n:'+key)
        for (const state of [page.emptyState,page.errorState]) {
          const message = dict[state.replace(/^@l10n:/,'')]
          assert.ok(message.includes(dict['skill.youtube.name']))
        }
      }
    }
  }
})
