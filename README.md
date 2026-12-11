# Panmodul — сайт www.panmodul.eu

Статический сайт на [Vite](https://vitejs.dev/). Публикуется на GitHub Pages автоматически
при каждом push в ветку `main` (см. вкладку **Actions**).

## Где что лежит

| Что | Где |
| --- | --- |
| Страницы (PL / EN) | `src/*.html` — `index`, `modular`, `frame`, `portfolio`, `gallery`, `faq` и их версии `*_en.html` |
| Шапка, подвал, форма заявки, кнопки WhatsApp | `src/partials/header*.html`, `src/partials/footer*.html` |
| Статьи (poradnik) | `src/poradnik*.html` |
| Политика конфиденциальности | `src/polityka-prywatnosci*.html` |
| Стили | `src/css/` |
| Скрипты | `src/script/` |
| Данные домов (названия, характеристики, описания) | `src/public/updated_data.json` (PL), `src/public/updated_data_en.json` (EN) |
| Фото домов | `src/public/img/modular/…` |
| Настройки (Google Analytics) | `src/script/site-config.js` |

## Страницы домов генерируются автоматически

Для каждого дома из `updated_data*.json` при сборке создаются отдельные страницы
(например `dom-modulowy-mh-17.html` и `dom-modulowy-mh-17_en.html`) и обновляется `sitemap.xml`.
Это делает `build/generate-pages.mjs` — вручную эти файлы править не нужно, они в `.gitignore`.
Чтобы изменить дом — правьте JSON; чтобы изменить вид страницы — шаблоны `src/content.html` / `src/content_en.html`.

Старые адреса `content.html?page=N` продолжают работать и перенаправляют на новые.

## Разметка FAQ для Google

Создаётся при сборке из блоков `<div class="details"><summary>Вопрос</summary>…ответ…</div>`
в `faq.html` / `faq_en.html` (`build/faq-schema.js`). Достаточно редактировать сами вопросы.

## Форма заявки

Форма отправляет письма через бесплатный сервис [Web3Forms](https://web3forms.com):
1. Зайдите на web3forms.com, введите `info@panmodul.eu` — ключ придёт на почту.
2. Вставьте ключ вместо `YOUR_WEB3FORMS_KEY` в `src/partials/footer.html` и `src/partials/footer_en.html`.

Пока ключ не вставлен, форма открывает почтовую программу посетителя с готовым письмом на info@panmodul.eu.

## Google Analytics

Впишите ID (вида `G-XXXXXXXXXX`) в `src/script/site-config.js`. После этого появится баннер
согласия на cookies (требование RODO), и аналитика будет загружаться только после согласия посетителя.

## Локальный запуск

```bash
npm install
npm run dev      # локальный сервер с автообновлением
npm run build    # сборка в папку dist/
npm run preview  # просмотр собранного сайта
```

Картинки автоматически сжимаются при сборке (`vite-plugin-image-optimizer`).
