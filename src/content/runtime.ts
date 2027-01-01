/** Server-only reader. A configured central API is authoritative; a failed
 * request must never resurrect a previously withdrawn local article/person. */
import { readPublished } from './content-transport';
import { getPublishedEditorial, getEditorialBySlug, getCurrentPeople } from './repository';
import type { EditorialItem, EditorialImage, EditorialSource, PersonRecord } from './types';

const COE = 'college-of-education' as const;
const kinds = new Set(['news', 'event', 'achievement', 'placement', 'announcement']);
const roles = new Set(['Chairman', 'Vice Chairman', 'Secretary', 'Joint Secretary', 'Treasurer', 'Joint Treasurer', 'Trustee', 'Correspondent', 'Principal', 'Head of Institute', 'Faculty', 'Management']);
const sourceKinds = new Set(['staff-entry', 'newspaper-clipping', 'newspaper-online', 'official-document', 'photo-set', 'other']);
const trustRoles = ['Chairman', 'Secretary', 'Treasurer'];
const governingRoles = new Set(['Chairman','Vice Chairman','Secretary','Joint Secretary','Treasurer','Joint Treasurer','Trustee','Correspondent','Management']);
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const text = (v: unknown): v is string => typeof v === 'string' && !!v.trim();
const date = (v: unknown): v is string => text(v) && Number.isFinite(Date.parse(v));
const texts = (v: unknown): v is string[] => Array.isArray(v) && v.every(text);
const object = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
function httpUrl(v: unknown): string | undefined {
  if (!text(v)) return;
  try {
    const u = new URL(v);
    if (u.username || u.password) return;
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return;
    return u.href;
  } catch { return; }
}
function mediaUrl(v: unknown): string | undefined {
  const url = httpUrl(v);
  // Allow HTTP only for local fixture testing. Public media must be HTTPS.
  if (url && (url.startsWith('https:') || ['localhost','127.0.0.1','[::1]'].includes(new URL(url).hostname))) return url;
}
function image(v: unknown): EditorialImage | undefined {
  if (!object(v) || typeof v.alt !== 'string') return;
  const src = mediaUrl(v.src);
  if (!src) return;
  return { src, alt: v.alt, ...(text(v.caption) && { caption: v.caption }), ...(v.isHero === true && { isHero: true }) };
}
function source(v: unknown): EditorialSource | undefined {
  if (!object(v) || !text(v.kind) || !sourceKinds.has(v.kind) || !text(v.label)) return;
  return { kind: v.kind as EditorialSource['kind'], label: v.label, ...(text(v.publication) && { publication: v.publication }),
    ...(date(v.publishedDate) && { publishedDate: v.publishedDate }), ...(httpUrl(v.url) && { url: httpUrl(v.url) }) };
}
function article(v: unknown): EditorialItem | undefined {
  if (!object(v) || (v.institution !== COE && !(v.institution === 'group' && v.distribution === 'shared')) || v.state !== 'published' || v.verification !== 'VERIFIED' ||
    !text(v.id) || !text(v.slug) || !slugPattern.test(v.slug) || !text(v.kind) || !kinds.has(v.kind) ||
    !text(v.title) || !text(v.summary) || !texts(v.body) || !date(v.publishedAt) || !date(v.updatedAt) ||
    (v.eventDate != null && !date(v.eventDate))) return;
  return {
    id: v.id, slug: v.slug, institution: COE, distribution: v.institution==='group'&&v.distribution==='shared'?'shared':'single', state: 'published', verification: 'VERIFIED',
    kind: v.kind as EditorialItem['kind'], title: v.title, summary: v.summary, body: v.body,
    publishedAt: v.publishedAt, updatedAt: v.updatedAt,
    ...(date(v.eventDate) && { eventDate: v.eventDate }), ...(text(v.venue) && { venue: v.venue }),
    ...(texts(v.tags) && { tags: v.tags }), ...(texts(v.people) && { people: v.people }),
    images: Array.isArray(v.images) ? v.images.flatMap(i => image(i) ?? []) : [],
    sources: Array.isArray(v.sources) ? v.sources.flatMap(s => source(s) ?? []) : [],
  };
}
function person(v: unknown, institution: typeof COE | 'group'): PersonRecord | undefined {
  if (!object(v) || v.institution !== institution || v.state !== 'published' || v.verification !== 'VERIFIED' ||
    !text(v.id) || !text(v.name) || !text(v.role) || !roles.has(v.role)) return;
  const now = new Date().toISOString().slice(0, 10);
  if (v.activeFrom != null && (!date(v.activeFrom) || String(v.activeFrom).slice(0, 10) > now)) return;
  if (v.activeTo != null && (!date(v.activeTo) || String(v.activeTo).slice(0, 10) < now)) return;
  const photo = image(v.photo);
  return { id: v.id, name: v.name, institution, role: v.role as PersonRecord['role'], state: 'published', verification: 'VERIFIED',
    ...(text(v.qualification) && { qualification: v.qualification }), ...(texts(v.message) && { message: v.message }),
    ...(photo && { photo }), ...(date(v.activeFrom) && { activeFrom: v.activeFrom }), ...(date(v.activeTo) && { activeTo: v.activeTo }) };
}

