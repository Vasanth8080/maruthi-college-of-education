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
