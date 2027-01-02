/**
 * Maruthi College of Education: data-driven pages, rendered by src/pages/[...slug].astro.
 * Adapted from the group site (Vasanth8080/maruthi-website, src/data/pages/education.ts).
 *
 * Programme rules follow NCTE Regulations 2014 (two-year B.Ed and M.Ed) and the
 * TNTEU B.Ed semester framework and 23 January 2025 internship circular
 * (16-week Semester III school internship). Affiliation: Tamil Nadu
 * Teachers Education University (maruthicollegeedu.org; TNTEU affiliated
 * colleges list). Teacher eligibility: TRB Tamil Nadu (TNTET).
 */
import type { PageContent } from './types';
import { hostelFacilityBlock } from '../hostel';
import { site } from '../site';
import { photos } from '../media';

const inst = 'college-of-education' as const;
const enquiry = { label: 'Admission Enquiry', href: '/admissions/#enquire' };
const visit = { label: 'Visit campus', href: '/contact/' };

export const educationPages: PageContent[] = [
  {
    path: '/teaching-practice/',
    title: 'Teaching Practice',
    description: 'How student-teachers learn to teach in the two-year B.Ed at Maruthi College of Education: lesson planning, practice teaching and a 16-week school internship.',
    heading: 'Learning to teach, in real classrooms',
    lede: 'NCTE’s two-year B.Ed framework includes four weeks of school observation and related activities in the first year and at least 16 weeks of supervised school internship in the second year. TNTEU schedules the internship in Semester III.',
    photo: photos.eduNas,
    photoFrame: 'wide',
    photoCaption: 'Student-teachers at survey training given by DIET faculty, November 2024',
    institution: inst,
    primary: enquiry,
    secondary: { label: 'About the B.Ed', href: '/programmes/bed/' },
    blocks: [
      {
        "kind": "cards",
        "title": "From knowing a subject to teaching it",
        "cols": 3,
        "intro": "Skills you develop as a student-teacher.",
        "items": [
          {
            "title": "Plan a lesson",
            "text": "For example, a Mathematics graduate can plan how to introduce fractions using objects and pictures before symbols."
          },
          {
            "title": "Check understanding",
            "text": "Ask learners to explain their answer, notice common errors and adjust the next example."
          },
          {
            "title": "Improve through reflection",
            "text": "Use observations and feedback to make a second lesson clearer and more suitable for the class."
          }
        ]
      },
      {
        kind: 'steps',
        title: 'How school experience builds over two years',
        variant: 'alt',
        items: [
          { title: 'Learn the skills', text: 'In college you learn how children learn, how to plan a lesson and how to explain, question and use the board and teaching aids well.' },
          { title: 'Practise with peers', text: 'You try out teaching skills in short sessions and get feedback before you face a real class.' },
          { title: 'Observe teaching', text: 'Watch demonstration lessons and learn how a classroom works; the NCTE framework includes four weeks of school observation and related activities in the first year.' },
          { title: 'Third-semester internship', text: 'Sixteen weeks of supervised school internship: practise teaching regular lessons and improve through feedback.' },
          { title: 'Reflect and improve', text: 'After lessons you look back at what worked and what didn’t, and plan the next one better.' },
        ],
        needs: ['edu-practice-schools'],
      },
      {
        kind: 'list',
        title: 'What you do during the internship',
        style: 'check',
        items: [
          'Teach at two levels: Classes 6–8 and Classes 9–10 (Classes 11–12 if you hold a master’s degree).',
          'Prepare about 50 lesson plans, 25 for each level.',
          'Prepare teaching aids and achievement tests.',
          'Obtain the School Internship Completion Certificate from the headmaster for submission by the college to TNTEU.',
        ],
        note: 'College office’s December 2026 B.Ed information sheet and TNTEU B.Ed regulations (2021–22); the university rules for your admission batch apply.',
      },
      {
        kind: 'split',
        title: 'Out in local schools: Ennum Ezhuthum, 2024',
        id: 'school-experience',
        paras: [
          'Ennum Ezhuthum is the Tamil Nadu Government’s programme to help young children read, write and use numbers. Our B.Ed students were trained by DIET faculty and then assessed children in schools in Pethanaickenpalayam block between 24 July and 1 August 2024.',
          'On 23 and 28 November 2024, DIET faculty trained them for the national school survey, PARAKH Rashtriya Sarvekshan, which was held on 4 December 2024 for Classes 3, 6 and 9.',
        ],
        photo: photos.eduEnnum,
        link: { label: 'Read about the Ennum Ezhuthum work', href: '/news/coe-ennum-ezhuthum-2024/' },
      },
      {
        kind: 'split',
        id: 'classroom-activities',
        title: 'Learning to teach with an abacus',
        reverse: true,
        variant: 'alt',
        paras: ['On 14 February 2025, B.Ed and M.Ed students took part in a one-day abacus training programme in the college seminar hall. The abacus offers a way for young children to see and move numbers as they learn.'],
        photo: photos.eduAbacus,
        link: { label: 'Read about the February 2025 programme', href: '/news/coe-abacus-training-2025/' },
      },
      {
        kind: 'split',
        title: 'Learning through activities',
        paras: ['On 24 February 2024, B.Ed and M.Ed students worked in groups in the college seminar hall, including making models from old newspapers. These documented sessions show how students explored activity-based learning.'],
        photo: photos.eduActivityModels,
        link: { label: 'Read about the February 2024 activities', href: '/news/coe-brain-based-activities-2024/' },
      },
      {
        kind: 'cards',
        title: 'What teaching practice develops',
        cols: 3,
        variant: 'alt',
        items: [
          { title: 'Confidence in front of a class', text: 'Supervised classroom teaching and feedback.' },
          { title: 'Planning and improving lessons', text: 'A habit of planning each lesson for the students in front of you.' },
          { title: 'A record of your teaching', text: 'Lesson plans and reflection records support the supervised internship.' },
        ],
      },
      {
        kind: 'sources',
        items: [
          { label: 'NCTE annual report 2015–16 (school internship framework)', href: 'https://ncte.gov.in/Website/PDF/AnnualReport/2015-16.pdf#page=15' },
          { label: 'TNTEU school internship circular (23 January 2025)', href: 'https://tnteu.ac.in/admin/file_storage/cms/School_intenship_certificate_2025.pdf.pdf#page=1' },
          { label: 'TNTEU teaching practice circular (7 September 2026)', href: 'https://www.tnteu.ac.in/admin/file_storage/cms/Teaching%20Practice%20circular%2007.09.2026.pdf.pdf#page=2' },
        ],
      },
    ],
    cta: { headline: 'Ready to become a teacher?', text: 'Check your degree and marks against the published admission rules.', primary: enquiry, secondary: visit },
  },

  {
    path: '/academics/',
    title: 'Academics',
    description: 'Explore B.Ed and M.Ed studies at Maruthi College of Education and the published Tamil Nadu Teachers Education University frameworks.',
    heading: 'What you will study',
    lede: 'Two distinct programmes under Tamil Nadu Teachers Education University (TNTEU): B.Ed develops school teaching skills; M.Ed extends those foundations into research, curriculum and teacher education.',
    photo: photos.eduReadingRoom,
    institution: inst,
    primary: enquiry,
    secondary: { label: 'Teaching practice', href: '/teaching-practice/' },
    blocks: [
      {
        kind: 'split',
        title: 'B.Ed: learning to teach',
        paras: ['Two years of professional teacher education for eligible graduates. The programme connects subject knowledge with lesson planning, child development, assessment and supervised school experience.'],
        photo: photos.eduLanguageLab,
        link: { label: 'Programme details and eligibility', href: '/programmes/bed/' },
      },
      {
        kind: 'cards',
        title: 'B.Ed curriculum areas',
        variant: 'alt',
        cols: 3,
        items: [
          { title: 'Learners and learning', text: 'How children grow and learn, and how to support learners who differ.' },
          { title: 'Teaching your subjects', text: 'The December 2026 college office sheet lists seven B.Ed pedagogy subjects: Tamil, English, Mathematics, Physical Science, Biological Science, History and Computer Science.' },
          { title: 'Education in society', text: 'Schools, curriculum, assessment and the role of the teacher.' },
          { title: 'Skills for the classroom', text: 'Explore communication, ICT and teaching aids, inclusive education and classroom practice under the TNTEU framework.' },
          { title: 'School experience and internship', text: 'Four weeks of first-year school observation and related activities under the NCTE framework; 16-week supervised internship in Semester III under TNTEU.', href: '/teaching-practice/' },
          { title: 'Assessment', text: 'Internal work and university examinations as per TNTEU.' },
        ],
        needs: ['edu-optional-subjects'],
      },
      {
        kind: 'split',
        title: 'M.Ed: educational research and teacher education',
        paras: [
          'Over two years, the postgraduate programme develops curriculum, assessment and educational research knowledge. The TNTEU framework describes research topics, proposals, tools, data collection, analysis and viva across four semesters.',
          'The college office supplied two recent dissertation topics: teaching aptitude of B.Ed students, and problems faced by school students.'
        ],
        photo: photos.eduMedViva,
        link: { label: 'Explore M.Ed research and eligibility', href: '/programmes/med/' },
        reverse: true,
      },
      { kind: 'sources', intro: 'Published university frameworks. Academic-year regulations govern the applicable syllabus.', items: [{ label: 'TNTEU B.Ed CBCS regulations and syllabus (2021–22)', href: 'https://tnteu.ac.in/admin/file_storage/cms/B.Ed%20Regulations%20and%20Syllabus%20Semester%20%20Pattern%20%202021-2022.pdf.pdf#page=6' }, { label: 'TNTEU B.Ed syllabus portal', href: 'https://www.tnteu.ac.in/bed_syllabus.php' }, { label: 'TNTEU M.Ed syllabus portal', href: 'https://www.tnteu.ac.in/med_syllabus.php' }, { label: 'TNTEU M.Ed proposal circular (2025–27 batch, dated 3 March 2026)', href: 'https://www.tnteu.ac.in/admin/file_storage/cms/M.Ed%20Proposal%20%282025-2027%20Batch%29%20-%20Circular%20-%20%28WEB%20POST%29%20-%2003.03.2026.pdf#page=1' }] },
    ],
  },

  {
    path: '/careers/',
    title: 'Careers in Education',
    description: 'Where a B.Ed or M.Ed can lead: school teaching, the Teacher Eligibility Test (TET), private and government schools, teacher education and more.',
    heading: 'Teaching careers and further study',
    lede: 'A B.Ed prepares you to teach in schools. For posts that require a Teacher Eligibility Test or recruitment examination, plan for those alongside your qualification.',
    photo: photos.eduConvocation,
    photoFrame: 'wide',
    photoCaption: 'Ninth convocation, Maruthi College of Education, July 2026',
    institution: inst,
    primary: enquiry,
    secondary: { label: 'About the B.Ed', href: '/programmes/bed/' },
    blocks: [
      {
        kind: 'cards',
        title: 'Explore career routes',
        cols: 3,
        items: [
          { title: 'Teaching in private schools', text: 'B.Ed may qualify graduates to apply for relevant private-school teaching roles, depending on subject, school level and employer requirements.' },
          { title: 'Government school teaching', text: 'For posts recruited through the Teachers Recruitment Board in Tamil Nadu, check the relevant notification for required qualifications, TET and recruitment examinations.' },
          { title: 'Tuition and coaching', text: 'Many teachers also guide students through tuition centres and coaching.' },
          { title: 'Teacher education (after M.Ed)', text: 'An M.Ed can lead to teaching in colleges of education, together with other qualifications required for the post.' },
          { title: 'Education support roles', text: 'Curriculum, content and training roles in schools and education organisations.' },
          { title: 'Higher studies', text: 'M.Ed or Ph.D. in education for those who want to research and teach further.' },
        ],
        needs: ['edu-outcomes'],
      },
      {
        kind: 'split',
        title: 'Graduates at the 2026 convocation',
        paras: ['On 26 July 2026, the college held its ninth convocation for the B.Ed batches of 2021–23 and 2022–24 and the M.Ed batch of 2020–22. '],
        photo: photos.eduConvocationCeremony,
        variant: 'alt',
        link: { label: 'Read about the convocation', href: '/news/coe-ninth-convocation-2026/' },
      },
      {
        kind: 'prose',
        title: 'Teacher Eligibility Test (TET) and recruitment',
        paras: [
          'In Tamil Nadu the Teacher Eligibility Test (TNTET) is conducted by the Teachers Recruitment Board. The TET has two papers. Eligible B.Ed graduates may take Paper II, for teaching Classes 6 to 8; the TET certificate is valid for life. Passing TET does not guarantee a job. Check the recruitment notification for the requirements of the post.',
        ],
        variant: 'alt',
      },
      {
        kind: 'sources',
        items: [
          { label: 'Teachers Recruitment Board, Tamil Nadu', href: 'https://www.trb.tn.gov.in/', note: 'TNTET and recruitment' },
          { label: 'CTET (CBSE)', href: 'https://ctet.nic.in/' },
        ],
      },
    ],
  },

  {
    path: '/facilities/',
    title: 'Facilities',
    description: 'Labs and learning spaces at Maruthi College of Education: language, science and psychology labs, ICT centre, library, seminar hall and sports courts.',
    heading: 'Spaces for learning to teach',
    lede: 'Student-teachers practise speaking, planning and teaching in the college’s classrooms and labs, including computer and language labs previously listed with 20 stations each.',
    photo: photos.eduLibrary,
    institution: inst,
    primary: visit,
    secondary: enquiry,
    blocks: [
      {
        kind: 'cards',
        title: 'What the college has',
        cols: 3,
        items: [
          { title: 'Computer lab', text: 'Earlier college facility records list room for 20 students at a time.' },
          { title: 'Language lab', text: 'Earlier college facility records list headset stations for 20 students at a time.' },
          { title: 'Science labs', text: 'A physical science lab with physics and chemistry apparatus, and a biology lab.' },
          { title: 'Psychology lab', text: 'For the tests and experiments in the psychology papers.' },
          { title: 'ICT resource centre', text: 'Projectors and equipment for preparing and presenting lessons.' },
          { title: 'Library', text: '8,053 books and 30 journals (2023–24), with a reading room that seats 50.' },
          { title: 'Seminar and multipurpose halls', text: 'For seminars, workshops and college events.' },
          { title: 'Sports', text: 'Courts for volleyball, football, basketball, kabaddi, handball and ball badminton.' },
          { title: 'College bus', text: 'Shared Maruthi buses from the surrounding towns and villages. Call the transport office on '+site.transportPhone.display+' to check routes and timings.' },
        ],
        needs: ['edu-facilities'],
      },
      {
        kind: 'photos',
        title: 'A look around',
        variant: 'alt',
        photos: [
          { photo: photos.eduLibrary, caption: 'Library' },
          { photo: photos.eduReadingRoom, caption: 'Reading room' },
          { photo: photos.eduLanguageRoom, caption: 'Language lab' },
          { photo: photos.eduSeminarHall, caption: 'Seminar hall' },
          { photo: photos.eduBiologyLab, caption: 'Biology lab' },
          { photo: photos.eduPsychologyLab, caption: 'Psychology lab' },
          { photo: photos.eduIct, caption: 'ICT resource centre' },
          { photo: photos.eduStudentTeachers, caption: 'Student-teachers of the college' },
          { photo: photos.eduBuilding, caption: 'The college building' },
        ],
      },
      { kind: 'prose', title: 'Come and see', paras: ['Arrange a visit with the office to see the classrooms, labs and library. '] },
      hostelFacilityBlock('college-of-education'),
    ],
  },

  {
    path: '/student-life/',
    title: 'Student Life',
    description: 'Student life at Maruthi College of Education: a calm campus near Attur, college buses and events across the Maruthi campus.',
    heading: 'Campus life near Attur',
    lede: 'Campus life at Manivizhundan South combines teacher education, college programmes, celebrations and shared campus facilities. Separate accommodation and college buses support students travelling from surrounding towns and villages.',
    photo: photos.eduPongal2026,
    photoFrame: 'wide',
    photoCaption: 'Pongal in the college courtyard, January 2026',
    institution: inst,
    primary: visit,
    secondary: enquiry,
    blocks: [
      {
        kind: 'photos',
        title: 'College life in photographs',
        photos: [
          { photo: photos.eduPongal2026, caption: 'Pongal in the courtyard, January 2026' },
          { photo: photos.eduOotyOffice, caption: 'Educational tour to Ooty' },
          { photo: photos.eduConvocationCeremony, caption: 'Ninth convocation, July 2026' },
        ],
        needs: ['gallery-photos'],
      },
      { kind: 'editorial', title: 'Latest from the college', institution: inst, limit: 9, emptyText: 'Seminars, events and news from the college will appear here as they are published.', variant: 'alt' },
      { kind: 'links', title: 'Campus resources', items: [{ label: 'All news and events', href: '/news/', text: 'Convocations, school assessments, celebrations and tours.' }, { label: 'Facilities', href: '/facilities/', text: 'Labs, library and learning spaces.' }, { label: 'Hostel and transport', href: '/facilities/#hostel', text: 'Accommodation and college buses.' }] },
    ],
  },


  {
    path: '/faculty/',
    title: 'Faculty',
    description: 'Academic staffing disclosures for Maruthi College of Education.',
    heading: 'Academic staffing',
    lede: 'See statutory disclosures for the college.',
    photo: photos.eduSeminarHall,
    institution: inst,
    noindex: true,
    blocks: [{ kind: 'links', items: [{ label: 'Mandatory disclosures', href: '/mandatory-disclosures/#documents' }] }],
  },
];
