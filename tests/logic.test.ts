import { expect, test } from 'claude-code/testing'
import { DEFAULT_WORDS, DEFAULT_PATHS, list, isPublished, findOverclaims, typedText } from '../hooks/logic.js'

test('finds overclaims in English and Japanese, case-insensitively', () => {
  expect(findOverclaims('A Guaranteed result with zero risk.', DEFAULT_WORDS).length).toBe(3)
  expect(findOverclaims('取りこぼしゼロ。完全に自動化。', DEFAULT_WORDS).length).toBe(2)
})

test('lets measured, plain writing through', () => {
  expect(findOverclaims('19 of 20 invoices matched in one run on sample data.', DEFAULT_WORDS)).toEqual([])
  expect(findOverclaims('野菜室で7〜10日がめやす（農林水産省）', DEFAULT_WORDS)).toEqual([])
})

test('checks published writing only', () => {
  expect(isPublished('C:\\site\\content\\post.md', DEFAULT_PATHS)).toBe(true)
  expect(isPublished('/repo/public/index.html', DEFAULT_PATHS)).toBe(true)
  expect(isPublished('/repo/public/js/app.js', DEFAULT_PATHS)).toBe(false)
  expect(isPublished('/repo/src/parser.ts', DEFAULT_PATHS)).toBe(false)
})

test('settings replace the defaults, and empty settings keep them', () => {
  expect(list('  ', DEFAULT_WORDS)).toBe(DEFAULT_WORDS)
  expect(list('best ever, #1', DEFAULT_WORDS)).toEqual(['best ever', '#1'])
  expect(isPublished('/r/docs/drafts/weekly-pack/x/pack.json', list('/docs/drafts/', DEFAULT_PATHS))).toBe(true)
})

test('reads only text that a browser tool types or pastes', () => {
  expect(typedText('mcp__claude-in-chrome__computer', { action: 'type', text: 'hi' })).toBe('hi')
  expect(typedText('mcp__claude-in-chrome__computer', { action: 'screenshot' })).toBe('')
  expect(typedText('mcp__Claude_Browser__javascript_tool', { text: 'document.title' })).toBe('')
  expect(typedText('mcp__Claude_Browser__javascript_tool', { text: "document.execCommand('insertText', false, 'x')" })).not.toBe('')
})
