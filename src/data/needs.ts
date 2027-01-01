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
  n('edu-principal', 'Soon after launch', 'A recent photo of the Principal, Dr. P. S. Shanmugaboopathi', 'The photo on the site is from the college’s earlier website.', 'College office'),
  n('edu-ncte-med', 'Before launch', 'Whether the four points in the TNTEU affiliation order of 19 Nov 2025 have been cleared (staff approval renewal, wet/dry land certificate, Section 37(B) land certificate, infrastructure and amenity charges), so the order can be published; and any NCTE order later than 29 Nov 2021, including the one listed for B.Ed on 1 Nov 2023', 'The site states the 2025–28 affiliation but links only the NCTE orders until then.', 'College office'),
  n('edu-fire-noc', 'Before launch', 'A current Fire NOC. The one on maruthicollegeedu.org was valid until 1 May 2023', 'A statutory document on the college site should be in date.', 'College office'),
  n('edu-documents', 'Before launch', 'Public-safe current-year copies of mandatory documents: redacted or aggregate admission information, fees, audit statement and library details. Do not supply identifiable student admission records for website publication. The newest records on the old site are 2022–23 and 2023–24', 'NCTE expects these to be kept up to date on the college website.', 'College office'),
  n('edu-committees', 'Before launch', 'Names of the convener and members of the Anti-Ragging Committee, Grievance Cell and Internal Complaints Committee', 'Students need a named person to contact.', 'Principal'),
  n('edu-contacts', 'Soon after launch', 'Confirm the college-specific emails maruthi.coe@gmail.com and admin@maruthicollegeedu.org are still read', 'The site now shows the mobile number only, no landlines.', 'College office'),
  n('office-hours', 'Before launch', 'Confirm whether the Trust’s shared office hours (9.30 am–5.00 pm) also apply to College of Education visits and admissions; note any differences', 'Families plan visits around these hours.', 'College office'),
  n('edu-practice-schools', 'Soon after launch', 'Current or most recent internship partner schools, school level, government/private and the dated teaching-practice schedule (public-safe details only)', 'The Teaching Practice page stays general until confirmed.', 'Principal'),
  n('edu-facilities', 'Soon after launch', 'A larger Psychology Lab photo (the one sent is about 400 pixels wide), and lab photos with students at work', 'Small photos look blurred on large screens.', 'College office'),
  n('edu-medium', 'Before launch', 'Medium of instruction for B.Ed and M.Ed at this college (Tamil, English or both; the sheets only quote the university rule), and subject-wise seats for the admission session', 'Applicants choose a college by medium and subject.', 'College office'),
  n('edu-med-research', 'Soon after launch', 'Fieldwork and teacher-education placement examples for M.Ed', 'The M.Ed page has two dissertation topics but no fieldwork examples.', 'College office'),
  n('edu-outcomes', 'When available', 'Verified cohort-level graduate outcomes (school appointments, TET passes, higher study), with year and basis; named examples only with consent', 'The Careers page only describes routes, not results, until then.', 'College office'),
  n('edu-fees', 'Before launch', 'Current session B.Ed and M.Ed fee breakdown, tuition, university/examination, hostel and transport charges as applicable, payment schedule and concession criteria (published sheet is for 2023–24)', 'Applicants ask about fees first.', 'College office'),
  n('gallery-photos', 'When available', 'More recent event photos from the college', 'Student Life uses photos from 2023 to 2026 events.', 'College office'),
  n('edu-photo-dates', 'Soon after launch', 'Correct dates for the Women’s Day, Ooty tour, M.Ed viva-voce and Ennum Ezhuthum training photos (file names and camera dates disagree)', 'The site shows only dates it can back.', 'College office'),
  n('edu-lesson-plans', 'When available', 'Model lesson plans written at Maruthi (the five sent are from another college)', 'Only the college’s own lesson plans can go on its site.', 'Principal'),
];

export const needById = (id: string): Need => {
  const found = needs.find((x) => x.id === id);
  if (!found) throw new Error(`Unknown need: ${id}`);
  return found;
};
