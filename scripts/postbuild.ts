/**
 * Runs after `vite build`: writes `dist/_headers`, which lets browsers keep the built files under
 * `/assets/` forever. Their names have a content hash, so a file never changes.
 *
 * The files are listed one by one because a rule for `/assets/*` also covers names that don't exist,
 * and browsers would then keep the wrong response for a year (for example when a file is requested
 * while a deploy is rolling out).
 *
 * Usage: node scripts/postbuild.ts (`pnpm build` runs it)
 */
import fs from 'node:fs'
import path from 'node:path'

const dist = path.resolve(import.meta.dirname, '../dist')
// Cloudflare ignores the rules after the first 100
const maxHeaderRules = 100

const assets = fs.readdirSync(path.join(dist, 'assets')).sort()
if (!assets.length || assets.length > maxHeaderRules) {
  throw new Error(
    `Expected 1 to ${maxHeaderRules} files in dist/assets for _headers, got ${assets.length}`,
  )
}

const rules = assets.map(
  (file) => `/assets/${file}\n  Cache-Control: public, max-age=31536000, immutable\n`,
)
fs.writeFileSync(path.join(dist, '_headers'), rules.join(''))

console.log(`postbuild: ${assets.length} assets in _headers`)
