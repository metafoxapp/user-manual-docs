import Link from 'next/link'
import { defaultLocale, languages, locales } from '../../i18n.config.mjs'

// Trang gốc "/" của bản static: chọn ngôn ngữ theo lựa chọn trước đó (cookie
// NEXT_LOCALE) hoặc theo ngôn ngữ trình duyệt, mặc định là tiếng Anh.
const script = `
(function () {
  var supported = ${JSON.stringify(locales)};
  var m = document.cookie.match(/(?:^|; )NEXT_LOCALE=([^;]+)/);
  var lang = m && supported.indexOf(m[1]) !== -1 ? m[1] : null;
  if (!lang) {
    var prefs = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < prefs.length && !lang; i++) {
      var code = String(prefs[i]).toLowerCase().split('-')[0];
      if (supported.indexOf(code) !== -1) lang = code;
    }
  }
  location.replace('/' + (lang || ${JSON.stringify(defaultLocale)}) + '/' + location.search + location.hash);
})();
`

export default function RootRedirect() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=/${defaultLocale}/`} />
      </noscript>
      <p>
        {languages.map(({ locale, name }, i) => (
          <span key={locale}>
            {i > 0 && ' · '}
            <Link href={`/${locale}/`}>{name}</Link>
          </span>
        ))}
      </p>
    </>
  )
}
