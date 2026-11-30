import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { metadata, publicRoutes, render } from '../.ssr/entry-static.js'

const config = JSON.parse(await readFile('site.config.json', 'utf8'))
const template = await readFile('dist/index.html', 'utf8')
const escape = value => value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])

for (const route of [...publicRoutes, '/404']) {
  const { title, description, canonical, image, robots } = metadata(route)
  const meta = (key, value) => '<meta ' + (key.startsWith('og:') ? 'property' : 'name') + '="' + key + '" content="' + escape(value) + '" />'
  const head = [
    '<title>' + escape(title) + '</title>', meta('description', description), meta('robots', robots),
    meta('og:title', title), meta('og:description', description), meta('og:type', 'website'),
    ...(canonical ? ['<link rel="canonical" href="' + escape(canonical) + '" />', meta('og:url', canonical)] : []),
    ...(image ? [meta('og:image', image)] : []),
  ].join('\n    ')
  const body = await render(route)
  const html = template.replace(/<meta name="(?:robots|description)"[^>]*>\s*/g, '')
    .replace(/<title>.*?<\/title>/, () => head)
    .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>')
  const file = route === '/' ? 'dist/index.html' : 'dist' + route + '.html'
  await mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true })
  await writeFile(file, html)
}
const robots = config.siteUrl ? 'User-agent: *\nAllow: /\nSitemap: ' + new URL('/sitemap.xml', config.siteUrl).href : 'User-agent: *\nDisallow: /'
await writeFile('dist/robots.txt', robots + '\n')
if (config.siteUrl) {
  const urls = publicRoutes.map(path => '<url><loc>' + escape(new URL(path, config.siteUrl).href) + '</loc></url>').join('\n')
  await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>\n')
}

await mkdir('dist/licenses', { recursive: true })
for (const font of ['inter', 'space-grotesk']) {
  await copyFile('node_modules/@fontsource-variable/' + font + '/LICENSE', 'dist/licenses/' + font + '.txt')
}
