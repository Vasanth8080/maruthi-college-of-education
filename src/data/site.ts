/**
 * College-level identity, contact and navigation for Maruthi College of Education.
 * Single source of truth — never hardcode these into page components.
 */

import type { InstitutionId } from './types';

type PhoneContact = { display: string; tel: string; whatsapp: string };
const generalContact: PhoneContact = { display: '+91 98438 08104', tel: '+919843808104', whatsapp: '919843808104' };
const admissionsContact: PhoneContact = { display: '+91 97511 33133', tel: '+919751133133', whatsapp: generalContact.whatsapp };

export const contacts = {
  general: generalContact,
  admissions: {
    'college-of-education': { ...admissionsContact },
  } satisfies Record<InstitutionId, PhoneContact>,
};

export const admissionContact = (_institution?: InstitutionId): PhoneContact => contacts.admissions['college-of-education'];
export const institutionFromPath = (_path: string): InstitutionId | undefined => 'college-of-education';
export const enquiryInstitution = (_path: string): InstitutionId | undefined => 'college-of-education';
export const contextualContact = (path: string): PhoneContact => /^\/(admissions|programmes)(\/|$)/.test(path) ? admissionContact() : contacts.general;
export const admissionEnquiryHref = (_path: string): string => '/admissions/#enquire';

export const groupSite = {
  name: 'Maruthi Institutions',
  url: 'https://maruthiinstitutions.org',
};

export const site = {
  name: 'Maruthi College of Education',
  shortName: 'Maruthi',
  subName: 'College of Education',
  descriptor:
    'Established in 2007 by Maruthi Educational Trust (serving since 1996). Recognised by NCTE, affiliated to Tamil Nadu Teachers Education University (TNTEU), Chennai. NAAC B grade awarded in 2013–14.',
  url: 'https://maruthicollegeedu.org',
  address: {
    lines: ['NH 79, Manivizhundan South (PO)', 'Thalaivasal Taluk, Attur', 'Salem, Tamil Nadu 636\u00a0121'],
    geo: { lat: 11.5853293, lng: 78.7198755 },
    placeId: 'ChIJ8VIb9-h3qzsRd3va8maATks',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Maruthi%20Group%20of%20Institutions&query_place_id=ChIJ8VIb9-h3qzsRd3va8maATks',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Maruthi%20Group%20of%20Institutions&destination_place_id=ChIJ8VIb9-h3qzsRd3va8maATks',
    mapEmbed: 'https://maps.google.com/maps?q=11.5853293,78.7198755&z=16&t=m&output=embed',
  },
  /** Mobile only: the Trust asked for no landline numbers on the websites (29 Dec 2026). */
  phones: [{ label: 'Admissions calls (shared)', display: admissionsContact.display, tel: admissionsContact.tel }],
  primaryPhone: admissionsContact,
  generalPhone: generalContact,
  transportPhone: { display: '+91 96552 19493', tel: '+919655219493' },
  whatsapp: generalContact.whatsapp,
  email: 'maruthi.coe@gmail.com',
  adminEmail: 'admin@maruthicollegeedu.org',
  officeHours: '',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/maruthigroupofinstitution' },
    { label: 'Instagram', href: 'https://www.instagram.com/maruthiinstitutions/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@maruthigroupofinstitutions/' },
  ],
} as const;

export const whatsappUrl = (
  text = 'Hello, I have an enquiry about Maruthi College of Education.',
  _institution?: InstitutionId,
) => `https://wa.me/${contacts.general.whatsapp}?text=${encodeURIComponent(text)}`;

export interface NavLink {
  label: string;
  href: string;
  note?: string;
}
export interface NavGroup {
  heading?: string;
  links: NavLink[];
}
export interface NavItem {
  label: string;
  href: string;
  groups?: NavGroup[];
}

export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about/',
    groups: [
      {
        links: [
          { label: 'About the College', href: '/about/' },
          { label: 'Vision, Mission & Quality Policy', href: '/about/#vision' },
          { label: 'Management & Principal', href: '/about/#leadership' },
          { label: 'Student Life & Events', href: '/student-life/' },
          { label: 'News & Convocation', href: '/news/' },
        ],
      },
    ],
  },
  {
    label: 'Programmes',
    href: '/programmes/',
    groups: [
      {
        heading: 'Degree Programmes',
        links: [
          { label: 'B.Ed (Bachelor of Education)', href: '/programmes/bed/' },
          { label: 'M.Ed (Master of Education)', href: '/programmes/med/' },
        ],
      },
      {
        heading: 'Training & Pathways',
        links: [
          { label: 'School Experience & Teaching Practice', href: '/teaching-practice/' },
          { label: 'Academics & TNTEU Syllabus', href: '/academics/' },
          { label: 'Careers & TNTET', href: '/careers/' },
        ],
      },
    ],
  },
  { label: 'Admissions', href: '/admissions/' },
  {
    label: 'NAAC & Disclosures',
    href: '/mandatory-disclosures/',
    groups: [
      {
        links: [
          { label: 'Mandatory Disclosures (NCTE & TNTEU)', href: '/mandatory-disclosures/' },
          { label: 'NAAC & Quality Assurance', href: '/naac/' },
          { label: 'Published Documents', href: '/mandatory-disclosures/#documents' },
          { label: 'Statutory Committees', href: '/mandatory-disclosures/#committees' },
        ],
      },
    ],
  },
  { label: 'Facilities', href: '/facilities/' },
  { label: 'Contact', href: '/contact/' },
];

export const mobilePriority = ['Home', 'Programmes', 'Admissions', 'NAAC & Disclosures'];
export const mobileSecondary = ['About', 'Facilities', 'Contact'];

export const footerColumns: { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Programmes',
    links: [
      { label: 'B.Ed (2 Years)', href: '/programmes/bed/' },
      { label: 'M.Ed (2 Years)', href: '/programmes/med/' },
      { label: 'Teaching Practice', href: '/teaching-practice/' },
      { label: 'Academics & Syllabus', href: '/academics/' },
      { label: 'Careers & TET', href: '/careers/' },
    ],
  },
  {
    heading: 'College',
    links: [
      { label: 'About Us (Est. 2007)', href: '/about/' },
      { label: 'Management & Principal', href: '/about/#leadership' },
      { label: 'Facilities & Labs', href: '/facilities/' },
      { label: 'Student Life', href: '/student-life/' },
      { label: 'News & Events', href: '/news/' },
    ],
  },
  {
    heading: 'Statutory & Quality',
    links: [
      { label: 'Mandatory Disclosures', href: '/mandatory-disclosures/' },
      { label: 'NAAC & Quality Policy', href: '/naac/' },
      { label: 'Published Documents', href: '/mandatory-disclosures/#documents' },
      { label: 'Statutory Committees', href: '/mandatory-disclosures/#committees' },
      { label: 'Admissions & Enquiry', href: '/admissions/' },
    ],
  },
  {
    heading: 'Maruthi Group',
    links: [
      { label: 'Maruthi Institutions (Group Site)', href: groupSite.url },
      { label: 'Hostel & Campus Life', href: '/facilities/#hostel' },
      { label: 'Other Maruthi Institutions', href: `${groupSite.url}/institutions/` },
      { label: 'Contact Office', href: '/contact/' },
    ],
  },
];
