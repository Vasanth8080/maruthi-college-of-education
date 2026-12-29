/**
 * Who can join the B.Ed, in plain words.
 *
 * Source: Government of Tamil Nadu, Higher Education Department, G.O. (D) No. 144
 * dated 18 June 2026, "Guidelines for admission to B.Ed / M.Ed degree programme
 * 2026-27 (Government / Government Aided / Self-Financing Colleges of Education)",
 * circulated by TNTEU.
 */
export const bedGuide = {
  year: '2026–27',
  source: {
    label: 'Tamil Nadu Government guidelines for B.Ed admission 2026–27, G.O. (D) No. 144 (PDF, 7 MB)',
    href: 'https://www.tnteu.ac.in/admin/file_storage/cms/circular-2026-2027%20B.ed%20degree%20GO%20guidelines.pdf.pdf',
  },
  marks: [
    { community: 'OC', min: '50%' },
    { community: 'BC, BC (Muslim)', min: '45%' },
    { community: 'MBC, DNC', min: '43%' },
    { community: 'SC, SC (Arunthathiyar), ST', min: '40%' },
  ],
  subjects: [
    { teach: 'Tamil', degrees: 'Tamil' },
    { teach: 'English', degrees: 'English' },
    { teach: 'Mathematics', degrees: 'Mathematics, Applied Mathematics' },
    { teach: 'Physical Science', degrees: 'Physics, Chemistry, Applied Chemistry, Applied Theoretical Physics, Geophysics, Biophysics, Electronics' },
    { teach: 'Biological Science', degrees: 'Botany, Zoology, Microbiology, Environmental Science, Plant Biology, Plant Biotechnology, Advanced Zoology and Biotechnology' },
    { teach: 'History', degrees: 'History' },
    { teach: 'Geography', degrees: 'Geography, Applied Geography' },
    { teach: 'Computer Science', degrees: 'Computer Science, Information Technology, Computer Applications (BCA)' },
  ],
  cases: [
    {
      title: 'Commerce or Economics',
      text: 'A B.Com or a B.A. Economics alone is not enough. You need a master’s degree in the same subject with at least 50%. The same rule covers Home Science, Political Science, Sociology, Psychology and Philosophy.',
    },
    {
      title: 'B.E. or B.Tech',
      text: 'Any branch can join with 55%, to teach Mathematics or Physical Science. Computer-related branches can also choose Computer Science, and biotechnology-related branches Biological Science. Only 5% of the seats in each subject are for engineering graduates.',
    },
    {
      title: 'A master’s degree in the same subject',
      text: 'If your bachelor’s marks are below the minimum, a master’s degree in the same subject with at least 50% also qualifies.',
    },
    {
      title: 'Diploma, then degree',
      text: 'A three-year engineering diploma counts in place of Class 12.',
    },
    {
      title: 'Open university degree',
      text: 'It counts only if you passed Class 10 and Class 12 first.',
    },
    {
      title: 'Students with disabilities',
      text: 'A pass in the required degree is enough for candidates with physical or visual disabilities.',
    },
  ],
};
