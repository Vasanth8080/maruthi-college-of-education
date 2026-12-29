/**
 * College-level identity, contact and navigation for Maruthi College of Education.
 * Single source of truth — never hardcode these into page components.
 */

import type { InstitutionId } from './types';

type PhoneContact = { display: string; tel: string; whatsapp: string };
const mobileContact: PhoneContact = { display: '+91 97511 33133', tel: '+919751133133', whatsapp: '919751133133' };

export const contacts = {
  general: mobileContact,
  admissions: {
    'college-of-education': { ...mobileContact },
  } satisfies Record<InstitutionId, PhoneContact>,
  landlines: [
    { label: 'College Office', display: '04282-230880', tel: '+914282230880' },
    { label: 'Administrative Office', display: '04282-230400', tel: '+914282230400' },
  ],
  fax: '04282-230580',
};

export const admissionContact = (_institution?: InstitutionId): PhoneContact => contacts.general;
export const institutionFromPath = (_path: string): InstitutionId | undefined => 'college-of-education';
export const enquiryInstitution = (_path: string): InstitutionId | undefined => 'college-of-education';
export const contextualContact = (_path: string): PhoneContact => contacts.general;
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
    'Established in 2007 by Maruthi Educational Trust. Recognised by NCTE, affiliated to Tamil Nadu Teachers Education University (TNTEU), Chennai, and accredited with NAAC B Grade (2013–14).',
  url: 'https://maruthicollegeedu.org',
  address: {
    lines: ['NH 79, Manivizhundhan South (PO)', 'Thalaivasal Taluk, Attur', 'Salem, Tamil Nadu 636\u00a0121'],
    geo: { lat: 11.5853293, lng: 78.7198755 },
    placeId: 'ChIJ8VIb9-h3qzsRd3va8maATks',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Maruthi%20Group%20of%20Institutions&query_place_id=ChIJ8VIb9-h3qzsRd3va8maATks',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Maruthi%20Group%20of%20Institutions&destination_place_id=ChIJ8VIb9-h3qzsRd3va8maATks',
    mapEmbed: 'https://maps.google.com/maps?q=11.5853293,78.7198755&z=16&t=m&output=embed',
  },
  phones: [
    { label: 'Admissions & Mobile', display: mobileContact.display, tel: mobileContact.tel },
    { label: 'College Office', display: '04282-230880', tel: '+914282230880' },
    { label: 'Administrative Office', display: '04282-230400', tel: '+914282230400' },
  ],
  primaryPhone: mobileContact,
  whatsapp: mobileContact.whatsapp,
  email: 'maruthi.coe@gmail.com',
  adminEmail: 'admin@maruthicollegeedu.org',
  officeHours: 'Please contact the college office to confirm opening hours and arrange a visit.',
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
          { label: 'Teaching Practice (20 Weeks)', href: '/teaching-practice/' },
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
          { label: 'Published Documents & Staff Lists', href: '/mandatory-disclosures/#documents' },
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
      { label: 'Hostel Facilities', href: `${groupSite.url}/hostel/` },
      { label: 'Campus Transport', href: `${groupSite.url}/transport/` },
      { label: 'Contact Office', href: '/contact/' },
    ],
  },
];
