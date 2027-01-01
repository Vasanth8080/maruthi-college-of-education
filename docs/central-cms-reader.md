# Central CMS reader (staging)

This is an opt-in public reader, not a CMS or a deployment migration. Existing published article JSON, approved Scholar blue, layouts, admissions copy, static assets and `vercel.json` redirects remain intact. The Vercel adapter renders only editorial-dependent routes on demand; unrelated course/contact/privacy/NAAC pages remain prerendered.

## Configuration and cutover

- Set server-only `MARUTHI_CONTENT_API_URL` to the central Worker **origin** (HTTPS, no path). Do not set it for the live deployment before the backend and migration are approved. No token is needed by public readers.
- With the variable unset, articles, faculty and leadership use original checked-in content. Existing article slugs (including the corrected PARAKH survey article) render as before; no notices are invented.
- Before enabling the environment variable, import all 14 existing CoE article IDs/slugs/dates, their approved media, the current Principal and the canonical group Trust office-bearers. Compare the public API against the existing routes, including titles, approved captions and dates. The CoE version of the PARAKH article supersedes the older group copy; retain its URL.
- No staff credentials, draft text, private uploads or student/admission documents are part of this reader. The office-data PR #13 is separate.
- Once configured the API is authoritative: a 404 is a 404, no legacy resurrected. A failed public endpoint returns 503 + Retry-After on article/news index/sitemap routes; embedded home and institutional leadership/news blocks report temporary unavailability while surrounding content remains. No stale fallback on an outage. The public Worker should be isolated from CMS editing failures. No API call on unrelated static pages.
- Article detail and related links are strictly scoped to College of Education. The group leadership endpoint feeds the governing-body table (also on Mandatory Disclosures) and the three management cards on About; existing static leadership remains when the API is not configured. Notice details are scoped similarly and linked from News only while published. Withdrawn or expired notices return 404. Faculty remains noindexed pending verified staff records.
- Existing canonical URLs remain on the CoE domain. `/sitemap-cms.xml` adds on-demand indexable routes, currently published article/notice URLs and timestamps. Existing static sitemap remains; robots.txt lists both.
- Responses are uncacheable at the site layer (`Cache-Control: no-store`), so approved edits/withdrawals are visible without a Git commit or Vercel build. Lists are paginated, scoped and normalized server-side; invalid/unpublished/cross-institute records are excluded.

## Reproduction

```bash
npm ci
npm run check
npm run build
node tests/cms-runtime.mjs
```

The fixture harness spawns a local synthetic API and Astro foreground server; no account resources, deployed sites, credentials or live data are touched. Optional browser verification uses a separate local Playwright installation:

```bash
COE_BROWSER_MODULE_ROOT=/path/to/playwright-project \
COE_CHROMIUM_EXECUTABLE=/path/to/chromium \
node tests/cms-runtime.mjs
```

The browser fixture tests five pages at 390px and 1440px. The runtime tests verify 14 local legacy articles, corrected PARAKH content, scoping, leadership, notices, sitemap, publish/edit/withdraw, wrong-institute/draft/legacy 404, outage, and suppression of internal review fields. The isolated build intentionally excluded archived admission-document binaries; their four protected redirect rules are untouched.

Do not merge/cut over until the central Worker contract, actual backfill and staged end-to-end test have been completed.
