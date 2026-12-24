// Remark plugin: gắn tiền tố ngôn ngữ cho link nội bộ tuyệt đối trong MDX.
//
//   content/vi/foo.mdx:  [x](/getting-started/install-metafox/)
//     -> /vi/getting-started/install-metafox/  nếu đã có bản dịch tiếng Việt
//     -> /en/getting-started/install-metafox/  nếu chưa có (fallback về ngôn ngữ mặc định)
//
// Xử lý cả link markdown lẫn thẻ JSX <a href="..."> viết trực tiếp trong MDX.
import fs from 'node:fs'
import path from 'node:path'

const CONTENT_DIR = path.join(process.cwd(), 'content')
const SKIP_RE = /^\/(_next|_pagefind|images)\//
const HAS_EXT_RE = /\.[a-z0-9]+$/i

export default function remarkLocaleLinks({ locales, defaultLocale }) {
  const localeRe = new RegExp(`^/(${locales.join('|')})(/|$)`)

  const pageExists = (locale, route) => {
    const base = path.join(CONTENT_DIR, locale, route)
    return (
      (route === '' && fs.existsSync(path.join(CONTENT_DIR, locale, 'index.mdx'))) ||
      fs.existsSync(`${base}.mdx`) ||
      fs.existsSync(`${base}.md`) ||
      fs.existsSync(path.join(base, 'index.mdx'))
    )
  }

  const rewrite = (href, locale) => {
    if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return href
    if (localeRe.test(href) || SKIP_RE.test(href)) return href
    const [, pathname, suffix = ''] = href.match(/^([^?#]*)(.*)$/)
    if (HAS_EXT_RE.test(pathname)) return href
    const route = decodeURIComponent(pathname).replace(/^\/|\/$/g, '')
    const target =
      pageExists(locale, route) || !pageExists(defaultLocale, route) ? locale : defaultLocale
    return `/${target}${pathname}${suffix}`
  }

  return (tree, file) => {
    const filePath = file.path || file.history?.[0] || ''
    const rel = path.relative(CONTENT_DIR, filePath)
    const locale = rel.split(path.sep)[0]
    if (!locales.includes(locale)) return

    const walk = node => {
      if (node.type === 'link' || node.type === 'definition') {
        node.url = rewrite(node.url, locale)
      } else if (
        (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') &&
        node.name === 'a'
      ) {
        for (const attr of node.attributes || []) {
          if (attr.type === 'mdxJsxAttribute' && attr.name === 'href') {
            attr.value = rewrite(attr.value, locale)
          }
        }
      }
      if (node.children) node.children.forEach(walk)
    }
    walk(tree)
  }
}
