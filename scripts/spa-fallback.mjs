/**
 * GitHub Pages has no rewrite rules for SPAs.
 * - Copy index.html → 404.html so unknown paths still boot the app.
 * - Copy index.html → <route>/index.html so known deep links return HTTP 200.
 */
import { copyFileSync, mkdirSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const indexHtml = join(dist, 'index.html')

if (!existsSync(indexHtml)) {
  console.error('spa-fallback: dist/index.html missing — run vite build first')
  process.exit(1)
}

const routes = [
  'share',
  'compare',
  'moving',
  'salary',
  'time',
  'scenarios',
  'sources',
  'privacy',
  'disclaimer',
]

copyFileSync(indexHtml, join(dist, '404.html'))
console.log('spa-fallback: wrote dist/404.html')

for (const route of routes) {
  const dir = join(dist, route)
  mkdirSync(dir, { recursive: true })
  copyFileSync(indexHtml, join(dir, 'index.html'))
  console.log(`spa-fallback: wrote dist/${route}/index.html`)
}
