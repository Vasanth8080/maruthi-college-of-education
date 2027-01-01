/**
 * Facts the College of Education site still needs from the college office or
 * the Trust. Pages reference these ids: production shows nothing for a missing
 * fact, preview builds show a "Pending" note.
 *
 * When a detail arrives, put the fact in the right data file as VERIFIED with
 * its source, then delete the need here.
 */

export type NeedPriority = 'Before launch' | 'Soon after launch' | 'When available';

export interface Need {
  id: string;
  what: string;
  /** Why the site needs it / what goes wrong without it. */
  why: string;
  /** Who can supply it and in what form. */
  from: string;
  priority: NeedPriority;
}

const n = (id: string, priority: NeedPriority, what: string, why: string, from: string): Need => ({ id, what, why, from, priority });

export const needs: Need[] = [
  n('naac-status', 'Before launch', 'Current NAAC status. The B Grade dates from 2013–14 and NAAC accreditation normally runs for five years. Is there a newer cycle, a renewal under way, or has it lapsed?', 'The site only says the college was accredited in 2013–14; it does not call the grade current until this is confirmed.', 'Principal / IQAC'),
  n('edu-ncte-med', 'Before launch', 'Latest TNTEU affiliation for B.Ed and M.Ed; only any NCTE order newer than the published B.Ed order dated 1 Nov 2023 or M.Ed order dated 29 Nov 2021. Existing seat numbers are verified.', 'Seat numbers and recognition lines should match the current year.', 'College office'),
  n('edu-fire-noc', 'Before launch', 'A current Fire NOC. The one on maruthicollegeedu.org was valid until 1 May 2023', 'A statutory document on the college site should be in date.', 'College office'),
  n('edu-documents', 'Before launch', 'Current mandatory disclosures with regulator-compliant public versions of admissions information and audited accounts, including the required infrastructure/quarterly additions and affidavit. Replace the historical 2018 affiliation packet, 2021–22 audited accounts and 2023 fixed-deposit advice with public-safe copies; these originals contain sensitive personal or financial details. The Principal should agree a privacy-minimised publication format for admission records before release. Do not send identifiable student lists to the website developer. Faculty, fees and library updates requested separately.', 'NCTE expects these to be kept up to date on the college website.', 'College office'),
  n('edu-committees', 'Before launch', 'Names of the convener and members of the Anti-Ragging Committee, Grievance Cell and Internal Complaints Committee', 'Students need a named person to contact.', 'Principal'),
  n('edu-contacts', 'Soon after launch', 'Confirm the college-specific emails maruthi.coe@gmail.com and admin@maruthicollegeedu.org are still read', 'The site now shows the mobile number only, no landlines.', 'College office'),
  n('office-hours', 'Before launch', 'Confirm whether the Trust’s shared office hours (9.30 am–5.00 pm) also apply to College of Education visits and admissions; note any differences', 'Families plan visits around these hours.', 'College office'),
  n('edu-practice-schools', 'Soon after launch', 'Current or most recent internship partner schools, school level, government/private and the dated teaching-practice schedule (public-safe details only)', 'The Teaching Practice page stays general until confirmed.', 'Principal'),
  n('edu-facilities', 'Soon after launch', 'Newer photos of the labs with students at work', 'The Facilities page uses the undated photos from the old college website.', 'College office'),
  n('edu-faculty', 'Before launch', 'Current approved faculty and non-teaching staff disclosure list (name, designation, qualification, subject, pay scale, photograph and staff changes in the last quarter). The old website only has 2023 staff lists.', 'Faculty page and NCTE compliance.', 'College office'),
  n('edu-optional-subjects', 'Soon after launch', 'Pedagogy subjects actually offered in B.Ed for the admission session, medium of instruction, and subject-wise seats where applicable', 'Applicants choose based on their degree subject.', 'College office'),
  n('edu-med-research', 'Soon after launch', 'Recent anonymised M.Ed dissertation topics, supervision and fieldwork examples. Only send any updated admission circular that changes the already available TNTEU 2020–21 / Tamil Nadu 2026–27 rules.', 'Shows how the college runs M.Ed research.', 'College office'),
  n('edu-outcomes', 'When available', 'Verified cohort-level graduate outcomes (school appointments, TET passes, higher study), with year and basis; named examples only with consent', 'The Careers page only describes routes, not results, until then.', 'College office'),
  n('edu-fees', 'Before launch', 'Current session B.Ed and M.Ed fee breakdown, tuition, university/examination, hostel and transport charges as applicable, payment schedule and concession criteria (published sheet is for 2023–24)', 'Applicants ask about fees first.', 'College office'),
  n('gallery-photos', 'When available', 'Recent teaching-practice and M.Ed research activity photographs, if available (older event photos already received)', 'Student Life uses photos from 2023 to 2026 events.', 'College office'),
];

export const needById = (id: string): Need => {
  const found = needs.find((x) => x.id === id);
  if (!found) throw new Error(`Unknown need: ${id}`);
  return found;
};
