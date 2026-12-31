import type { Verification, Verified } from '../data/types';

/**
 * Editor diagnostics are opt-in on the local development server only.
 * Deployed previews and production render verified content only.
 */

/** Explicit local-only editor diagnostics; never on deployed pages. */
export const showPending: boolean = import.meta.env.DEV && import.meta.env.PUBLIC_SHOW_PENDING === 'true';

export const showSlots: boolean = showPending;

export function isPublishable(status: Verification): boolean {
  if (status === 'VERIFIED') return true;
  if (status === 'PENDING') return showPending;
  return false; // EXPIRED, NOT_FOR_PUBLICATION
}

export function publishable<T extends { status: Verification }>(items: T[]): T[] {
  return items.filter((i) => isPublishable(i.status));
}

/** Returns the value if publishable, otherwise undefined. */
export function v<T>(field: Verified<T> | undefined): T | undefined {
  if (!field) return undefined;
  return isPublishable(field.status) ? field.value : undefined;
}

export function isPending(field: { status: Verification } | undefined): boolean {
  return field?.status === 'PENDING';
}
