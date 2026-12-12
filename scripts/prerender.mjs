// Runs after `vite build`. Renders the React app to static HTML so search engines and
// AI crawlers (which often don't run JavaScript) see the full page, then writes the
// JSON-LD structured data and llms.txt generated from src/content.
import { execFileSync } from 'node:child_process'
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')
const ssrOut = resolve(root, 'node_modules/.prerender')

execFileSync(
  process.execPath,
  [
    resolve(root, 'node_modules/vite/bin/vite.js'),
    'build',
    '--ssr',
    'src/entry-server.tsx',
    '--outDir',
    ssrOut,
    '--emptyOutDir',
    '--logLevel',
    'warn',
  ],
  { cwd: root, stdio: 'inherit' }
)

const { renderApp, structuredDataJson, llmsTxt } = await import(
  pathToFileURL(resolve(ssrOut, 'entry-server.js')).href
)

const indexPath = resolve(dist, 'index.html')
const template = readFileSync(indexPath, 'utf8')

const ROOT_MARKER = '<div id="root"></div>'
const HEAD_MARKER = '</head>'

if (!template.includes(ROOT_MARKER) || !template.includes(HEAD_MARKER)) {
  throw new Error('prerender: dist/index.html is missing the root or head marker')
}

const html = template
  .replace(ROOT_MARKER, `<div id="root">${renderApp()}</div>`)
  .replace(
    HEAD_MARKER,
    `  <script type="application/ld+json">${structuredDataJson()}</script>\n  ${HEAD_MARKER}`
  )

writeFileSync(indexPath, html)
writeFileSync(resolve(dist, 'llms.txt'), llmsTxt())
rmSync(ssrOut, { recursive: true, force: true })

console.log('prerender: wrote dist/index.html (static HTML + JSON-LD) and dist/llms.txt')
