// Tạo trang chuyển hướng tĩnh cho các URL cũ (trước khi có tiền tố ngôn ngữ):
//   out/getting-started/install-metafox/index.html -> /en/getting-started/install-metafox/
// GitHub Pages không chạy được redirect phía server nên dùng meta refresh + canonical.
import fs from 'node:fs'
import path from 'node:path'
import { defaultLocale, locales } from '../i18n.config.mjs'

const OUT = path.join(process.cwd(), 'out')
const SRC = path.join(OUT, defaultLocale)
let count = 0

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const abs = path.join(dir, entry.name)
    if (fs.existsSync(path.join(abs, 'index.html'))) {
      const route = path.relative(SRC, abs).split(path.sep).join('/')
      const target = `/${defaultLocale}/${route}/`
      const destDir = path.join(OUT, route)
      fs.mkdirSync(destDir, { recursive: true })
      fs.writeFileSync(
        path.join(destDir, 'index.html'),
        `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">` +
          `<title>Redirecting…</title>` +
          `<link rel="canonical" href="${target}">` +
          `<meta name="robots" content="noindex">` +
          `<meta http-equiv="refresh" content="0; url=${target}">` +
          `<script>location.replace(${JSON.stringify(target)}+location.search+location.hash)</script>` +
          `</head><body><a href="${target}">${target}</a></body></html>`
      )
      count++
    }
    walk(abs)
  }
}

walk(SRC)
console.log(`legacy-redirects: wrote ${count} redirect pages`)

// Trang ngôn ngữ khác chưa được dịch (vd. /vi/set-up-community/) -> GitHub Pages trả 404.html.
// Chèn script vào 404.html để chuyển về bản ngôn ngữ mặc định tương ứng.
const notFound = path.join(OUT, '404.html')
if (fs.existsSync(notFound)) {
  const others = locales.filter(l => l !== defaultLocale).join('|')
  const fallback =
    `<script>(function(){var m=location.pathname.match(/^\\/(${others})(\\/.*)?$/);` +
    `if(m)location.replace('/${defaultLocale}'+(m[2]||'/')+location.search+location.hash);})()</script>`
  const html = fs.readFileSync(notFound, 'utf8')
  if (!html.includes(`location.replace('/${defaultLocale}'`)) {
    fs.writeFileSync(notFound, html.replace('<head>', '<head>' + fallback))
    console.log('legacy-redirects: added locale fallback to 404.html')
  }
}
