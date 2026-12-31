/**
 * Maruthi College of Education: data-driven pages, rendered by src/pages/[...slug].astro.
 * Adapted from the group site (Vasanth8080/maruthi-website, src/data/pages/education.ts).
 *
 * Programme rules follow NCTE Regulations 2014 (two-year B.Ed and M.Ed) and the
 * NCERT two-year B.Ed syllabus framework (school internship of at least 20
 * weeks: 4 in the first year, 16 in the second). Affiliation: Tamil Nadu
 * Teachers Education University (maruthicollegeedu.org; TNTEU affiliated
 * colleges list). Teacher eligibility: TRB Tamil Nadu (TNTET).
 */
import type { PageContent } from './types';
import { hostelFacilityBlock } from '../hostel';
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
    lede: 'In the third semester of the two-year B.Ed you spend 16 weeks teaching in a Government or Government-aided school, with a teacher supervising. Before that you plan lessons, practise with classmates and watch demonstration lessons in college.',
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
        "intro": "An illustration of the professional skills a student-teacher develops.",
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
        title: 'How it builds over two years',
        items: [
          { title: 'Learn the skills', text: 'In college you learn how children learn, how to plan a lesson and how to explain, question and use the board and teaching aids well.' },
          { title: 'Practise with peers', text: 'You try out teaching skills in short sessions and get feedback before you face a real class.' },
          { title: 'Watch demonstration lessons', text: 'You observe lessons taught by your teachers and see how a good lesson is put together.' },
          { title: 'Third-semester internship', text: 'Sixteen weeks (at least 80 working days) in a Government or Government-aided school allotted through the Directorate of School Education, teaching regular lessons in your subject with a teacher supervising.' },
          { title: 'Reflect and improve', text: 'After lessons you look back at what worked and what didn’t, and plan the next one better.' },
        ],
        needs: ['edu-practice-schools'],
      },
      {
        kind: 'list',
        title: 'What you do during the internship',
        style: 'check',
        items: [
          'Teach at two levels: Classes 6 to 8, and Classes 9 and 10 (Classes 11 and 12 if you hold a master’s degree).',
          'Write about 50 lesson plans, 25 for each level, and teach from them.',
          'Make teaching aids and set achievement tests for your classes.',
          'Finish with a School Internship Completion Certificate from the headmaster, which the college sends to TNTEU.',
        ],
        note: 'From the college office’s B.Ed information sheet and the TNTEU B.Ed regulations (2021–22).',
        variant: 'alt',
      },
      {
        kind: 'split',
        title: 'Out in local schools: Ennum Ezhuthum, 2024',
        paras: [
          'Ennum Ezhuthum is the Tamil Nadu Government’s programme to help young children read, write and use numbers. Our B.Ed students were trained by DIET faculty and then assessed children in schools in Pethanaickenpalayam block between 24 July and 1 August 2024.',
          'On 23 and 28 November 2024, DIET faculty trained them for the national school survey, PARAKH Rashtriya Sarvekshan, which was held on 4 December 2024 for Classes 3, 6 and 9.',
        ],
        photo: photos.eduEnnum,
        link: { label: 'Read about the Ennum Ezhuthum work', href: '/news/coe-ennum-ezhuthum-2024/' },
      },
      {
        kind: 'cards',
        title: 'What you come away with',
        cols: 3,
        variant: 'alt',
        items: [
          { title: 'Confidence in front of a class', text: 'Supervised classroom teaching and feedback.' },
          { title: 'Planning and improving lessons', text: 'A habit of planning each lesson for the students in front of you.' },
          { title: 'A record of your teaching', text: 'The records you keep during internship show schools what you can do.' },
        ],
      },
      {
        kind: 'sources',
        items: [
          { label: 'National Council for Teacher Education (NCTE)', href: 'https://ncte.gov.in/' },
          { label: 'Tamil Nadu Teachers Education University', href: 'https://www.tnteu.ac.in/' },
        ],
      },
    ],
    cta: { headline: 'Ready to become a teacher?', text: 'Tell us your degree and marks and ask which eligibility rules apply.', primary: enquiry, secondary: visit },
  },

  {
    path: '/academics/',
    title: 'Academics',
    description: 'Explore B.Ed and M.Ed studies at Maruthi College of Education and the published Tamil Nadu Teachers Education University frameworks.',
    heading: 'What you will study',
    lede: 'Both programmes run for two years. For the university curriculum and subject choices, see the published Tamil Nadu Teachers Education University (TNTEU) frameworks. Confirm affiliation and the syllabus for your admission batch with the college.',
    photo: photos.eduReadingRoom,
    institution: inst,
    primary: enquiry,
    secondary: { label: 'Teaching practice', href: '/teaching-practice/' },
    blocks: [
      {
        "kind": "cards",
        "title": "Two programmes, two stages of professional growth",
        "cols": 3,
        "items": [
          {
            "title": "B.Ed: learn to teach",
            "text": "Understand learners, translate subject knowledge into effective lessons and develop confidence through school practice."
          },
          {
            "title": "M.Ed: understand education more deeply",
            "text": "Explore questions about curriculum, educational research and the development of teachers and schools."
          },
          {
            "title": "Build your career direction",
            "text": "Decide whether your next goal is classroom practice, further research or broader responsibilities in education."
          }
        ]
      },
      {
        kind: 'cards',
        title: 'B.Ed, two years',
        cols: 3,
        items: [
          { title: 'Learners and learning', text: 'How children grow and learn, and how to support learners who differ.' },
          { title: 'Teaching your subjects', text: 'How to teach Tamil, English, Mathematics, Physical Science, Biological Science, History or Computer Science, the seven subjects the college offers.' },
          { title: 'Education in society', text: 'Schools, curriculum, assessment and the role of the teacher.' },
          { title: 'Skills for the classroom', text: 'Explore communication, ICT and teaching aids, inclusive education and classroom practice under the TNTEU framework.' },
          { title: 'School internship', text: '16 weeks teaching in a school in the third semester, with a teacher supervising.', href: '/teaching-practice/' },
          { title: 'Assessment', text: 'Internal work and university examinations as per TNTEU.' },
        ],
        needs: ['edu-medium'],
      },
      {
        kind: 'prose',
        title: 'M.Ed, two years',
        paras: [
          'M.Ed offers two years of deeper study in education, curriculum and research after B.Ed. Explore the <a href="/programmes/med/">M.Ed page</a> for TNTEU’s four-semester dissertation framework and the dated research proposal circular.',
        ],
        variant: 'alt',
        needs: ['edu-ncte-med'],
      },
      {
        kind: 'links',
        items: [
          { label: 'B.Ed', href: '/programmes/bed/' },
          { label: 'M.Ed', href: '/programmes/med/' },
        ],
      },
      { kind: 'sources', intro: 'Published university frameworks; confirm the syllabus and subject choices for your admission batch with the college.', items: [{ label: 'TNTEU B.Ed CBCS regulations and syllabus (2021–22)', href: 'https://tnteu.ac.in/admin/file_storage/cms/B.Ed%20Regulations%20and%20Syllabus%20Semester%20%20Pattern%20%202021-2022.pdf.pdf#page=6' }, { label: 'TNTEU B.Ed syllabus portal', href: 'https://www.tnteu.ac.in/bed_syllabus.php' }, { label: 'TNTEU M.Ed syllabus portal', href: 'https://www.tnteu.ac.in/med_syllabus.php' }, { label: 'TNTEU M.Ed proposal circular (2025–27 batch, dated 3 March 2026)', href: 'https://www.tnteu.ac.in/admin/file_storage/cms/M.Ed%20Proposal%20%282025-2027%20Batch%29%20-%20Circular%20-%20%28WEB%20POST%29%20-%2003.03.2026.pdf#page=1' }] },
    ],
  },

  {
    path: '/careers/',
    title: 'Careers in Education',
    description: 'Where a B.Ed or M.Ed can lead: school teaching, the Teacher Eligibility Test (TET), private and government schools, teacher education and more.',
    heading: 'Where a teaching degree can lead',
    lede: 'A B.Ed prepares you to teach in schools. For posts that require a Teacher Eligibility Test or recruitment examination, plan for those alongside your qualification.',
    photo: photos.eduConvocation,
    photoFrame: 'wide',
    photoCaption: 'Ninth convocation, Maruthi College of Education, July 2026',
    institution: inst,
    primary: enquiry,
    secondary: { label: 'About the B.Ed', href: '/programmes/bed/' },
    blocks: [
      {
        "kind": "prose",
        "title": "Think beyond the first appointment",
        "paras": [
          "A teaching career can begin with a subject you love and grow through experience in lesson planning, assessment, classroom management and helping different learners. Teachers can develop into mentors, curriculum specialists or educational leaders over time.",
          "Choose B.Ed if you want to build the professional foundations for school teaching. Consider M.Ed if you want deeper academic study and research in education."
        ]
      },
      {
        kind: 'cards',
        title: 'Common routes',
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
        kind: 'prose',
        title: 'About the Teacher Eligibility Test',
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
    lede: 'Student-teachers practise speaking, planning and teaching in the college’s classrooms and labs, including computer and language labs where 20 students work at a time.',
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
          { title: 'Computer lab', text: 'Room for 20 students at a time.' },
          { title: 'Language lab', text: 'Headset stations for 20 students at a time.' },
          { title: 'Science labs', text: 'A physical science lab with physics and chemistry apparatus, and a biology lab.' },
          { title: 'Psychology lab', text: 'For the tests and experiments in the psychology papers.' },
          { title: 'Maths lab', text: 'Geometric models, an abacus and charts for planning Mathematics lessons.' },
          { title: 'ICT resource centre', text: 'Projectors and equipment for preparing and presenting lessons.' },
          { title: 'Library', text: '8,053 books and 30 journals (2023–24), with a reading room that seats 50.' },
          { title: 'Seminar and multipurpose halls', text: 'For seminars, workshops and college events.' },
          { title: 'Sports', text: 'Courts for volleyball, football, basketball, kabaddi, handball and ball badminton.' },
          { title: 'College bus', text: 'Shared Maruthi buses from the surrounding towns and villages.' },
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
          { photo: photos.eduMathsLab, caption: 'Maths lab' },
          { photo: photos.eduIct, caption: 'ICT resource centre' },
          { photo: photos.eduStudentTeachers, caption: 'Student-teachers of the college' },
          { photo: photos.eduBuilding, caption: 'The college building' },
        ],
      },
      { kind: 'prose', title: 'Come and see', paras: ['Arrange a visit with the office to see the classrooms, labs and library. The photos and facts on this page come from the college’s earlier website.'] },
      hostelFacilityBlock('college-of-education'),
    ],
  },

  {
    path: '/student-life/',
    title: 'Student Life',
    description: 'Student life at Maruthi College of Education: a calm campus near Attur, college buses and events across the Maruthi campus.',
    heading: 'Two years on a calm campus near home',
    lede: 'The college shares the Maruthi campus on NH 79 with the school, polytechnic and hotel management institute. It is away from city traffic, and college buses come from the towns and villages around.',
    photo: photos.eduPongal,
    photoFrame: 'wide',
    photoCaption: 'Pongal in the college courtyard, January 2024',
    institution: inst,
    primary: visit,
    secondary: enquiry,
    blocks: [
      {
        kind: 'photos',
        photos: [
          { photo: photos.eduOoty2026, caption: 'Educational tour to Ooty, March 2026' },
          { photo: photos.eduPongal2026, caption: 'Pongal in the courtyard, January 2026' },
          { photo: photos.eduWomensDay, caption: 'Women’s Day, March 2025' },
          { photo: photos.eduConvocationCeremony, caption: 'Ninth convocation, July 2026' },
        ],
        needs: ['gallery-photos'],
      },
      { kind: 'editorial', title: 'Latest from the college', institution: inst, limit: 9, emptyText: 'Seminars, events and news from the college will appear here as they are published.', variant: 'alt' },
      { kind: 'links', items: [{ label: 'All news and events', href: '/news/', text: 'Convocations, school assessments, celebrations and tours.' }, { label: 'Facilities', href: '/facilities/', text: 'Labs, library and learning spaces.' }, { label: 'Hostel and campus life', href: 'https://maruthiinstitutions.org/campus-life/', text: 'On the Maruthi Institutions website.' }] },
    ],
  },


  {
    path: '/faculty/',
    title: 'Faculty',
    description: 'The teachers of the B.Ed and M.Ed at Maruthi College of Education near Attur, Salem, and how to get the current faculty list.',
    heading: 'Who will teach you',
    lede: 'The teachers of the B.Ed and M.Ed, with their qualifications and years in teaching, as listed by the college office in December 2026.',
    photo: photos.eduSeminarHall,
    institution: inst,
    noindex: true,
    blocks: [
      {
        kind: 'table',
        head: ['Name', 'Designation', 'Qualification', 'Experience'],
        groups: [
          { title: 'Principal', rows: [['Dr. P. S. Shanmugaboopathi', 'Principal', 'M.Sc., M.Ed., Ph.D.', '19 years']] },
          {
            title: 'B.Ed',
            rows: [
              ['Mrs. R. Seethalakshmi', 'Assistant Professor in Tamil', 'M.A., M.Ed., M.Phil.', '14 years'],
              ['Mr. K. Vadivel', 'Assistant Professor in English', 'M.A., M.Ed., M.Phil.', '12 years'],
              ['Mr. P. Munusamy', 'Assistant Professor in Physical Science', 'M.Sc., M.Ed.', '11 years'],
              ['Mr. N. Suresh', 'Assistant Professor in Biological Science', 'M.Sc., M.Ed.', '12 years'],
              ['Mrs. G. Kavitha', 'Assistant Professor in Computer Science', 'MCA, M.Ed., M.Phil.', '15 years'],
            ],
          },
          {
            title: 'M.Ed',
            rows: [
              ['Dr. P. Suresh', 'Associate Professor', 'M.Sc., M.Ed., Ph.D.', '15 years'],
              ['Mr. B. Durai Raj', 'Assistant Professor', 'M.Sc., M.Ed., SET', '7 years'],
              ['Mr. C. Hariharan', 'Assistant Professor', 'M.A., M.Ed., NET', '7 years'],
              ['Mr. S. Ilanchezian', 'Assistant Professor', 'M.A., M.Ed., SET', '7 years'],
            ],
          },
        ],
        note: 'Source: the college office’s B.Ed and M.Ed information sheets, December 2026. Meet the teachers when you visit, or call the office for any change since.',
        needs: ['edu-faculty'],
      },
    ],
  },
];
