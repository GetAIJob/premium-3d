// Build gate: the static HTML carries the whole gallery without JavaScript, and the 3D stack stays lazy.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const html = readFileSync(resolve(root, 'dist/index.html'), 'utf8')
const fail = []
const count = (re) => (html.match(re) || []).length
const expect = (what, got, want) => got === want || fail.push(`${what}: expected ${want}, found ${got}`)

expect('<h1>', count(/<h1[\s>]/g), 1)
expect('<main>', count(/<main[\s>]/g), 1)
expect('cards', count(/<li class="card"/g), 15)
expect('card links', count(/class="card-link"/g), 15)

const text = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
for (const needle of ['Concept build (demo business)', 'Studio concept', 'Built by GrowthSite', 'Written case studies', 'How these are built']) {
  if (!text.includes(needle)) fail.push(`missing in static HTML: "${needle}"`)
}
const forbidden = [/green[\s-]?73/i, /brugge|bruges/i, /growth\s*site[\s·-]*lab/i, /risesite(?!lab\.com)/i, /whatsapp|telegram|wa\.me|\btel:|mailto:|@risesitelab/i, /10\+ sites|6 countries|100% client|under 2 seconds|< ?2 ?s\b|2024.{1,3}2025/i]
for (const re of forbidden) if (re.test(html)) fail.push(`forbidden string: ${re}`)

const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))
for (const [, id] of html.matchAll(/href="#([^"]*)"/g)) if (!ids.has(id)) fail.push(`dead fragment: #${id}`)
for (const id of ['portfolio', 'tech-stack', 'contact']) if (!ids.has(id)) fail.push(`old anchor missing: #${id}`)

if (/<link[^>]+(modulepreload|preload)[^>]+vendor-(3d|gsap)/.test(html)) fail.push('3D or GSAP chunk is preloaded')
const assets = resolve(root, 'dist/assets')
for (const [, file] of html.matchAll(/(?:src|href)="\/assets\/([^"]+\.js)"/g)) {
  if (/(from|import)\s*["']\.\/vendor-(3d|gsap)/.test(readFileSync(resolve(assets, file), 'utf8'))) fail.push(`${file} statically imports the 3D stack`)
}
for (const [, path] of html.matchAll(/["(\s](\/assets\/[\w.-]+\.(?:avif|webp|js|css))/g)) if (!existsSync(resolve(root, 'dist' + path))) fail.push(`missing asset ${path}`)
if (!readdirSync(assets).some((f) => f.startsWith('vendor-3d'))) fail.push('no vendor-3d chunk')

if (fail.length) {
  console.error('check-prerender FAILED:\n - ' + fail.join('\n - '))
  process.exit(1)
}
console.log(`check-prerender OK (${text.length} characters of text, 15 cards, 1 H1)`)
