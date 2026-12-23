// Post-build: injects the server-rendered <App /> into dist/index.html, adds each build's image to the JSON-LD
// ItemList (file names are hashed, so only the build knows them), then removes dist-ssr.
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const htmlPath = resolve(root, 'dist/index.html')
const ssrDir = resolve(root, 'dist-ssr')
const entry = ['entry-server.js', 'entry-server.mjs'].map((f) => resolve(ssrDir, f)).find(existsSync)
if (!entry) throw new Error('prerender: SSR bundle not found in dist-ssr')

const { render, builds, workSrc } = await import(pathToFileURL(entry).href)
const markup = render()
let html = readFileSync(htmlPath, 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('prerender: empty <div id="root"></div> not found')
html = html.replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`)

let images = 0
html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, open, json, close) => {
  const data = JSON.parse(json)
  const list = data['@graph'].map((n) => n.hasPart).find((p) => p?.['@type'] === 'ItemList')
  for (const element of list.itemListElement) {
    const build = builds.find((b) => b.url === element.item.url)
    if (!build) throw new Error(`prerender: ItemList url not in builds.ts: ${element.item.url}`)
    element.item.image = new URL(workSrc(build.slug, 800, 'webp'), 'https://premium-3d.risesitelab.com/').href
    images++
  }
  if (images !== builds.length) throw new Error(`prerender: ItemList has ${images} items, builds.ts has ${builds.length}`)
  return open + JSON.stringify(data) + close
})
// The stylesheet is small; inlining it removes the only render-blocking request.
html = html.replace(/<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/, (_, href) => `<style>${readFileSync(resolve(root, 'dist' + href), 'utf8').trim()}</style>`)
if (!html.includes('<style>')) throw new Error('prerender: stylesheet not inlined')
writeFileSync(htmlPath, html)
rmSync(ssrDir, { recursive: true, force: true })
console.log(`prerender: injected ${markup.length} characters of markup, ${images} ItemList images`)
