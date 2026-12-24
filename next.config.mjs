import nextra from 'nextra'
import remarkLocaleLinks from './lib/remark-locale-links.mjs'
import { defaultLocale, locales } from './i18n.config.mjs'

const i18n = { locales, defaultLocale }

const withNextra = nextra({
  latex: true,
  search: {
    codeblocks: false
  },
  defaultShowCopyCode: true,
  // Thêm tiền tố ngôn ngữ cho link trong sidebar / page map
  unstable_shouldAddLocaleToLinks: true,
  mdxOptions: {
    // Thêm tiền tố ngôn ngữ cho link trong nội dung MDX (có fallback về tiếng Anh)
    remarkPlugins: [[remarkLocaleLinks, i18n]]
  }
})

export default withNextra({
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true
  },
  trailingSlash: true,
  distDir: 'out',
  // Nextra 4 đọc cấu hình này rồi gỡ ra trước khi đưa cho Next.js,
  // nên vẫn tương thích với static export
  i18n
})
