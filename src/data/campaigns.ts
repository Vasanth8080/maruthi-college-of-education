import type { Cta, InstitutionId } from './types';

/**
 * Time-limited admission messages. A campaign shows on its institution's pages
 * until `until` (checked at build time — the site rebuilds on every publish).
 * Keep wording factual: no seat or deadline promises the office hasn't made.
 */
export interface Campaign {
  id: string;
  institution: InstitutionId;
  label: string;
  title: string;
  text: string;
  until: string; // ISO date, inclusive
  primary: Cta;
}

/** None running. Add one here, e.g. for the B.Ed counselling window, with the office's own wording. */
export const campaigns: Campaign[] = [];

export const activeCampaign = (institution: InstitutionId, today = new Date()): Campaign | undefined =>
  campaigns.find((c) => c.institution === institution && new Date(`${c.until}T23:59:59+05:30`) >= today);
