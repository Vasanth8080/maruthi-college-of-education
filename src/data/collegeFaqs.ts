import type { Verified } from './types';
import { site } from './site';

interface Faq {
  q: string;
  a: Verified<string>;
}
const ok = (value: string, source: string): Verified<string> => ({ value, status: 'VERIFIED', source });
const phone = site.transportPhone.display;
const bus = ok(
  `Maruthi runs its own buses to the towns and villages around. Tell us your area by WhatsApp or call transport on ${phone} to check routes and timings.`,
  'Campus transport arrangements',
);

export const educationFaqs: Faq[] = [
  {
    q: 'I have a B.Com. Can I do B.Ed?',
    a: ok(
      'Not with the B.Com alone. You need a master’s degree in the same subject with at least 50%. The same rule covers Economics.',
      'src/data/bedGuide.ts, G.O. (D) No. 144 dated 18 June 2026',
    ),
  },
  {
    q: 'Which marks count?',
    a: ok(
      'For standard undergraduate routes, use Part III major and allied subject marks, excluding language papers. Relevant postgraduate and engineering qualifications have separate criteria. Read the B.Ed eligibility guide; marks are not rounded up.',
      'B.Ed page, G.O. (D) No. 144 dated 18 June 2026',
    ),
  },
  {
    q: 'Will I teach in a real school during the course?',
    a: ok(
      'Yes. The NCTE framework includes four weeks of school observation and related activities in the first year. TNTEU schedules the 16-week supervised school internship in Semester III.',
      'NCTE annual report 2015–16; TNTEU B.Ed teaching practice circular dated 7 September 2026',
    ),
  },
  { q: 'Is there a college bus near me?', a: bus },
  { q: 'Is hostel accommodation available?', a: ok('Boys and girls have separate hostel accommodation. College students are accommodated separately from school pupils. Contact the college office for room availability and fees.', 'Trust confirmation, 25 December 2026') },
  {
    q: 'What should I bring for admission?',
    a: ok(
      'Your degree or provisional certificate, the degree’s consolidated mark sheet, transfer certificate, community certificate if you have one, Aadhaar card and four passport-size photos.',
      'src/data/admissions.ts (documents)',
    ),
  },
];

export const faqJsonLd = (items: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items
    .filter((f) => f.a.status === 'VERIFIED')
    .map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.value } })),
});

export const marketingEducationFaqs: Faq[] = [
  {
    q: 'How does B.Ed prepare me to teach?',
    a: ok(
      'B.Ed helps you transform subject knowledge into classroom practice through lesson planning, questioning, assessment and supervised school experience. You learn to explain ideas and understand how pupils learn.',
      'B.Ed teaching practice guide, NCTE framework',
    ),
  },
  {
    q: 'What can I do after B.Ed?',
    a: ok(
      'Explore teaching roles relevant to your subject and school level. Prepare for TET or other recruitment requirements where applicable, or pursue further education such as M.Ed.',
      'Education careers and B.Ed programme',
    ),
  },
  {
    q: 'Why should I pursue M.Ed?',
    a: ok(
      'M.Ed develops a deeper understanding of curriculum, research and educational practice. It is a pathway for those interested in further study, teacher education and educational leadership, with the relevant qualifications and experience.',
      'M.Ed programme and education careers',
    ),
  },
  ...educationFaqs,
];
