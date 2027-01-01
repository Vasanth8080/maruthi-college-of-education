// Verifies a deployed preview without creating or changing CMS records.
import assert from 'node:assert/strict';
const base = new URL(process.argv[2] ?? 'https://maruthi-coe-preview.maruthi-content-worker.workers.dev/');
const cms = 'https://maruthi-content-desk-staging.maruthi-content-worker.workers.dev';
const articleQuery = 'institution=college-of-education&includeShared=1';
const [articles, notices, trust, heads] = await Promise.all([
  fetch(cms + '/api/v1/articles?' + articleQuery),
  fetch(cms + '/api/v1/notices?' + articleQuery),
  fetch(cms + '/api/v1/leadership?institution=group'),
  fetch(cms + '/api/v1/leadership?institution=college-of-education'),
].map(async p => {
  const res = await p;
  assert.equal(res.status, 200);
  return res.json();
}));
for (const pathname of ['/', '/news/', '/about/', '/faculty/', '/mandatory-disclosures/', '/programmes/', '/robots.txt', '/sitemap-cms.xml']) {
  const res = await fetch(new URL(pathname, base));
  assert.equal(res.status, 200, pathname);
  assert.match(res.headers.get('x-robots-tag') ?? '', /noindex/i, pathname);
  const html = await res.text();
  if (pathname === '/news/') {
    assert.match(res.headers.get('cache-control') ?? '', /no-store/i);
    if (articles.total === 0) assert.match(html, /No news has been published yet/);
    for (const item of articles.items) assert.ok(html.includes(item.slug), 'Published news missing: ' + item.slug);
    for (const item of notices.items) assert.ok(html.includes(item.slug), 'Published notice missing: ' + item.slug);
  }
  if (pathname === '/about/') {
    assert.match(res.headers.get('cache-control') ?? '', /no-store/i);
    for (const item of trust.items) assert.ok(html.includes(item.name), 'Trust record missing');
  }
  if (pathname === '/robots.txt') assert.match(html, /Disallow:\s*\//);
  console.log(res.status + ' ' + pathname + ' — noindex');
}
const nonexisting = await fetch(new URL('/news/preview-does-not-exist/', base));
assert.equal(nonexisting.status, 404);
assert.match(nonexisting.headers.get('x-robots-tag') ?? '', /noindex/i);
console.log('404 missing news — noindex');
console.log('Verified API data: articles=%s; notices=%s; trust=%s; CoE leadership=%s', articles.total, notices.total, trust.total, heads.total);
