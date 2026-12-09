# Сайт «Василиса» — Astro

**Дата:** 08.11.2026
**Статус:** этап 1 — каркас и маршруты. CMS/SEO/аналитика — следующие этапы.

## Живая версия

- Демо сайта (GitHub Pages): https://vladsaf01.github.io/
- Исходники сайта: https://github.com/vladsaf01/vasilisa-site
- Конструктор мебели (демо): https://vladsaf01.github.io/vasilisa-configurator/
- Исходники конструктора: https://github.com/vladsaf01/vasilisa-configurator

---

## Команды

```bash
npm install
npm run dev      # локальная разработка, http://localhost:4321
npm run build    # сборка в dist/
npm run preview  # предпросмотр сборки
```

---

## Выкладка

Автоматическая, из `.github/workflows/deploy.yml`. Пуш в `main` — и всё.

Как устроено: сборка идёт в Actions этого репозитория, а готовый `dist/` уезжает
в репозиторий `vladsaf01/vladsaf01.github.io`. Именно он отдаёт
`https://vladsaf01.github.io/`: Pages берёт корень домена только из репозитория,
который называется `<владелец>.github.io`. Поэтому же он останется корнем
и после покупки домена.

Что делает workflow:

1. `npm ci` и `npm run build`;
2. проверяет, что собрались `index.html`, `robots.txt`, `sitemap.xml`,
   `sitemap-index.xml`, `sitemap-0.xml` и папка `img`;
3. выкладывает в `vladsaf01.github.io`, удаляя страницы, которых больше нет
   в сборке. `.nojekyll` и README целевого репозитория не трогает.

Pull request собирается, но не выкладывается. Сборка в CI — это единственное
место, где видно, что `astro build` проходит: на телефоне Владислава он падает
из-за отсутствия нативного бинарника rolldown под ios/arm64.

**Что нужно один раз сделать Владиславу:**

1. Создать токен: GitHub → Settings → Developer settings → Personal access
   tokens → Fine-grained tokens. Repository access: только
   `vladsaf01/vladsaf01.github.io`. Permissions: Contents — Read and write.
2. В репозитории `vasilisa-site` → Settings → Secrets and variables → Actions →
   New repository secret. Имя `DEPLOY_TOKEN`, значение — токен.
3. Проверить, что в `vladsaf01.github.io` → Settings → Pages стоит
   «Deploy from a branch», ветка `main`, папка `/ (root)`.

Без токена workflow упадёт на шаге выкладки с понятной ошибкой, сборка при этом
уже будет проверена.

Дальше выкладка конфигуратора — отдельно, в его собственном репозитории:
там `gh-pages` и штатный токен, ничего настраивать не нужно.

---

## Структура

```
site/
  src/
    components/   Header, Footer, ProductCard, CategoryCard
    data/         catalog.ts (категории и модели), settings.ts (контакты)
    layouts/      Base.astro
    pages/        index, [category], [category]/[slug], o-nas,
                  dostavka-i-kontakty, politika, 404
    styles/       global.css
  public/
    img/          фото работ
    main.js       меню, шапка, галерея
  astro.config.mjs
```

---

## Маршруты

| Маршрут | Страница |
|---|---|
| `/` | Главная |
| `/kukhni/`, `/krovati/`, `/tumby/`, `/komody/`, `/shkafy/` | Категории |
| `/shkafy/shkaf-s-rabochey-zonoy/` и т.д. | Карточки моделей |
| `/o-nas/` | О нас и работы |
| `/dostavka-i-kontakty/` | Доставка, оплата, контакты |
| `/politika/` | Политика конфиденциальности |
| `/404.html` | 404 |

---

## Логотип

Официальный логотип компании утверждён 13.11.2026 (см. `../08_Решения_и_план.md`, раздел 1c).

- `public/img/logo-vasilisa.webp` — полная версия (монограмма + «ВАСИЛИСА» + «МЕБЕЛЬ НА ЗАКАЗ»), футер;
- `public/img/logo-mark.webp` — монограмма, шапка сайта;
- `public/favicon.png` — иконка сайта.

---

## Картинки

Все фотографии лежат в `public/img` в WebP. PNG-оригиналов в репозитории нет:
они весили 4,8 МБ на пять файлов, сейчас 347 КБ.

Пережать новые фото:

```bash
cd ../vasilisa-fix/tools && pnpm install   # один раз
cd - && node ../vasilisa-fix/tools/encode-webp.mjs public/img
```

Скрипт берёт каждый `.png` из `public/img`, кладёт рядом `.webp` при качестве 82
и печатает, сколько было и стало. Другое качество — `WEBP_Q=75 node ...`.
После пережатия поправить пути в `src/data/catalog.ts` и в компонентах и удалить PNG.

---

## Заглушки

- Контакты — в `src/data/settings.ts`.
- Категории и модели — в `src/data/catalog.ts`.
- У части моделей нет фото: в карточке показывается «Фото скоро».
- Отзывы и часть текстов — черновые.

---

## Адрес сайта и переезд на домен

Сайт написан под `vasilisa-mebel.ru`, но опубликован на `https://vladsaf01.github.io`:
домен ещё не куплен. Адрес живёт в одном месте — константа `SITE_URL`
в `astro.config.mjs`. От неё строятся `canonical`, `og:url`, `robots.txt` и sitemap,
поэтому подставлять несуществующий домен в `canonical` нельзя: поисковик посчитает
настоящим адрес, который не открывается, и выкинет сайт из индекса.

Проверка после сборки:

```bash
curl -s https://vladsaf01.github.io/robots.txt        # 200, строка Sitemap
curl -s https://vladsaf01.github.io/sitemap.xml       # 200, sitemapindex
curl -s https://vladsaf01.github.io/sitemap-0.xml     # 200, список страниц
curl -s https://vladsaf01.github.io/ | grep canonical # адрес страницы
```

### Когда домен куплен

1. Домен куплен, DNS: `A` для `@` → `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153`; `CNAME` для `www` → `vladsaf01.github.io`.
2. GitHub → репозиторий → Settings → Pages → Custom domain, затем Enforce HTTPS.
3. Поменять `SITE_URL` в `astro.config.mjs` на `https://vasilisa-mebel.ru`.
4. Поменять `canonical` и адреса в JSON-LD и перелинковке в `index.html`
   конфигуратора (`repos/vasilisa-configurator`) — там статика, константы нет.
   Это второе и последнее место с адресом.
5. Пересобрать и выложить оба проекта.
6. Проверить: `robots.txt`, `sitemap.xml`, `canonical` в исходнике страницы,
   что все адреса в `sitemap-0.xml` на новом домене.
7. Search Console: добавить домен, отправить `sitemap.xml`.
8. Почта: завести ящик `info@` у регистратора или подключить Яндекс 360.
   Пока ящика нет — письма с сайта не дойдут.

## Что дальше

1. Sveltia CMS (`/admin`) + коллекции моделей и категорий.
2. Метрика и цели.
3. Наполнение реальными фото и ценами.
