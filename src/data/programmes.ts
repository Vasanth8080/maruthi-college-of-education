import type { Programme } from './types';

export const educationRecognition: Record<string, {
  intake: number;
  order: string;
  reference: string;
  initialOrder?: string;
  continuationPdf: string;
}> = {
  bed: {
    intake: 100,
    order: '1 Nov 2023',
    reference: 'APS04476',
    initialOrder: 'No. F.SRO/NCTE/B.Ed/2006-2007/8656 (Dated 24/10/2006)',
    continuationPdf: 'https://maruthicollegeedu.org/images/Aug22/NCTE_B.Ed_Order.pdf',
  },
  med: {
    intake: 50,
    order: '29 Nov 2021',
    reference: 'SRCAPP3552',
    continuationPdf: 'https://maruthicollegeedu.org/images/Aug22/NCTE_M.Ed_Order.pdf',
  },
};

export const educationRecognitionSource =
  'https://web.ncte.gov.in/page-regional-committee-institution-lists-hindi/32/tamil-nadu?page=30';

export const educationProgrammes: Programme[] = [
  {
    id: 'bed',
    institution: 'college-of-education',
    officialName: 'Bachelor of Education (B.Ed)',
    shortName: 'B.Ed',
    descriptor: 'Two-year teacher education programme for graduates.',
    duration: { value: '2 years', status: 'VERIFIED', source: 'NCTE Regulations 2014 (two-year B.Ed)' },
    entryLevel: "Bachelor's or Master's degree",
    intake: { value: 100, status: 'VERIFIED', source: 'NCTE order No. F.SRO/NCTE/B.Ed/2006-2007/8656 & APS04476' },
    approvalStatus: {
      value: 'NCTE Recognised (APS04476) · Affiliated to TNTEU, Chennai',
      status: 'VERIFIED',
      source: 'maruthicollegeedu.org & NCTE order listing',
    },
    activeYear: '2026–27',
    url: '/programmes/bed/',
  },
  {
    id: 'med',
    institution: 'college-of-education',
    officialName: 'Master of Education (M.Ed)',
    shortName: 'M.Ed',
    descriptor: 'Two-year postgraduate programme for B.Ed holders.',
    duration: { value: '2 years', status: 'VERIFIED', source: 'NCTE Regulations 2014 (two-year M.Ed)' },
    entryLevel: 'B.Ed (or equivalent)',
    intake: { value: 50, status: 'VERIFIED', source: 'NCTE order SRCAPP3552 (29 Nov 2021)' },
    approvalStatus: {
      value: 'NCTE Recognised (SRCAPP3552) · Affiliated to TNTEU, Chennai',
      status: 'VERIFIED',
      source: 'maruthicollegeedu.org & NCTE order listing',
    },
    activeYear: '2026–27',
    url: '/programmes/med/',
  },
];
