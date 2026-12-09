import fs from 'node:fs'

const source = fs.readFileSync('docs/.vitepress/data/apps.ts', 'utf8')
const index = fs.readFileSync('docs/apps/index.md', 'utf8')
const slugs = [...source.matchAll(/slug:\s*'([^']+)'/g)].map((match) => match[1])
const missing = slugs.filter((slug) => !index.includes(`/apps/${slug}/overview`))
const duplicate = slugs.filter((slug, index) => slugs.indexOf(slug) !== index)

if (slugs.length !== 11 || missing.length || duplicate.length) {
  console.error('[app-catalog] expected 11 unique catalog entries represented in docs/apps/index.md')
  if (missing.length) console.error(`[app-catalog] missing: ${missing.join(', ')}`)
  if (duplicate.length) console.error(`[app-catalog] duplicate: ${duplicate.join(', ')}`)
  process.exit(1)
}

console.log(`[app-catalog] ${slugs.length} entries validated`)

const neon = source.match(/slug: 'neon-vision-editor'[\s\S]*?version: '([^']+)', releaseDate: '([^']+)'/)
if (!neon) throw new Error('NVE catalog version missing')
const [, version, date] = neon
const tag = 'v' + version
const overview = fs.readFileSync('docs/apps/neon-vision-editor/overview.md', 'utf8')
const compare = fs.readFileSync('docs/apps/compare.md', 'utf8')
const changelog = fs.readFileSync('docs/apps/neon-vision-editor/changelog.md', 'utf8')
const row = compare.split('\n').find(line => line.startsWith('| [Neon Vision Editor]'))
const checks = [
  [index.includes('<span class="tag">' + tag + '</span><span class="date">' + date + '</span>'), 'release timeline'],
  [overview.includes('latest GitHub version</span><strong>' + tag + '</strong>'), 'overview version'],
  [overview.includes('"softwareVersion":"' + version + '"'), 'structured version'],
  [overview.includes('"downloadUrl":"https://github.com/h3pdesign/Neon-Vision-Editor/releases/tag/' + tag + '"'), 'structured download'],
  [row?.includes('GitHub ' + tag + ' (' + date + ')'), 'comparison row'],
  [changelog.match(/^## (v\d+\.\d+\.\d+) \(published /m)?.[1] === tag, 'changelog']
]
for (const [ok, label] of checks) {
  if (!ok) throw new Error('NVE release mismatch: ' + label)
}
console.log('[app-catalog] NVE ' + tag + ' references validated')
