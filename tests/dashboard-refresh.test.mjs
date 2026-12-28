// Run with node --test tests/dashboard-refresh.test.mjs, no npm dependencies.
// Exercise the actual hook and timer with fake React lifecycle and network.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

test('wall refresh, retries, shared reads, live updates and reconnects', async () => {
  const code = readFileSync(new URL('../src/lib/db.js', import.meta.url), 'utf8')
    .replace(/^import .*$/gm, '').replace(/^export /gm, '')
  const handlers = {}, live = {}, reads = [], displayed = [], cleanups = []
  let stamps = { jokes: 'a', chores: 'c' }, offline = false, calls = 0
  const browser = {
    visibilityState: 'visible',
    addEventListener(name, cb) { handlers[name] = cb },
  }
  const ctx = {
    document: browser, window: browser,
    setInterval(fn, ms) { assert.equal(ms, 30000); handlers.tick = fn },
    useRef: current => ({ current }), useCallback: fn => fn,
    useEffect: fn => cleanups.push(fn()),
    useState: initial => [initial, value => { if (Array.isArray(value)) displayed.push(value) }],
    writeCache() {}, reportDb() {}, isOutage: () => true,
    isSupabaseConfigured: true,
    supabase: {
      async rpc(name) {
        assert.equal(name, 'dashboard_versions_v1')
        calls++
        if (!stamps) throw Error('RPC down')
        return { data: stamps }
      },
      channel() { return { on(_, { table }, fn) { live[table] = fn; return this }, subscribe() { return this } } },
      removeChannel() {},
      from(table) {
        return { select(fields) {
          return { order() { return this }, then(resolve) {
            reads.push([table, fields])
            resolve(offline ? { error: true } : { data: [table] })
          } }
        } }
      },
    },
  }
  vm.runInNewContext(code, ctx)
  const settle = () => new Promise(resolve => setImmediate(resolve))
  async function tick(n) {
    reads.length = 0
    await handlers.tick()
    await settle()
    assert.equal(reads.length, n)
  }
  const first = ctx.useFamilyTable('jokes')
  ctx.useFamilyTable('jokes')
  ctx.useFamilyTable('jokes', { select: 'id' })
  ctx.useFamilyTable('chores')
  await settle()
  assert.equal(displayed.length, 4)
  await tick(3)
  assert.equal(displayed.length, 8)
  await tick(0)
  stamps.jokes = 'b'
  await tick(2)
  assert.ok(reads.every(([t]) => t === 'jokes'))
  offline = true
  stamps.chores = 'd'
  const before = displayed.length
  await tick(1)
  assert.equal(displayed.length, before)
  offline = false
  await tick(1)
  await tick(0)
  live.jokes()
  await settle()
  assert.equal(reads.length, 2)
  await first.reload()
  assert.equal(reads.length, 3)
  stamps = null
  await tick(3)
  browser.visibilityState = 'hidden'
  const prior = calls
  await tick(0)
  assert.equal(calls, prior)
  browser.visibilityState = 'visible'
  handlers.visibilitychange()
  await settle()
  assert.equal(reads.length, 3)
  handlers.online()
  await settle()
  assert.equal(reads.length, 6)
  cleanups.forEach(fn => fn())
  await tick(0)
})
