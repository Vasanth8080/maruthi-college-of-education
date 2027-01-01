# Maruthi College of Education

Dedicated website for **Maruthi College of Education** (Attur, Salem, Tamil Nadu) — established in 2007 by Maruthi Educational Trust, recognised by NCTE (`No. F.SRO/NCTE/B.Ed/2006-2007/8656`), affiliated to Tamil Nadu Teachers Education University (TNTEU), Chennai, and accredited with NAAC 'B' Grade (2013–14).

Built with Astro 7, strict TypeScript, and the Maruthi Institutions design system (`Inter` + `Source Serif 4`, Forest & Marigold palette with `--c-edu` accent).

## Commands

```bash
npm install
npm run dev
npm run check
npm run build
```

## Key Sections

- `/` — College of Education overview, B.Ed & M.Ed pathways, eligibility checker, 20-week school internship, facilities, FAQs, and campus news
- `/about/` — History (est. 2007), Vision, Mission, Quality Policy, Management & Principal profiles
- `/programmes/`, `/programmes/bed/`, `/programmes/med/` — B.Ed and M.Ed programme guides, eligibility, subject mapping, and TNTEU frameworks
- `/teaching-practice/`, `/academics/`, `/careers/` — School internship, curriculum, and teaching/TET career routes
- `/admissions/` — Eligibility, documents, Trust scholarships/concessions, and WhatsApp enquiry form
- `/naac/` — NAAC 'B' Grade accreditation, Quality Policy, and TNTEU affiliation records
- `/mandatory-disclosures/` — NCTE recognition details, published statutory documents, land & instructional facilities, and statutory committees
- `/facilities/`, `/student-life/`, `/news/`, `/contact/` — Laboratories, library, campus life, news archive, and contact details
- `/faculty/` (noindex until the current list arrives), `/privacy/`, `/terms/`, `404`

## How content works

- Facts carry a verification status (`src/data/types.ts`). Production shows only VERIFIED; previews also show PENDING items with a badge.
- `src/data/needs.ts` lists what the college office still owes. Pages show these as "Pending" notes on previews only.
- Teaching Practice, Academics, Careers, Facilities, Student Life and Faculty are data pages in `src/data/pages/education.ts`, rendered by `src/pages/[...slug].astro`.
- Statutory PDFs live in `public/documents/` (copied from the old site on 29 Dec 2026); `vercel.json` redirects the old PDF addresses to them.
- Mobile number only on the site; no landlines.
- Branches named `public-site-*` get Vercel preview deployments.

## Isolated Cloudflare CMS preview

The regular `npm run build` / Vercel setup remains the default (and uses local
content when no live CMS URL is configured). The Cloudflare preview uses its
own Astro adapter/configuration and a named Workers.dev deployment. It does not
change public-domain routing, production hosting or CMS data.

With an authorized Cloudflare CLI account selected:

```sh
npm ci
npm run build:cloudflare-preview
npm run deploy:cloudflare-preview
npm run verify:cloudflare-preview
```

The preview Worker uses the staging CMS **origin** via the public read-only API
and sets `X-Robots-Tag: noindex, nofollow` for dynamic and static routes. Preview
robots.txt disallows crawling. No staff credentials, tokens, R2/D1 bindings or
secrets are needed by the public reader. News, notices and approved leadership
render on demand; other pages remain static, and a configured API is authoritative
(no resurrection of withdrawn local content).

Same-account previews read via the narrowly scoped CONTENT_DESK service binding; the public CMS origin remains for media links.
