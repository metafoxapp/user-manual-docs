import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head, Search } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import { GoogleTagManager } from '../../components/gtm'
import { getDictionary, languages, locales } from '../../i18n.config.mjs'

export async function generateStaticParams() {
  return locales.map(lang => ({ lang }))
}

export async function generateMetadata(props) {
  const { lang } = await props.params
  const dict = getDictionary(lang)
  return {
    title: {
      template: '%s – phpFox User Manual',
      default: 'phpFox User Manual'
    },
    description: dict.description,
    icons: { icon: '/favicon.ico' }
  }
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params
  const dict = getDictionary(lang)
  const pageMap = await getPageMap(`/${lang}`)

  const navbar = (
    <Navbar
      logo={<img src="/logo.png" alt="phpFox User Manual" height={32} width={112} />}
      logoLink={`/${lang}/`}
      projectLink="https://github.com/metafoxapp/user-manual-docs"
    />
  )

  const footer = (
    <Footer>
      <span>
        Copyright {new Date().getFullYear()} ©&nbsp;
        <a href="https://phpfox.com" target="_blank" rel="noreferrer">
          phpFox Corp
        </a>
        . {dict.rights}
      </span>
    </Footer>
  )

  return (
    <html lang={lang} dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <GoogleTagManager />
        <Layout
          navbar={navbar}
          footer={footer}
          pageMap={pageMap}
          docsRepositoryBase="https://github.com/metafoxapp/user-manual-docs/tree/develop"
          editLink={null}
          i18n={languages.map(({ locale, name }) => ({ locale, name }))}
          sidebar={{ defaultMenuCollapseLevel: 1, toggleButton: true }}
          toc={{ backToTop: dict.backToTop, title: dict.tocTitle }}
          feedback={{
            content: dict.feedback,
            labels: 'feedback',
            link: 'https://clients.phpfox.com/submitticket.php?step=2&deptid=1'
          }}
          search={
            <Search
              placeholder={dict.searchPlaceholder}
              emptyResult={dict.searchEmpty}
              loading={dict.searchLoading}
              errorText={dict.searchError}
            />
          }
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
