// Prints the nginx Content-Security-Policy header with a hash for each inline script of the build.
import { createHash } from 'node:crypto'
import { globSync, readFileSync } from 'node:fs'

const hashes = new Set()
for (const file of globSync(`${process.argv[2]}/**/*.html`)) {
  const html = readFileSync(file, 'utf8')
  for (const [, code] of html.matchAll(
    /<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g,
  )) {
    hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`)
  }
}
if (!hashes.size) throw new Error('No inline scripts found in the build')

const policy = [
  "default-src 'none'",
  `script-src 'self' ${[...hashes].join(' ')}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join('; ')
console.log(`add_header Content-Security-Policy "${policy}" always;`)
