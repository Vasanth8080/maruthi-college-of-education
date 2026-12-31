/**
 * Statutory disclosures, NCTE/TNTEU/NAAC records, Vision/Mission/Quality Policy,
 * published mandatory documents (copied from maruthicollegeedu.org into public/documents/ on 29 Dec 2026), and Trust/Governing Body
 * details for Maruthi College of Education.
 */

export const recognitionSummary = {
  established: '2007',
  trust: 'Maruthi Educational Trust (founded 1995)',
  ncteInitialOrder: 'No. F.SRO/NCTE/B.Ed/2006-2007/8656',
  ncteInitialDate: '24/10/2006',
  bedCode: 'APS04476',
  bedIntake: '100 seats',
  bedTwoYearOrder: '1 May 2015',
  bedContinuation: '29 Nov 2021',
  medCode: 'SRCAPP3552',
  medIntake: '50 seats',
  medInitialOrder: 'No. F.SRO/NCTE/SRCAPP3552/M.Ed/TM/2017-2018/92089',
  medInitialDate: '1 Mar 2017',
  medContinuation: '29 Nov 2021',
  affiliation: 'Tamil Nadu Teachers Education University (TNTEU), Chennai',
  affiliationPeriod: '2025–26 to 2027–28',
  naacGrade: 'B Grade',
  naacYear: '2013–14',
};

export const visionAndMission = {
  vision:
    'To become one of the best Higher Education as well as Research Institutions that could observe and make admirable citizens of the country and thereby make the entire human race live with peace and prosperity on our Mother Earth.',
  mission: [
    {
      title: 'Mission Statement 1',
      text: 'Enriching the educational qualification and experience of the teaching faculty.',
    },
    {
      title: 'Mission Statement 2',
      text: 'Enhancing the infrastructure in such a way as to compete globally.',
    },
    {
      title: 'Mission Statement 3',
      text: 'Enabling student-teachers to develop finer qualities of the human race and establish a society with peaceful life.',
    },
  ],
  qualityPolicy:
    'Maruthi College of Education is dedicated in its attitude towards quality and academic devotion, primarily because we want to be ranked among the best institutions in the field of education. For us, Quality is not just another goal — it is our basic strategy for reaching excellence in education by contributing towards the holistic development of students continuously.',
};

export interface StatutoryDocument {
  title: string;
  category: 'Admissions' | 'Finance & Fees' | 'Approvals & Affiliation' | 'Staff & Library' | 'Safety & Publications';
  period: string;
  format: string;
  href: string;
}

export const publishedDocuments: StatutoryDocument[] = [
  {
    title: 'Fees Details 2023–24',
    category: 'Finance & Fees',
    period: '2023–24',
    format: 'PDF',
    href: '/documents/fees-details-2023-24.pdf',
  },
  {
    title: 'Fixed Deposit Receipt (FDR) — B.Ed & M.Ed',
    category: 'Finance & Fees',
    period: '2023',
    format: 'PDF',
    href: '/documents/fixed-deposit-receipt-2023.pdf',
  },
  {
    title: 'Audit Statement 2021–22',
    category: 'Finance & Fees',
    period: '2021–22',
    format: 'PDF',
    href: '/documents/audit-statement-2021-22.pdf',
  },
  {
    title: 'B.Ed Staff List',
    category: 'Staff & Library',
    period: '2023',
    format: 'PDF',
    href: '/documents/bed-staff-list-2023.pdf',
  },
  {
    title: 'M.Ed Staff List',
    category: 'Staff & Library',
    period: '2023',
    format: 'PDF',
    href: '/documents/med-staff-list-2023.pdf',
  },
  {
    title: 'Library Details 2023–24',
    category: 'Staff & Library',
    period: '2023–24',
    format: 'PDF',
    href: '/documents/library-details-2023-24.pdf',
  },
  {
    title: 'NCTE B.Ed Continuation Order (29 Nov 2021)',
    category: 'Approvals & Affiliation',
    period: '2021',
    format: 'PDF',
    href: '/documents/ncte-bed-continuation-order-2021.pdf',
  },
  {
    title: 'NCTE M.Ed Continuation Order (29 Nov 2021)',
    category: 'Approvals & Affiliation',
    period: '2021',
    format: 'PDF',
    href: '/documents/ncte-med-continuation-order-2021.pdf',
  },
  {
    title: 'TNTEU Affiliation Details (2018)',
    category: 'Approvals & Affiliation',
    period: '2018',
    format: 'PDF',
    href: '/documents/tnteu-affiliation-details-2018.pdf',
  },
  {
    title: 'TNTEU M.Ed Affiliation Order (2019)',
    category: 'Approvals & Affiliation',
    period: '2019',
    format: 'PDF',
    href: '/documents/tnteu-med-affiliation-2019.pdf',
  },
];

