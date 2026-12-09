import type { APIRoute } from 'astro';

/**
 * Адрес /sitemap.xml, который ждут все — от людей до старых чек-листов.
 * @astrojs/sitemap всегда пишет sitemap-index.xml и sitemap-0.xml, другое
 * имя файла он не умеет (см. write-sitemap.js в пакете). Этот эндпоинт отдаёт
 * валидный sitemapindex, который ссылается на чанк @astrojs/sitemap.
 *
 * Хост берётся из `site` в astro.config.mjs, руками ничего не вписано.
 * Если когда-нибудь страниц станет больше 45 000, интеграция сделает
 * sitemap-1.xml и дальше — тогда этот индекс надо будет расширить.
 */
export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('В astro.config.mjs не задан site — sitemap.xml не из чего собрать');

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    `  <sitemap><loc>${new URL('sitemap-0.xml', site).href}</loc></sitemap>`,
    '</sitemapindex>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
