window.REPORT_DATA = {
  project: {
    id: 'tula',
    name: 'Кругозор',
    website: 'https://tula.krugozor-clinic.ru/',
    currentMonth: '2026-12'
  },
  reports: [
    {
      projectId: 'tula',
      month: '2026-12',
      status: 'in_progress',
      resultLayout: 'monthly',
      intro: [
        '**10 декабря главная страница клиники была первой в Яндексе и Google по запросу «Кругозор Тула».** В первом замере один запрос по названию клиники. Позиции проверены для смартфонов в Туле.'
      ],
      conclusions: [],
      rankings: {
        defaultCohort: 'all',
        cohorts: [{id: 'all', label: 'Все запросы', keywordIds: ['brand-krugozor-tula']}],
        after: {
          date: '2026-12-10',
          region: 'Тула',
          device: 'mobile',
          sourceKey: 'xmlstock',
          engines: {
            yandex: {searcher: 0, regionId: 15, checkedAt: '2026-12-10', language: 'ru', depth: 10},
            google: {searcher: 1, regionId: 1012060, checkedAt: '2026-12-10', language: 'ru', depth: 10}
          },
          rows: [
            {
              id: 'brand-krugozor-tula',
              query: 'Кругозор Тула',
              direction: 'По названию клиники',
              yandex: 1,
              google: 1,
              observations: {
                yandex: {status: 'found', url: 'https://tula.krugozor-clinic.ru/', source: 'XMLStock'},
                google: {status: 'found', url: 'https://tula.krugozor-clinic.ru/', source: 'XMLStock'}
              }
            }
          ]
        }
      },
      works: [
        {
          id: 'robots-tula',
          group: 'site',
          title: 'Настройка robots.txt',
          summary: 'Открыли поисковым роботам доступ к файлам, которые нужны для отображения страниц.',
          why: null,
          detailLayout: 'result',
          result: 'Новые правила разрешают обход восьми файлов стилей и скриптов и 74 изображений, найденных при аудите. Роботы могут открывать страницы новостей и отзывов с номерами. Для служебных разделов действуют отдельные запреты, а для рекламных меток добавили правила Яндекса.',
          sections: [
            {
              title: 'Фрагменты правил обхода',
              codeComparison: {
                before: [
                  'Allow: /*.css$',
                  'Allow: /*.js$',
                  'Disallow: /bitrix/',
                  'Disallow: *?*'
                ].join('\n'),
                after: [
                  'Disallow: /bitrix/',
                  'Allow: /bitrix/*.css$',
                  'Allow: /bitrix/*.css?',
                  'Allow: /bitrix/*.js$',
                  'Allow: /bitrix/*.js?'
                ].join('\n')
              },
              links: [{label: 'Открыть действующий robots.txt', url: 'https://tula.krugozor-clinic.ru/robots.txt'}]
            }
          ]
        },
        {
          id: 'tehnicheskie-ispravleniya-tula',
          group: 'site',
          title: 'Исправления по техническому аудиту',
          summary: 'Обновили карту сайта, убрали битую ссылку из акции и уточнили заголовки и описания страниц.',
          why: null,
          detailLayout: 'result',
          result: 'В карту сайта добавили две статьи и действующую акцию. Исключили адрес политики конфиденциальности, закрытый для обхода. В обновлённой карте 85 адресов.',
          sections: [
            {
              title: 'Что ещё исправили',
              bullets: [
                'С действующей акции убрали переход на завершившееся предложение, которое открывалось с ошибкой 404.',
                'В меню ссылка «Партнеры» ведёт сразу на страницу, без перенаправления.',
                'В поисковых настройках разделили общий список акций и отдельное предложение. Подготовили описания для двух статей.',
                'На странице «Слово учредителя» оформили главный заголовок. В статье о детском зрении второй главный заголовок сделали подзаголовком.'
              ],
              links: [
                {label: 'Карта сайта', url: 'https://tula.krugozor-clinic.ru/sitemap.xml'},
                {label: 'Действующая акция', url: 'https://tula.krugozor-clinic.ru/akcii/v-novyy-god-bez-razmytykh-planov/'},
                {label: 'Партнеры', url: 'https://tula.krugozor-clinic.ru/o-klinike/partnery/'},
                {label: 'Статья о детском зрении', url: 'https://tula.krugozor-clinic.ru/blog/zrenie-detey-problemy-i-ikh-resheniya/'},
                {label: 'Слово учредителя', url: 'https://tula.krugozor-clinic.ru/o-klinike/slovo-uchreditelya/'}
              ]
            }
          ]
        },
        {
          id: 'tehnicheskiy-audit-sayta',
          group: 'analysis',
          title: 'Технический аудит сайта',
          summary: 'При аудите нашли восемь закрытых для роботов файлов оформления и скриптов. В карте сайта отсутствовали две статьи и действующая акция.',
          why: null,
          detailLayout: 'result',
          result: 'Проверили карту сайта, правила обхода, внутренние ссылки и заголовки. Замерили мобильную загрузку четырёх страниц. В Excel собрали найденные проблемы, адреса страниц и рекомендации в порядке приоритета.',
          sections: [
            {
              attachments: [
                {
                  label: 'Скачать технический аудит (Excel)',
                  url: 'evidence/2026-12/seo-audit.xlsx',
                  download: 'Кругозор Тула — SEO-аудит.xlsx'
                }
              ]
            }
          ]
        },
        {
          id: 'proverka-stranic',
          group: 'analysis',
          title: 'Проверка страниц из карты сайта',
          summary: 'Проверили все 83 адреса. На главной обнаружили упоминание Москвы, а на странице «Слово учредителя» — ошибку в разметке заголовка.',
          why: null,
          detailLayout: 'result',
          result: 'В карте сайта указаны 83 страницы тульской клиники. При первом обходе открылись 82. Страница «Правовая информация» вернула ошибку сервера, при двух повторных проверках она открылась. Все 83 страницы указывают поисковикам свой адрес как основной.',
          sections: [
            {
              title: 'Что требует правки',
              bullets: [
                'В описании на главной тульскую клинику называют одной из клиник Москвы. Читателю трудно понять, к какому филиалу относится этот текст.',
                'На странице «Слово учредителя» заголовок виден, но в коде оформлен как обычный текст. Разметка H1 поможет поисковикам и программам чтения с экрана распознать его как основной заголовок страницы.'
              ],
              links: [
                {label: 'Главная страница клиники', url: 'https://tula.krugozor-clinic.ru/'},
                {label: 'Слово учредителя', url: 'https://tula.krugozor-clinic.ru/o-klinike/slovo-uchreditelya/'},
                {label: 'Правовая информация', url: 'https://tula.krugozor-clinic.ru/o-klinike/pravovaya-informacziya/'}
              ]
            }
          ]
        }
      ]
    }
  ]
};
