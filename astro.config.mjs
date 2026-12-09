import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Единственное место, где записан адрес сайта.
 *
 * Сейчас сайт опубликован на github.io. Домен vasilisa-mebel.ru ещё не куплен,
 * поэтому canonical, og:url, robots.txt и sitemap строятся от этой константы —
 * иначе они указывали бы на несуществующий хост, и поисковик выкинул бы сайт
 * из индекса.
 *
 * После покупки домена: поменять строку ниже на 'https://vasilisa-mebel.ru'
 * и пересобрать. Второе место с адресом — canonical в index.html конфигуратора
 * (там статика, эндпоинта нет). Подробнее — README, раздел «Переезд на домен».
 */
const SITE_URL = 'https://vladsaf01.github.io';

export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
});
