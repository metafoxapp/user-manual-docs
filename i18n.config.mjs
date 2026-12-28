// Danh sách ngôn ngữ duy nhất của site. Thêm ngôn ngữ mới:
//   1. thêm một dòng vào `languages` (kèm bảng chữ giao diện trong `dictionary`)
//   2. tạo thư mục content/<locale>/ với _meta.js và các trang đã dịch
export const defaultLocale = 'en'

export const languages = [
  {
    locale: 'en',
    name: 'English',
    dictionary: {
      description: 'phpFox User Manual and Documentation',
      searchPlaceholder: 'Search documentation...',
      searchEmpty: 'No results found.',
      searchLoading: 'Loading…',
      searchError: 'Failed to load search index.',
      feedback: 'Question? Give us feedback',
      backToTop: 'Scroll to top',
      tocTitle: 'On This Page',
      rights: 'All rights reserved.'
    }
  },
  {
    locale: 'vi',
    name: 'Tiếng Việt',
    dictionary: {
      description: 'Hướng dẫn sử dụng phpFox',
      searchPlaceholder: 'Tìm kiếm tài liệu...',
      searchEmpty: 'Không tìm thấy kết quả.',
      searchLoading: 'Đang tải…',
      searchError: 'Không tải được chỉ mục tìm kiếm.',
      feedback: 'Có câu hỏi? Gửi phản hồi cho chúng tôi',
      backToTop: 'Lên đầu trang',
      tocTitle: 'Trong trang này',
      rights: 'Bảo lưu mọi quyền.'
    }
  },
  {
    locale: 'pt',
    name: 'Português',
    dictionary: {
      description: 'Manual do usuário e documentação do phpFox',
      searchPlaceholder: 'Pesquisar na documentação...',
      searchEmpty: 'Nenhum resultado encontrado.',
      searchLoading: 'Carregando…',
      searchError: 'Não foi possível carregar o índice de pesquisa.',
      feedback: 'Dúvidas? Envie seu feedback',
      backToTop: 'Voltar ao topo',
      tocTitle: 'Nesta página',
      rights: 'Todos os direitos reservados.'
    }
  },
  {
    locale: 'de',
    name: 'Deutsch',
    dictionary: {
      description: 'phpFox Benutzerhandbuch und Dokumentation',
      searchPlaceholder: 'Dokumentation durchsuchen...',
      searchEmpty: 'Keine Ergebnisse gefunden.',
      searchLoading: 'Wird geladen…',
      searchError: 'Suchindex konnte nicht geladen werden.',
      feedback: 'Fragen? Gib uns Feedback',
      backToTop: 'Nach oben',
      tocTitle: 'Auf dieser Seite',
      rights: 'Alle Rechte vorbehalten.'
    }
  }
]

export const locales = languages.map(l => l.locale)

export function getDictionary(locale) {
  return (languages.find(l => l.locale === locale) ?? languages[0]).dictionary
}
