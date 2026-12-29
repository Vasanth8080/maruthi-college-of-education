/**
 * Statutory disclosures, NCTE/TNTEU/NAAC records, Vision/Mission/Quality Policy,
 * published mandatory documents (hosted on maruthicollegeedu.org), and Trust/Governing Body
 * details for Maruthi College of Education.
 */

export const recognitionSummary = {
  established: '2007',
  trust: 'Maruthi Educational Trust (founded 1996)',
  ncteInitialOrder: 'No. F.SRO/NCTE/B.Ed/2006-2007/8656',
  ncteInitialDate: '24/10/2006',
  bedCode: 'APS04476',
  bedIntake: '100 seats',
  bedContinuation: '29 Nov 2021 · 1 Nov 2023',
  medCode: 'SRCAPP3552',
  medIntake: '50 seats',
  medContinuation: '29 Nov 2021',
  affiliation: 'Tamil Nadu Teachers Education University (TNTEU), Chennai',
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
    title: 'B.Ed Admission List 2022–23',
    category: 'Admissions',
    period: '2022–23',
    format: 'PDF',
    href: 'https://maruthicollegeedu.org/2023/Feb/B.ED%202022-2023.pdf',
  },
  {
    title: 'M.Ed Admission List 2022–23',
    category: 'Admissions',
    period: '2022–23',
    format: 'PDF',
    href: 'https://maruthicollegeedu.org/2023/Feb/M.Ed%202022-2023.pdf',
  },
  {
    title: 'Fees Details 2023–24',
    category: 'Finance & Fees',
    period: '2023–24',
    format: 'PDF',
    href: 'https://maruthicollegeedu.org/2023/Jun/FeesDetails_2023-24.pdf',
  },
  {
    title: 'Fixed Deposit Receipt (FDR) — B.Ed & M.Ed',
    category: 'Finance & Fees',
    period: '2023',
    format: 'PDF',
    href: 'https://maruthicollegeedu.org/2023/Feb/FDR.pdf',
  },
  {
    title: 'Audit Statement 2021–22',
    category: 'Finance & Fees',
    period: '2021–22',
    format: 'PDF',
    href: 'https://maruthicollegeedu.org/2023/Feb/Auditing%20statement%202021-22.pdf',
  },
  {
    title: 'B.Ed Staff List',
    category: 'Staff & Library',
    period: '2023',
    format: 'PDF',
    href: 'https://maruthicollegeedu.org/2023/Feb/B.Ed%20Staff%20List.pdf',
  },
  {
    title: 'M.Ed Staff List',
    category: 'Staff & Library',
    period: '2023',
    format: 'PDF',
    href: 'https://maruthicollegeedu.org/2023/Feb/M.Ed%20Staff%20List.pdf',
  },
  {
    title: 'Library Details 2023–24',
    category: 'Staff & Library',
    period: '2023–24',
    format: 'PDF',
    href: 'https://maruthicollegeedu.org/2023/Jun/LibraryDetails_2023-24.pdf',
  },
  {
    title: 'Fire Safety No Objection Certificate (Fire NOC)',
    category: 'Safety & Publications',
    period: '2023',
    format: 'JPG',
    href: 'https://maruthicollegeedu.org/2023/Feb/Fire%20NOC.jpg',
  },
  {
    title: 'Maruthi Institutions Magazine 2021–22',
    category: 'Safety & Publications',
    period: '2021–22',
    format: 'PDF',
    href: 'https://maruthicollegeedu.org/2023/Feb/Magazine%202021-2022.pdf',
  },
  {
    title: 'NCTE B.Ed Continuation Order (29 Nov 2021)',
    category: 'Approvals & Affiliation',
    period: '2021',
    format: 'PDF',
    href: 'https://maruthicollegeedu.org/images/Aug22/NCTE_B.Ed_Order.pdf',
  },
  {
    title: 'NCTE M.Ed Continuation Order (29 Nov 2021)',
    category: 'Approvals & Affiliation',
    period: '2021',
    format: 'PDF',
    href: 'https://maruthicollegeedu.org/images/Aug22/NCTE_M.Ed_Order.pdf',
  },
  {
    title: 'TNTEU Affiliation Details (2018)',
    category: 'Approvals & Affiliation',
    period: '2018',
    format: 'PDF',
    href: 'https://maruthicollegeedu.org/tnteu_details_2018.pdf',
  },
  {
    title: 'TNTEU M.Ed Affiliation Order (2019)',
    category: 'Approvals & Affiliation',
    period: '2019',
    format: 'PDF',
    href: 'https://maruthicollegeedu.org/MEd_Affiliation_Letter_2019.pdf',
  },
];

export const landAndBuildingRows = [
  { item: 'Campus Location', detail: 'NH 79, Manivizhundhan South (PO), Thalaivasal Taluk, Attur, Salem, Tamil Nadu 636 121' },
  { item: 'Land & Building Standard', detail: 'Spacious campus constructed as per statutory norms laid down by NCTE and TNTEU, away from city noise and pollution' },
  { item: 'Classrooms & Lecture Halls', detail: 'Well-ventilated lecture halls with seating and natural light for B.Ed and M.Ed cohorts' },
  { item: 'Multipurpose & Seminar Halls', detail: 'Dedicated multipurpose hall and seminar hall for workshops, micro-teaching, and academic events' },
  { item: 'Staff & Administrative Rooms', detail: 'Principal’s office, administrative office, ladies’ staff room, gents’ staff room, and notice boards' },
  { item: 'Safety & Fire Compliance', detail: 'Fire Safety No Objection Certificate (Fire NOC) published in mandatory documents' },
];

export const instructionalFacilityRows = [
  { facility: 'Library & Reading Room', spec: '8,053 books and 30 journals (2023–24); reading room seating 50 students' },
  { facility: 'Computer Laboratory / ICT Centre', spec: '20-seat ICT & Computer Centre maintained by qualified staff, open during and after class hours' },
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
      'Maintains a ragging-free campus in accordance with UGC / NCTE / Tamil Nadu Prohibition of Ragging regulations. Monitors common areas, buses, and hostels.',
    contact: 'Principal’s Office · 04282-230880 · maruthi.coe@gmail.com',
  },
  {
    name: 'Student Grievance Redressal Cell',
    purpose:
      'Receives and resolves academic, administrative, or campus-life concerns from student-teachers. Physical complaint boxes are maintained on campus alongside direct office access.',
    contact: 'Principal & Grievance Cell · 04282-230880 · admin@maruthicollegeedu.org',
  },
  {
    name: 'Internal Complaints Committee (ICC)',
    purpose:
      'Constituted under the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 to ensure a safe, respectful environment for women students and staff.',
    contact: 'College Office · 04282-230880 · maruthi.coe@gmail.com',
  },
];

export const governingBody = [
  { name: 'Thiru M. Ramasamy', designation: 'Chairman (Trust Board)' },
  { name: 'Thiru S. Sivaprakasam', designation: 'Vice-Chairman' },
  { name: 'Thiru S. S. Prabhu', designation: 'Secretary (Trust Board)' },
  { name: 'Thiru R. Elango', designation: 'Joint Secretary' },
  { name: 'Thiru S. Rajavel', designation: 'Treasurer' },
  { name: 'Thiru A. Govindasamy', designation: 'Executive Member' },
  { name: 'Thiru P. R. Raja, B.Com.', designation: 'Executive Member' },
  { name: 'Thiru M. Sundaram, B.Sc., B.Ed.', designation: 'Chairman (Institution) & Executive Member' },
];
