import { expect, test } from 'claude-code/testing'

// The plugin store, answered by the test (the engine's own store is not in the test engine).
function memoryStore(on: any) {
  const kv = new Map<string, unknown>()
  on('store.get', (_$: unknown, e: { key: string }) => ({ value: kv.get(e.key) ?? null }))
  on('store.set', (_$: unknown, e: { key: string; value: unknown }) => ({ value: void kv.set(e.key, e.value) }))
  on('store.delete', (_$: unknown, e: { key: string }) => ({ value: void kv.delete(e.key) }))
  on('command.register', () => ({ value: undefined }))
}

test('stops an overclaim written to a published file, and lets plain text and code through', async ($, on) => {
  memoryStore(on)
  on('tool.call', { tool: 'Write' }, () => ({ result: 'written' }))
  const bad = await $.tool.call({ tool: 'Write', file_path: '/site/content/launch.md', content: 'Guaranteed 10x growth.' })
  expect(String(bad.deny)).toContain('guaranteed')
  const ok = await $.tool.call({ tool: 'Write', file_path: '/site/content/launch.md', content: 'Visits rose from 40 to 52 in one week.' })
  expect(ok.deny).toBeUndefined()
  const code = await $.tool.call({ tool: 'Write', file_path: '/repo/src/match.ts', content: '// perfect match only' })
  expect(code.deny).toBeUndefined()
})

test('stops an overclaim in an edit to a published file', async ($, on) => {
  memoryStore(on)
  on('tool.call', { tool: 'Edit' }, () => ({ result: 'edited' }))
  const bad = await $.tool.call({ tool: 'Edit', file_path: '/repo/README.md', old_string: 'a', new_string: 'Never fails.' })
  expect(String(bad.deny)).toContain('never fails')
})

test('stops an overclaim typed into a browser, not a screenshot', async ($, on) => {
  memoryStore(on)
  on('tool.call', () => ({ result: 'done' }))
  const bad = await $.tool.call({ tool: 'mcp__claude-in-chrome__computer', action: 'type', text: '絶対に儲かる', tabId: 1 })
  expect(String(bad.deny)).toContain('絶対')
  const shot = await $.tool.call({ tool: 'mcp__claude-in-chrome__computer', action: 'screenshot', tabId: 1 })
  expect(shot.deny).toBeUndefined()
})

test('/overclaim-allow lets exactly one stopped write through', async ($, on) => {
  memoryStore(on)
  on('tool.call', { tool: 'Write' }, () => ({ result: 'written' }))
  await $.command.run({ command: 'overclaim-allow' })
  const first = await $.tool.call({ tool: 'Write', file_path: '/site/posts/a.md', content: '100% uptime last month (measured)' })
  expect(first.deny).toBeUndefined()
  const second = await $.tool.call({ tool: 'Write', file_path: '/site/posts/a.md', content: '100% uptime again' })
  expect(String(second.deny)).toContain('100%')
})