export const landAndBuildingRows = [
  { item: 'Campus Location', detail: 'NH 79, Manivizhundhan South (PO), Thalaivasal Taluk, Attur, Salem, Tamil Nadu 636 121' },
  { item: 'Campus', detail: 'A rural campus on NH 79, shared with the other Maruthi institutions, away from town traffic' },
  { item: 'Classrooms & Lecture Halls', detail: 'Lecture halls for the B.Ed and M.Ed classes' },
  { item: 'Multipurpose & Seminar Halls', detail: 'A multipurpose hall and a seminar hall for workshops, micro-teaching and college events' },
  { item: 'Staff & Administrative Rooms', detail: 'Principal’s office, administrative office, ladies’ staff room, gents’ staff room, and notice boards' },
  { item: 'Safety & Fire Compliance', detail: 'Fire Safety No Objection Certificate: a current certificate is being obtained from the college office' },
];

export const instructionalFacilityRows = [
  { facility: 'Library & Reading Room', spec: '8,053 books and 30 journals (2023–24); reading room seating 50 students' },
  { facility: 'Computer Laboratory / ICT Centre', spec: '20-seat ICT and computer centre (as listed on the college’s earlier website)' },
  { facility: 'Language Laboratory', spec: '20-seat headset-equipped Language Laboratory for English listening and speaking practice' },
  { facility: 'ICT Resource Centre', spec: 'LCD and OHP projectors, slide projectors, and audio-visual equipment with Audio Visual Technician' },
  { facility: 'Physical Science Laboratory', spec: 'Physics and Chemistry working/static models, apparatus, and chemicals for secondary and higher secondary experiments' },
  { facility: 'Biological Science Laboratory', spec: 'Microscopes, specimens, models, and apparatus for biology teaching practice' },
  { facility: 'Psychology Laboratory', spec: 'Psychological tests and apparatus for B.Ed and M.Ed practical curriculum' },
  { facility: 'Mathematics & Art/Craft Rooms', spec: 'Mathematics lab and Art & Craft room for teaching-aid preparation' },
  { facility: 'Sports & Playground', spec: 'Courts for Volleyball, Football, Basketball, Kabaddi, Handball, and Ball Badminton' },
];

export const statutoryCommittees = [
  {
    name: 'Anti-Ragging Committee & Squad',
    purpose:
      'Set up under the UGC regulations and the Tamil Nadu Prohibition of Ragging Act, to prevent ragging and act on any complaint.',
    contact: 'Principal’s Office, +91 97511 33133, maruthi.coe@gmail.com',
  },
  {
    name: 'Student Grievance Redressal Cell',
    purpose:
      'Takes complaints from student-teachers about studies, the office or campus life, in person or in writing.',
    contact: 'Principal & Grievance Cell, +91 97511 33133, admin@maruthicollegeedu.org',
  },
  {
    name: 'Internal Complaints Committee (ICC)',
    purpose:
      'Constituted under the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 to ensure a safe, respectful environment for women students and staff.',
    contact: 'College Office, +91 97511 33133, maruthi.coe@gmail.com',
  },
];

/**
 * Office-bearers and trustees of Maruthi Educational Trust, by role, in the
 * order the Trust office listed them. Same list as the group site's
 * /about/leadership/ page.
 */
export const governingBodySource = 'List sent by the Trust office on 30 December 2026';
export const governingBody = [
  { name: 'Thiru M. Sundaram', designation: 'Chairman' },
  { name: 'Thiru I. Selvam', designation: 'Secretary' },
  { name: 'Thiru S. Rajavel', designation: 'Treasurer' },
  { name: 'Thiru S. S. Prabbu', designation: 'Vice Chairman' },
  { name: 'Thiru P. R. Raja', designation: 'Joint Secretary' },
  { name: 'Thiru R. Elango', designation: 'Joint Treasurer' },
  { name: 'Thiru M. Ramasamy', designation: 'Trustee' },
  { name: 'Thiru A. Govindasamy', designation: 'Trustee' },
  { name: 'Thiru S. Sivaprakasam', designation: 'Trustee' },
];

/** TNTEU Continuation of Provisional Affiliation, sent by the college office on 31 Dec 2026. */
export const affiliation = {
  university: 'Tamil Nadu Teachers Education University (TNTEU), Chennai',
  order: 'TNTEU/R/Cont. Affln./2025/01669',
  date: '19 November 2025',
  period: '2025–26 to 2027–28',
  collegeCode: '11817',
  bed: 100,
  med: 50,
};

/** University results of the last batch, from the college office's information sheets (Dec 2026). */
export const results = {
  source: 'college office’s B.Ed and M.Ed information sheets, December 2026',
  bed: { batch: '2024–2026', appeared: 75, passed: 65, percent: '87%', distinction: 43, firstClass: 22 },
  med: { batch: '2024–2026', appeared: 50, passed: 41, percent: '82%', distinction: 41 },
};
