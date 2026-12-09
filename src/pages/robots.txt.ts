import type { APIRoute } from 'astro';

/**
 * robots.txt генерируется из `site` в astro.config.mjs — адрес сайта записан
 * в одном месте, и при переезде на домен здесь менять нечего.
 *
 * Sitemap указывает на /sitemap-index.xml: @astrojs/sitemap кладёт файл
 * sitemap-index.xml (+ sitemap-0.xml), а не sitemap.xml.
 *
 * /vasilisa-configurator/assets/ закрыт: это отдельный Pages-проект под тем же
 * доменом, в его папке ассетов индексировать нечего.
 */
export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error(
      'В astro.config.mjs не задан site — без него robots.txt укажет на неверный sitemap.',
    );
  }

  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /vasilisa-configurator/assets/',
    '',
    `Sitemap: ${new URL('/sitemap-index.xml', site).href}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
