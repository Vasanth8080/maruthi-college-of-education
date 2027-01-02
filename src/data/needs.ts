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
  n('edu-ncte-med', 'Before launch', 'Clearance of the four conditions in the already received TNTEU provisional affiliation order dated 19 Nov 2025: staff approval renewal, wet/dry land certificate, Section 37(B) land certificate, infrastructure and amenity charges. Only send newer NCTE orders if issued. Do not resend the received TNTEU order or the existing NCTE orders.', 'Seat numbers and recognition lines should match the current year.', 'College office'),
  n('edu-fire-noc', 'Before launch', 'A current Fire NOC. The one on maruthicollegeedu.org was valid until 1 May 2023', 'A statutory document on the college site should be in date.', 'College office'),
  n('edu-documents', 'Before launch', 'Current mandatory disclosures with regulator-compliant public versions of admissions information and audited accounts, including the required infrastructure/quarterly additions and affidavit. Replace the historical 2018 affiliation packet, 2021–22 audited accounts and 2023 fixed-deposit advice with public-safe copies; these originals contain sensitive personal or financial details. The Principal should agree a privacy-minimised publication format for admission records before release. Do not send identifiable student lists to the website developer. Faculty, fees and library updates requested separately.', 'NCTE expects these to be kept up to date on the college website.', 'College office'),
  n('edu-committees', 'Before launch', 'Names of the convener and members of the Anti-Ragging Committee, Grievance Cell and Internal Complaints Committee', 'Students need a named person to contact.', 'Principal'),
  n('edu-contacts', 'Soon after launch', 'Confirm the college-specific emails maruthi.coe@gmail.com and admin@maruthicollegeedu.org are still read', 'The site now shows the mobile number only, no landlines.', 'College office'),
  n('office-hours', 'Before launch', 'Confirm whether the Trust’s shared office hours (9.30 am–5.00 pm) also apply to College of Education visits and admissions; note any differences', 'Families plan visits around these hours.', 'College office'),
  n('edu-practice-schools', 'Soon after launch', 'Current or most recent internship partner schools, school level, government/private and the dated teaching-practice schedule (public-safe details only)', 'The Teaching Practice page stays general until confirmed.', 'Principal'),
  n('edu-facilities', 'Soon after launch', 'Higher-resolution Psychology Lab photo and photos with students using subject laboratories; the mathematics laboratory photograph has already been received', 'The Facilities page uses the undated photos from the old college website.', 'College office'),
  n('edu-faculty', 'Before launch', 'Current verified aggregate teaching and non-teaching staff counts, with reporting date; separately, the regulator-compliant staff disclosure required by NCTE, including required qualifications, pay scale, photograph and quarterly changes. Prepare a privacy-safe official version, not a general marketing staff directory. The archived 2023 staff lists were not current and are not included in the review candidate.', 'Aggregate public staffing information and NCTE mandatory disclosure compliance.', 'College office'),
  n('edu-optional-subjects', 'Soon after launch', 'Confirm actual medium of instruction and subject-wise seat availability for the next admission session. Seven B.Ed pedagogy subjects are already received.', 'Applicants choose based on their degree subject.', 'College office'),
  n('edu-med-research', 'Soon after launch', 'M.Ed research supervision and fieldwork examples; actual subject-option availability for the next intake. Two anonymised dissertation topics and nine listed subject options are already received.', 'Shows how the college runs M.Ed research.', 'College office'),
  n('edu-outcomes', 'When available', 'Verified cohort-level graduate outcomes (school appointments, TET passes, higher study), with year and basis; named examples only with consent', 'The Careers page only describes routes, not results, until then.', 'College office'),
  n('edu-fees', 'Before launch', 'Current session B.Ed and M.Ed fee breakdown, tuition, university/examination, hostel and transport charges as applicable, payment schedule and concession criteria (published sheet is for 2023–24)', 'Applicants ask about fees first.', 'College office'),
  n('gallery-photos', 'When available', 'Recent teaching-practice/fieldwork photographs and correct date for the Ooty tour and viva photos, if dates are required. The received photographs are already recovered.', 'Student Life uses photos from 2023 to 2026 events.', 'College office'),
];

export const needById = (id: string): Need => {
  const found = needs.find((x) => x.id === id);
  if (!found) throw new Error(`Unknown need: ${id}`);
  return found;
};
