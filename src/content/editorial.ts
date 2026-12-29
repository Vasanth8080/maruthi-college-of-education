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
      src: '/images/education/principal-shanmugaboopathi.jpg',
      alt: 'Portrait of Dr. P. S. Shanmugaboopathi',
      caption: 'Principal since 12 January 2017 (TNTEU approval dated 14.02.2017).',
      credit: 'https://maruthicollegeedu.org/images/principal_photo_new.jpg',
    },
    message: [
      'Dr. P. S. Shanmugaboopathi brings over ten years of academic and administrative experience across teacher education institutions and joined as Principal on 12 January 2017.',
      'He leads the faculty team in mentoring student-teachers for both classroom excellence and university research.',
    ],
    source: 'Principal and Profiles pages, maruthicollegeedu.org',
  },
  {
    id: 'edu-chairman-sundaram',
    name: 'Thiru M. Sundaram',
    qualification: 'B.Sc., B.Ed.',
    role: 'Chairman',
    institution: 'college-of-education',
    state: 'published',
    verification: 'VERIFIED',
    message: [
      'An enthusiastic agriculturist and industrialist, Thiru M. Sundaram has rendered dedicated service to the rural student community for over two decades.',
    ],
    source: 'maruthicollegeedu.org/profiles.html',
  },
  {
    id: 'edu-secretary-selvam',
    name: 'Thiru I. Selvam',
    role: 'Secretary',
    institution: 'college-of-education',
    state: 'published',
    verification: 'VERIFIED',
    message: [
      'An industrialist with over twenty years of experience in educational administration, guiding the institution’s academic planning and development.',
    ],
    source: 'maruthicollegeedu.org/profiles.html',
  },
  {
    id: 'edu-treasurer-rajavel',
    name: 'Thiru S. Rajavel',
    role: 'Treasurer',
    institution: 'college-of-education',
    state: 'published',
    verification: 'VERIFIED',
    message: [
      'Committed to social cause and rural upliftment, supporting fee concessions for economically deserving students and scholarships for top performers.',
    ],
    source: 'maruthicollegeedu.org/profiles.html',
  },
];
