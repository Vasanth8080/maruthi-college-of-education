import type { InstitutionId } from './types';

export interface AdmissionInfo {
  intro: string;
  eligibility: { route: string; detail: string }[];
  documents: string[];
  steps: { title: string; detail: string }[];
  note: string;
}

const commonDocs = [
  'Mark sheet(s) of the qualifying examination',
  'Transfer certificate (TC) from the last institution',
  'Community certificate (where applicable)',
  'Aadhaar card (student)',
  'Four recent passport-size photographs',
];

export const admissions: Record<InstitutionId, AdmissionInfo> = {
  'college-of-education': {
    intro:
      'Students are selected on merit, under the Tamil Nadu Government and TNTEU rules for the year. Graduates can enquire about the B.Ed, and B.Ed holders about the M.Ed. An enquiry is not an application or confirmation of a seat.',
    eligibility: [
      {
        route: 'B.Ed (2 Years)',
        detail:
          'A recognised degree in an eligible school-taught subject. The standard undergraduate route follows the 10+2+3 pattern; other qualifying degree patterns have separate rules. Minimum marks for 2026–27: OC 50%, BC 45%, MBC/DNC 43%, SC/ST 40%. Relevant postgraduate degrees (50%) and B.E./B.Tech (55%) may qualify under notified conditions. Some subjects (e.g. Commerce, Economics) require a master’s degree. <a href="/programmes/bed/#eligibility">See the B.Ed eligibility guide</a>.',
      },
      {
        route: 'M.Ed (2 Years)',
        detail:
          'The 2026–27 Tamil Nadu Government order requires a B.Ed recognised by the university and selection under the applicable university rules. The college-hosted TNTEU M.Ed CBCS syllabus (2020–21 onwards) sets out 50% aggregate marks in theory and practicum, or an equivalent grade, with applicable category relaxations. Confirm the rules for your admission batch. <a href="/documents/med-syllabus-semester-pattern.pdf#page=4">See the M.Ed eligibility regulations</a>.',
      },
    ],
    documents: [...commonDocs, 'Degree certificate / provisional certificate', 'Consolidated mark sheet of the degree'],
    steps: [
      { title: 'Check eligibility', detail: 'Confirm your degree subject and marks meet the requirement for B.Ed or M.Ed.' },
      { title: 'Enquire', detail: 'Talk to the college office about seats, fees and the academic calendar.' },
      { title: 'Apply', detail: 'Submit the formal application with the documents requested by the college office.' },
      { title: 'Verify and confirm', detail: 'Bring originals for verification and complete the required fee formalities. Admission is confirmed through the college’s formal process.' },
    ],
    note: 'Programmes follow NCTE Regulations and the rules of the affiliating university (Tamil Nadu Teachers Education University, Chennai). Minimum marks and reservation are as notified for the academic year.',
  },
};
