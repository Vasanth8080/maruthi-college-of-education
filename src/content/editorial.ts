import type { EditorialItem, PersonRecord } from './types';

export const editorialItems: EditorialItem[] = [];

export const people: PersonRecord[] = [
  {
    id: 'edu-principal-shanmugaboopathi',
    name: 'Dr. P. S. Shanmugaboopathi',
    qualification: 'M.Sc., M.Ed., M.Phil., Ph.D.',
    role: 'Principal',
    institution: 'college-of-education',
    activeFrom: '2017-01-12',
    state: 'published',
    verification: 'VERIFIED',
    photo: {
      src: '/images/education/principal-shanmugaboopathi.webp',
      alt: 'Portrait of Dr. P. S. Shanmugaboopathi',
      caption: 'Archival portrait from the college’s earlier website',
      credit: 'https://maruthicollegeedu.org/images/principal_photo_new.jpg',
    },
    message: [
      'Dr. P. S. Shanmugaboopathi was identified as Principal at the July 2026 convocation. Contact the office for the current appointment.',
    ],
    source: 'College’s July 2026 convocation record and archival principal profile, maruthicollegeedu.org',
  },
  {
    id: 'edu-chairman-sundaram',
    name: 'Thiru M. Sundaram',
    role: 'Chairman',
    institution: 'college-of-education',
    state: 'published',
    verification: 'VERIFIED',
    photo: { src: '/images/about/trust/sundaram.webp', alt: 'Portrait of M. Sundaram, Chairman, Maruthi Educational Trust' },
    message: ['Chairman of Maruthi Educational Trust, which runs the college.'],
    source: 'List sent by the Trust office on 30 December 2026',
  },
  {
    id: 'edu-secretary-selvam',
    name: 'Thiru I. Selvam',
    role: 'Secretary',
    institution: 'college-of-education',
    state: 'published',
    verification: 'VERIFIED',
    photo: { src: '/images/about/trust/selvam.webp', alt: 'Portrait of I. Selvam, Secretary, Maruthi Educational Trust' },
    message: ['Secretary of Maruthi Educational Trust, which runs the college.'],
    source: 'List sent by the Trust office on 30 December 2026',
  },
  {
    id: 'edu-treasurer-rajavel',
    name: 'Thiru S. Rajavel',
    role: 'Treasurer',
    institution: 'college-of-education',
    state: 'published',
    verification: 'VERIFIED',
    photo: { src: '/images/about/trust/rajavel.webp', alt: 'Portrait of S. Rajavel, Treasurer, Maruthi Educational Trust' },
    message: ['Treasurer of Maruthi Educational Trust, which runs the college.'],
    source: 'List sent by the Trust office on 30 December 2026',
  },
];
