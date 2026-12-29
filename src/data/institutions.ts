import type { Institution, InstitutionId } from './types';
import { site, admissionContact } from './site';
import { logos, photos } from './media';

export const institutions: Institution[] = [
  {
    id: 'college-of-education',
    officialName: 'Maruthi College of Education',
    shortName: 'College of Education',
    category: 'Teacher Education',
    active: true,
    proposition: 'B.Ed with school teaching practice; M.Ed with education research and professional development.',
    summary:
      'Teacher education for graduates (B.Ed) and B.Ed holders (M.Ed). B.Ed students develop classroom practice through at least 20 weeks of school internships; M.Ed students deepen their understanding of research, curriculum and education.',
    url: '/',
    admissionsUrl: '/admissions/',
    accent: 'var(--c-edu)',
    image: photos.eduBuilding.src,
    imageAlt: photos.eduBuilding.alt,
    logo: logos['college-of-education'],
    headName: {
      value: 'Dr. P. S. Shanmugaboopathi',
      status: 'VERIFIED',
      source: 'maruthicollegeedu.org/profiles.html (Principal since 12.01.2017)',
    },
    headTitle: 'Principal',
    phones: [admissionContact('college-of-education').display, '04282-230880'],
    email: site.email,
    website: { label: 'maruthiinstitutions.org', href: 'https://maruthiinstitutions.org/' },
  },
];

export const institutionById = (id: InstitutionId): Institution => {
  const found = institutions.find((i) => i.id === id);
  if (!found) throw new Error(`Unknown institution: ${id}`);
  return found;
};
