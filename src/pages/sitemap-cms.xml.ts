import type { APIRoute } from 'astro';
import { loadArticles, loadNotices } from '../content/runtime';
import { site } from '../data/site';

export const prerender = false;
const xml = (s: string) => s.replace(/[<>&"']/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;', "'":'&apos;' }[c]!));
export const GET: APIRoute = async ({ site: astroSite }) => {
  const [articles, notices] = await Promise.all([loadArticles(), loadNotices()]);
  if (!articles.ok || !notices.ok) return new Response('Sitemap temporarily unavailable', { status: 503, headers: { 'Retry-After': '60', 'Cache-Control': 'no-store' } });
  // Faculty stays noindex, as in the existing source until staff records are verified.
  const paths = ['/', '/about/', '/mandatory-disclosures/', '/student-life/', '/news/'];
  const entries = [
    ...paths.map(path => ({ path, modified: undefined as string | undefined })),
    ...articles.value.filter(i=>i.distribution!=='shared').map(i => ({ path: '/news/' + i.slug + '/', modified: i.updatedAt })),
    ...notices.value.filter(i=>i.distribution!=='shared').map(i => ({ path: '/notices/' + i.slug + '/', modified: i.updatedAt })),
  ];
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    entries.map(e => '<url><loc>' + xml(new URL(e.path, astroSite ?? site.url).href) + '</loc>' + (e.modified ? '<lastmod>' + xml(e.modified) + '</lastmod>' : '') + '</url>').join('') + '</urlset>',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-store' } });
};
