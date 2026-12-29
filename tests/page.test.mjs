import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

const page = new URL('../site/index.html', import.meta.url)

test('visitors see the working name and game status', () => {
  assert.ok(existsSync(page), 'The Pages entry point site/index.html is missing')
  const html = readFileSync(page, 'utf8')
  assert.match(html, /<title>fishy<\/title>/)
  assert.match(html, /<h1>fishy<\/h1>/)
  assert.match(html, /A chess guessing game in progress\./)
})

test('the temporary site requests no indexing and works at any project path', () => {
  const html = readFileSync(page, 'utf8')
  assert.match(html, /name="robots" content="noindex"/)
  assert.match(html, /name="viewport" content="width=device-width, initial-scale=1"/)
  assert.doesNotMatch(html, /<script|https?:|\/fishy\/|@import|url\(/i)
  assert.doesNotMatch(html, /\b(?:src|href|srcset|poster|data)\s*=(?!"data:image\/)/i)
})

test('the browser gets a fishy icon without requesting the host site icon', () => {
  const html = readFileSync(page, 'utf8')
  assert.match(html, /<link rel="icon" href="data:image\/svg\+xml,[^"]+">/)
})
