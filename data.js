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
          result: 'Открыли обход восьми файлов стилей и скриптов и 74 изображений из аудита. Поисковые роботы могут загрузить эти файлы при обработке страниц клиники. Правила также разрешают обход страниц новостей и отзывов с номерами.',
          sections: [
            {
              title: 'Почему старые правила мешали обходу',
              text: 'Старое разрешение с символом $ действовало только на адреса, которые заканчивались на .css или .js. Сайт добавляет к файлам номер версии, например popup.min.css?170927442820774. Такой адрес не подходил под разрешение и попадал под запрет для каталога /bitrix/. Робот мог получить страницу услуги без части файлов, нужных для её отображения.'
            },
            {
              title: 'Полный robots.txt',
              codeComparison: {
                compact: true,
                before: [
                  "User-agent: *",
                  "Allow: /*.css$",
                  "Allow: /*.js$",
                  "Allow: /*.jpe?g$",
                  "Allow: /*.png$",
                  "Allow: /*.gif$",
                  "Allow: /*.webp$",
                  "Allow: /*.svg$",
                  "Allow: /*.pdf$     ",
                  "Allow: /*.PDF$",
                  "Allow: *?PAGEN*",
                  "Disallow: /*politika-konfidenczialnosti/",
                  "Disallow: /*index.php$",
                  "Disallow: /bitrix/",
                  "Disallow: /auth/",
                  "Disallow: /personal/",
                  "Disallow: */*search",
                  "Disallow: /*/slide_show/",
                  "Disallow: /*/gallery/*order=*",
                  "Disallow: /*print",
                  "Disallow: /*register=",
                  "Disallow: /*forgot_password=",
                  "Disallow: /*change_password=",
                  "Disallow: /*login=",
                  "Disallow: /*logout=",
                  "Disallow: /*auth=",
                  "Disallow: /*?action=",
                  "Disallow: /*action=ADD_TO_COMPARE_LIST",
                  "Disallow: /*action=DELETE_FROM_COMPARE_LIST",
                  "Disallow: /*action=ADD2BASKET",
                  "Disallow: /*action=BUY",
                  "Disallow: /*bitrix_*=",
                  "Disallow: /*backurl=*",
                  "Disallow: /*back_url*",
                  "Disallow: /*COURSE_ID=",
                  "Disallow: /*?COURSE_ID=",
                  "Disallow: /*PAGE_NAME=user_post",
                  "Disallow: /*PAGE_NAME=detail_slide_show",
                  "Disallow: /*PAGE_NAME=search",
                  "Disallow: /*SHOWALL",
                  "Disallow: /*show_all=",
                  "Disallow: *?*",
                  "",
                  "",
                  "Sitemap: https://tula.krugozor-clinic.ru/sitemap.xml"
                ].join('\n'),
                after: [
                  "User-agent: *",
                  "Disallow: /*politika-konfidenczialnosti/",
                  "Disallow: /*index.php$",
                  "Disallow: /bitrix/",
                  "Disallow: /auth/",
                  "Disallow: /personal/",
                  "Disallow: /*/slide_show/",
                  "Disallow: /*/gallery/*order=*",
                  "Disallow: /*print",
                  "Disallow: /*register=",
                  "Disallow: /*forgot_password=",
                  "Disallow: /*change_password=",
                  "Disallow: /*login=",
                  "Disallow: /*logout=",
                  "Disallow: /*auth=",
                  "Disallow: /*bitrix_*=",
                  "Disallow: /*backurl=*",
                  "Disallow: /*back_url*",
                  "Disallow: /*COURSE_ID=",
                  "Disallow: /*?COURSE_ID=",
                  "Disallow: /*PAGE_NAME=user_post",
                  "Disallow: /*PAGE_NAME=detail_slide_show",
                  "Disallow: /*PAGE_NAME=search",
                  "Disallow: /*SHOWALL",
                  "Disallow: /*show_all=",
                  "Disallow: /search/",
                  "Disallow: /*?action=",
                  "Disallow: /*&action=",
                  "Allow: /bitrix/*.css$",
                  "Allow: /bitrix/*.css?",
                  "Allow: /bitrix/*.js$",
                  "Allow: /bitrix/*.js?",
                  "Allow: /bitrix/*.jpg$",
                  "Allow: /bitrix/*.jpg?",
                  "Allow: /bitrix/*.jpeg$",
                  "Allow: /bitrix/*.jpeg?",
                  "Allow: /bitrix/*.png$",
                  "Allow: /bitrix/*.png?",
                  "Allow: /bitrix/*.gif$",
                  "Allow: /bitrix/*.gif?",
                  "Allow: /bitrix/*.webp$",
                  "Allow: /bitrix/*.webp?",
                  "Allow: /bitrix/*.svg$",
                  "Allow: /bitrix/*.svg?",
                  "Allow: /bitrix/*.woff$",
                  "Allow: /bitrix/*.woff?",
                  "Allow: /bitrix/*.woff2$",
                  "Allow: /bitrix/*.woff2?",
                  "Allow: /bitrix/*.ttf$",
                  "Allow: /bitrix/*.ttf?",
                  "",
                  "Clean-param: utm_source&utm_medium&utm_campaign&utm_content&utm_term&utm_id&utm_referrer&utm_device&utm_region&utm_placement&utm_creative",
                  "Clean-param: yclid&ysclid&yrclid&gclid&dclid&fbclid&gbraid&wbraid",
                  "Clean-param: _openstat&openstat&roistat&roistat_visit",
                  "",
                  "Sitemap: https://tula.krugozor-clinic.ru/sitemap.xml",
                  ""
                ].join('\n')
              },
              links: [{label: 'Открыть действующий robots.txt', url: 'https://tula.krugozor-clinic.ru/robots.txt'}]
            },
            {
              title: 'Что дают новые правила',
              bullets: [
                'Роботы могут загрузить файлы оформления, скрипты, изображения и шрифты как по обычным адресам, так и с номером версии. Это помогает корректно обработать страницы, в том числе карточки услуг.',
                'Общий запрет на адреса с параметрами заменили правилами для служебных адресов. Например, робот может пройти на вторую страницу новостей и найти ещё три публикации, которых нет на первой странице.',
                'Добавили Clean-param для рекламных меток. Например, Яндекс может объединить страницу услуги с её копией по адресу с меткой utm_source. Параметр с номером страницы продолжает указывать на отдельную страницу.'
              ],
              links: [
                {label: 'Вторая страница новостей', url: 'https://tula.krugozor-clinic.ru/o-klinike/novosti/?PAGEN_1=2'},
                {label: 'Правила обработки рекламных меток в Яндексе', url: 'https://yandex.ru/support/webmaster/ru/robot-workings/clean-param'}
              ]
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
          result: 'В карту сайта добавили две статьи и действующую акцию. Раньше поисковики могли найти их по внутренним ссылкам, а теперь эти страницы указаны и в списке адресов для обхода. Политику конфиденциальности, закрытую для обхода, исключили из карты. Все 85 адресов в обновлённой карте открываются и указывают поисковикам свой адрес как основной.',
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
                {label: 'Статья о растворе для линз', url: 'https://tula.krugozor-clinic.ru/blog/zachem-nuzhen-rastvor-dlya-kontaktnykh-linz/'},
                {label: 'Слово учредителя', url: 'https://tula.krugozor-clinic.ru/o-klinike/slovo-uchreditelya/'}
              ]
            },
            {
              title: 'Адреса страниц новостей и отзывов',
              text: 'Вторая страница новостей указывала первую как основной адрес, хотя на второй есть три другие публикации. Поисковик мог принять её за копию. Такой же сигнал получали вторая и третья страницы отзывов. Теперь у каждой из них свой основной адрес. Это помогает поисковику различать страницы и находить публикации в глубине раздела.',
              codeComparison: {
                before: '<link rel="canonical" href="https://tula.krugozor-clinic.ru/o-klinike/novosti/">',
                after: '<link rel="canonical" href="https://tula.krugozor-clinic.ru/o-klinike/novosti/?PAGEN_1=2">'
              },
              afterText: 'На второй странице новостей кнопка «Назад» вела через адрес с ?PAGEN_1=1. Теперь она открывает первую страницу сразу, без перенаправления.',
              links: [
                {label: 'Вторая страница новостей', url: 'https://tula.krugozor-clinic.ru/o-klinike/novosti/?PAGEN_1=2'},
                {label: 'Вторая страница отзывов', url: 'https://tula.krugozor-clinic.ru/otzyvy/?PAGEN_1=2'},
                {label: 'Третья страница отзывов', url: 'https://tula.krugozor-clinic.ru/otzyvy/?PAGEN_1=3'}
              ]
            },
            {
              title: 'Разметка отзывов',
              text: 'Сайт передавал Google оценки пациентов о самой клинике. По правилам Google такие отзывы на сайте клиники не подходят для показа звёзд в поиске. Убрали разметку оценок и проверили, что посетителям доступны тексты отзывов, видео и переходы между страницами.',
              links: [
                {label: 'Отзывы о клинике', url: 'https://tula.krugozor-clinic.ru/otzyvy/'},
                {label: 'Правила Google для разметки отзывов', url: 'https://developers.google.com/search/docs/appearance/structured-data/review-snippet'}
              ]
            }
          ]
        },
        {
          id: 'semanticheskoe-yadro-tula',
          group: 'analysis',
          title: 'Сбор и проверка семантического ядра',
          summary: 'Распределили 254 поисковых запроса между 37 действующими и шестью предложенными страницами тульской клиники.',
          why: null,
          detailLayout: 'result',
          result: 'Сверили запросы московского проекта с услугами и статьями тульской клиники и добавили местные формулировки. В таблице 231 коммерческий запрос и 23 информационных. Для каждой фразы указали базовую и точную частоту в Яндексе по Туле и адрес целевой страницы.',
          sections: [
            {
              attachments: [
                {
                  label: 'Скачать семантическое ядро (Excel)',
                  url: 'evidence/2026-12/semanticheskoe-yadro-tula.xlsx',
                  download: 'Семантическое ядро — Кругозор Тула.xlsx'
                }
              ]
            },
            {
              title: 'Как выбрали целевые страницы',
              text: 'По 312 фразам проверили первую десятку мобильной выдачи Яндекса и Google в Туле. Посмотрели, где в результатах преобладают страницы услуг, а где — статьи и справочники. Учли и позиции самой клиники. В замере 10 декабря по запросу «ортокератология» страница ночных линз была первой в Яндексе, а по запросу «проверка зрения у детей» страница детского офтальмолога была первой в Google.'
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