export interface Notice {
  id: string; slug: string; institution: typeof COE; distribution?: 'single'|'shared'; title: string; summary: string; body: string[];
  kind: 'notice' | 'circular'; publishedAt: string; updatedAt: string; startsAt?: string; endsAt?: string;
  attachments: { src: string; name: string; mimeType: string }[];
}
function notice(v: unknown): Notice | undefined {
  if (!object(v) || (v.institution !== COE && !(v.institution === 'group' && v.distribution === 'shared')) || v.state !== 'published' || v.verification !== 'VERIFIED' ||
    !text(v.id) || !text(v.slug) || !slugPattern.test(v.slug) || !text(v.title) || !text(v.summary) ||
    !texts(v.body) || !date(v.publishedAt) || !date(v.updatedAt) || (v.kind !== 'notice' && v.kind !== 'circular')) return;
  const now = new Date().toISOString().slice(0, 10);
  if (v.startsAt != null && (!date(v.startsAt) || String(v.startsAt).slice(0, 10) > now)) return;
  if (v.endsAt != null && (!date(v.endsAt) || String(v.endsAt).slice(0, 10) < now)) return;
  const attachments = Array.isArray(v.attachments) ? v.attachments.flatMap(a => {
    if (!object(a) || !text(a.name) || !text(a.mimeType)) return [];
    const src = mediaUrl(a.src);
    return src && ['application/pdf','image/jpeg','image/png','image/webp'].includes(a.mimeType)
      ? [{ src, name: a.name, mimeType: a.mimeType }] : [];
  }) : [];
  return { id: v.id, slug: v.slug, institution: COE, distribution: v.institution==='group'&&v.distribution==='shared'?'shared':'single', title: v.title, summary: v.summary, body: v.body, kind: v.kind,
    publishedAt: v.publishedAt, updatedAt: v.updatedAt, ...(date(v.startsAt) && { startsAt: v.startsAt }),
    ...(date(v.endsAt) && { endsAt: v.endsAt }), attachments };
}
export type ReadResult<T> = { ok: true; value: T } | { ok: false };
const ok = <T>(value: T): ReadResult<T> => ({ ok: true, value });
const failed = { ok: false } as const;
export const cmsConfigured = () => Boolean(process.env.MARUTHI_CONTENT_API_URL?.trim());
function endpoint(path: string) {
  const raw = process.env.MARUTHI_CONTENT_API_URL?.trim();
  if (!raw) throw new Error('CMS URL missing');
  const base = new URL(raw);
  if (base.username || base.password || base.search || base.hash || base.pathname !== '/' ||
    (base.protocol !== 'https:' && !(base.protocol === 'http:' && ['localhost','127.0.0.1','[::1]'].includes(base.hostname)))) throw new Error('CMS URL invalid');
  return new URL(path, base);
}
async function request(path: string): Promise<unknown | null> {
  const response = await readPublished(endpoint(path), { signal: AbortSignal.timeout(4000), cache: 'no-store', redirect: 'error', headers: { accept: 'application/json' } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('CMS request unavailable');
  return response.json();
}
async function all<T>(resource: string, institution: string, parse: (value: unknown) => T | undefined): Promise<ReadResult<T[]>> {
  if (!cmsConfigured()) return failed;
  try {
    const values: T[] = [];
    // Bounded pagination protects the public site. Any truncated or malformed
    // list is treated as unavailable rather than pretending it is complete.
    for (let offset = 0; offset < 10000; offset += 100) {
      const data = await request('/api/v1/' + resource + '?' + new URLSearchParams({ institution, ...(resource!=='leadership'?{includeShared:'1'}:{}), limit: '100', offset: String(offset) }));
      if (!object(data) || !Array.isArray(data.items) || data.items.length > 100 || !Number.isSafeInteger(data.total) || (data.total as number) < 0) return failed;
      for (const row of data.items) {
        const item = parse(row);
        if (item) values.push(item);
      }
      if (offset + data.items.length >= (data.total as number)) return ok(values);
      if (data.items.length !== 100) return failed;
    }
  } catch { /* no remote details exposed */ }
  return failed;
}

export async function loadArticles(options: { kinds?: EditorialItem['kind'][]; limit?: number } = {}): Promise<ReadResult<EditorialItem[]>> {
  if (!cmsConfigured()) return ok(getPublishedEditorial({ institution: COE, ...options }));
  const result = await all('articles', COE, article);
  if (!result.ok) return result;
  const items = result.value.filter(i => !options.kinds || options.kinds.includes(i.kind))
    .sort((a,b) => (b.eventDate ?? b.publishedAt).localeCompare(a.eventDate ?? a.publishedAt));
  return ok(typeof options.limit === 'number' ? items.slice(0, options.limit) : items);
}
export async function loadArticle(slug: string): Promise<ReadResult<EditorialItem | null>> {
  if (!slugPattern.test(slug)) return ok(null);
  if (!cmsConfigured()) {
    const item = getEditorialBySlug(slug);
    return ok(item?.institution === COE ? item : null);
  }
  try {
    const data = await request('/api/v1/articles/' + encodeURIComponent(slug)+'?'+new URLSearchParams({institution:COE,includeShared:'1'}));
    if (data === null) return ok(null);
    if (!object(data) || !object(data.item)) return failed;
    const item = article(data.item);
    return ok(item?.slug === slug ? item : null);
  } catch { return failed; }
}
export async function loadPeople(options: { roles?: PersonRecord['role'][]; limit?: number; trust?: boolean } = {}): Promise<ReadResult<PersonRecord[]>> {
  if (!cmsConfigured()) {
    let rows = getCurrentPeople({ institution: COE, roles: options.roles });
    if (typeof options.limit === 'number') rows = rows.slice(0, options.limit);
    return ok(rows);
  }
  const result = await all('leadership', COE, v => person(v, COE));
  if (!result.ok) return result;
  let people = result.value.filter(p => !options.roles || options.roles.includes(p.role));
  if (options.trust) {
    const trust = await loadTrust();
    if (!trust.ok) return trust;
    people = [...people.filter(p => !trustRoles.includes(p.role)), ...trust.value.filter(p => trustRoles.includes(p.role))];
  }
  return ok(typeof options.limit === 'number' ? people.slice(0, options.limit) : people);
}
export async function loadTrust(): Promise<ReadResult<PersonRecord[]>> {
  if (!cmsConfigured()) return ok([]);
  const result = await all('leadership', 'group', v => person(v, 'group'));
  return result.ok ? ok(result.value.filter(p => governingRoles.has(p.role))) : result;
}
export async function loadNotices(): Promise<ReadResult<Notice[]>> {
  if (!cmsConfigured()) return ok([]);
  return all('notices', COE, notice);
}
export async function loadNotice(slug: string): Promise<ReadResult<Notice | null>> {
  if (!cmsConfigured() || !slugPattern.test(slug)) return ok(null);
  try {
    const data = await request('/api/v1/notices/' + encodeURIComponent(slug)+'?'+new URLSearchParams({institution:COE,includeShared:'1'}));
    if (data === null) return ok(null);
    if (!object(data) || !object(data.item)) return failed;
    const item = notice(data.item);
    return ok(item?.slug === slug ? item : null);
  } catch { return failed; }
}
