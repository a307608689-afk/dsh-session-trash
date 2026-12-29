import test from 'node:test'
import assert from 'node:assert/strict'
import { restoreMembership } from '../lib/workspace.mjs'

const entry = { workspaceId: 'a', sessionId: 'restored', order: 1 }

test('恢复时保留宿主已经登记的位置，反复执行不产生重复 ID', () => {
  const a = { sessionIds: ['first', 'second', 'restored'] }
  assert.equal(restoreMembership({ a }, entry), true)
  assert.deepEqual(a.sessionIds, ['first', 'second', 'restored'])
})

test('正常恢复按原位置插入，越界或未记录位置时追加', () => {
  for (const order of [1, -1, 9]) {
    const a = { sessionIds: ['first', 'second'] }
    assert.equal(restoreMembership({ a }, { ...entry, order }), true)
    assert.equal(restoreMembership({ a }, entry), true)
    assert.deepEqual(a.sessionIds, order === 1 ? ['first', 'restored', 'second'] : ['first', 'second', 'restored'])
  }
})

test('已在其他工作区或同一清单重复时拒绝恢复，原名单不变', () => {
  for (const [a, b] of [[[], ['restored']], [['restored'], ['restored']], [['restored', 'restored'], []]]) {
    const workspaces = { a: { sessionIds: a }, b: { sessionIds: b } }
    const before = structuredClone(workspaces)
    assert.equal(restoreMembership(workspaces, entry), false)
    assert.deepEqual(workspaces, before)
  }
})
