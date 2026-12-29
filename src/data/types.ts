/**
 * Shared content types for Maruthi College of Education.
 *
 * Every factual field carries a verification label. Only VERIFIED
 * content renders in production builds; in `astro dev` PENDING content is
 * shown with a visible badge so editors can see what still needs sign-off.
 */

export type Verification = 'VERIFIED' | 'PENDING' | 'EXPIRED' | 'NOT_FOR_PUBLICATION';

export interface Verified<T> {
  value: T;
  status: Verification;
  /** Where the fact came from — document, office, date checked. */
  source?: string;
}

export type InstitutionId = 'college-of-education';

export interface Institution {
  id: InstitutionId;
  officialName: string;
  shortName: string;
  category: 'Teacher Education';
  active: boolean;
  proposition: string;
  summary: string;
  url: string;
  admissionsUrl: string;
  accent: string;
  logo?: string;
  image?: string;
  imageAlt?: string;
  headName?: Verified<string>;
  headTitle?: string;
  phones: string[];
  email?: string;
  website?: { label: string; href: string };
}

export interface Programme {
  id: string;
  institution: InstitutionId;
  officialName: string;
  shortName: string;
  descriptor: string;
  duration: Verified<string>;
  entryLevel: string;
  intake?: Verified<number>;
  approvalStatus: Verified<string>;
  activeYear: string;
  url: string;
  image?: string;
}

export interface Cta {
  label: string;
  href: string;
}
