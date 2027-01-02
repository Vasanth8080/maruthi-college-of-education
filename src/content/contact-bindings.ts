/**
 * Bind contacts to stable public directory roles. Approved local values remain
 * the default until the one-time cutover flag is enabled by deployment.
 */
export const contactDirectoryEnabled = import.meta.env.PUBLIC_CONTACT_DIRECTORY_ENABLED === 'true';
export type ContactKey = 'group-general' | 'group-admissions' | 'group-transport' | 'coe-email' | 'coe-admin-email';
type ContactKind = 'phone' | 'email' | 'whatsapp';

export function contactEndpoint(): string {
  const raw = process.env.MARUTHI_CONTENT_API_URL?.trim();
  if (!raw) return '';
  try {
    const origin = new URL(raw);
    if (origin.username || origin.password || origin.search || origin.hash || origin.pathname !== '/' ||
      (origin.protocol !== 'https:' && !(origin.protocol === 'http:' && ['localhost','127.0.0.1','[::1]'].includes(origin.hostname)))) return '';
    return new URL('/api/v1/contacts', origin).href;
  } catch { return ''; }
}

/** No old href/number is sent to the browser when central publishing is active. */
export function contactBinding(key: ContactKey, kind: ContactKind, fallbackHref: string, textPrefix?: string) {
  return {
    href: contactDirectoryEnabled ? undefined : fallbackHref,
    hidden: contactDirectoryEnabled ? true : undefined,
    'data-contact-key': key,
    'data-contact-kind': kind,
    'data-contact-prefix': textPrefix,
    'data-contact-message': kind === 'whatsapp' ? new URL(fallbackHref).searchParams.get('text') ?? undefined : undefined,
  };
}

export function contactText(value: string, prefix = '') {
  return contactDirectoryEnabled ? '' : prefix + value;
}
