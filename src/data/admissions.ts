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
      'Selection is strictly on merit basis with due importance to co-curricular and extra-curricular activities, following Tamil Nadu Teachers Education University (TNTEU) norms. Enquire about B.Ed for eligible graduates or M.Ed for eligible B.Ed holders.',
    eligibility: [
      {
        route: 'B.Ed (2 Years)',
        detail:
          'A recognised Bachelor’s or Master’s degree in a school-taught subject (10+2+3 pattern). Minimum marks for 2026–27: OC 50%, BC 45%, MBC/DNC 43%, SC/ST 40%. Relevant postgraduate degrees (50%) and B.E./B.Tech (55%) qualify under notified rules. Some subjects (e.g. Commerce, Economics) require a master’s degree. <a href="/programmes/bed/#eligibility">See the B.Ed eligibility guide</a>.',
      },
      {
        route: 'M.Ed (2 Years)',
        detail:
          'A recognised B.Ed degree (or equivalent) with at least 50% marks in theory and practical components separately, meeting the selection criteria in TNTEU guidelines. Candidates appearing for final B.Ed examinations may also apply subject to submitting qualifying mark statements at admission.',
      },
    ],
    documents: [...commonDocs, 'Degree certificate / provisional certificate', 'Consolidated mark sheet of the degree'],
    steps: [
      { title: 'Check eligibility', detail: 'Confirm your degree subject and marks meet the requirement for B.Ed or M.Ed.' },
      { title: 'Enquire', detail: 'Talk to the college office about seats, fees and the academic calendar.' },
      { title: 'Apply', detail: 'Submit the application with copies of your certificates.' },
      { title: 'Verify and confirm', detail: 'Bring originals for verification and complete fee formalities to confirm admission.' },
    ],
    note: 'Programmes follow NCTE Regulations and the rules of the affiliating university (Tamil Nadu Teachers Education University, Chennai). Minimum marks and reservation are as notified for the academic year.',
  },
};
