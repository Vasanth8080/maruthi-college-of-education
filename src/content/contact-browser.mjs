/** Public-only, browser-side directory. No private API or credentials. */
const roles = Object.freeze({
  'group-general': ['group', 'phone'],
  'group-whatsapp': ['group', 'phone'],
  'group-admissions': ['group', 'phone'],
  'group-admissions-email': ['group', 'email'],
  'group-transport': ['group', 'phone'],
  'group-transport-email': ['group', 'email'],
  'group-hostel-phone': ['group', 'phone'],
  'group-hostel-email': ['group', 'email'],
  'group-careers-email': ['group', 'email'],
  'coe-email': ['college-of-education', 'email'],
  'coe-admin-email': ['college-of-education', 'email'],
  'coe-office': ['college-of-education', 'phone'],
  'coe-admissions': ['college-of-education', 'phone'],
  'coe-admissions-email': ['college-of-education', 'email'],
  'coe-placement-phone': ['college-of-education', 'phone'],
  'coe-placement-email': ['college-of-education', 'email'],
});
const isPhone = (v) => typeof v === 'string' && /^\+91[6-9]\d{9}$/.test(v);
const isEmail = (v) => typeof v === 'string' && v.length <= 254 && /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/.test(v) && !v.includes('..');
/** Full successful snapshots are authoritative; retired keys distinguish withdrawals from unassigned optional roles. */
export function parseContacts(data) {
  if (!data || data.version !== 1 || data.ready !== true || !Array.isArray(data.items) || data.items.length > 100 || !Array.isArray(data.retiredKeys) || data.retiredKeys.length > 100 || data.retiredKeys.some(key => typeof key !== 'string')) return null;
  const map = new Map();
  map.retiredKeys = new Set(data.retiredKeys.filter(key=>Object.hasOwn(roles,key)));
  for (const row of data.items) {
    if (!row || typeof row !== 'object' || typeof row.key !== 'string') return null;
    if (!Object.hasOwn(roles, row.key)) continue;
    const [institution, channel] = roles[row.key];
    if (map.has(row.key) || map.retiredKeys.has(row.key) || row.institution !== institution || row.channel !== channel ||
        typeof row.label !== 'string' || !row.label.trim() ||
        !(channel === 'phone' ? isPhone(row.value) : isEmail(row.value))) return null;
    map.set(row.key, { key: row.key, institution, channel, label: row.label, value: row.value });
  }
  return map;
}
const formatPhone = (v) => '+91 ' + v.slice(3, 8) + ' ' + v.slice(8);
/** Preserve the original, encoded WhatsApp message when resolving a role. */
function resolveRole(map, key, exact = false) {
  if (map.retiredKeys?.has(key)) return null;
  if (map.has(key)) return map.get(key);
  if (!exact && key === 'coe-admissions' && !map.retiredKeys?.has('group-admissions')) return map.get('group-admissions');
  if (!exact && key === 'group-whatsapp' && !map.retiredKeys?.has('group-general')) return map.get('group-general');
  return null;
}
export function contactTarget(map, key, kind, message, exact = false) {
  const row = resolveRole(map, key, exact);
  if (!row || (kind === 'email' ? row.channel !== 'email' : row.channel !== 'phone')) return null;
  if (kind === 'phone') return { href: 'tel:' + row.value, display: formatPhone(row.value) };
  if (kind === 'email') return { href: 'mailto:' + encodeURIComponent(row.value).replace(/%40/g, '@'), display: row.value };
  if (kind === 'whatsapp') {
    const href = new URL('https://wa.me/' + row.value.slice(1));
    if (message) href.searchParams.set('text', message);
    return { href: href.href, display: formatPhone(row.value) };
  }
  return null;
}
export function applyContacts(root, map) {
  for (const node of root.querySelectorAll('[data-contact-key]')) {
    const { contactKey, contactKind, contactPrefix, contactMessage, contactExact } = node.dataset;
    let message = contactMessage;
    // The enquiry form may already have assembled the draft on this page.
    // Keep its text when the common WhatsApp destination is updated.
    if (node.hasAttribute('data-wa-link')) {
      try { message = new URL(node.getAttribute('href') || '').searchParams.get('text') || message; } catch {}
      if (message) node.dataset.contactMessage = message;
    }
    const target = contactTarget(map, contactKey, contactKind, message, contactExact === 'true');
    if (!target) {
      node.removeAttribute('href');
      if (contactPrefix !== undefined) node.textContent = '';
      node.hidden = true;
      continue;
    }
    node.setAttribute('href', target.href);
    if (contactPrefix !== undefined) node.textContent = contactPrefix + target.display;
    node.hidden = false;
  }
  for (const row of root.querySelectorAll('[data-contact-row]')) row.hidden = !row.querySelector('[data-contact-key]:not([hidden])');
  const whatsapp = resolveRole(map, 'group-whatsapp')?.value;
  for (const form of root.querySelectorAll('[data-contact-form]')) {
    if (whatsapp) form.dataset.whatsapp = whatsapp.slice(1);
    else delete form.dataset.whatsapp;
    form.hidden = !whatsapp;
  }
  for (const status of root.querySelectorAll('[data-contact-form-status]')) status.hidden = Boolean(whatsapp);
}
export async function refreshContacts({ endpoint, root, storage, request = fetch, previousSnapshot = null }) {
  const storageKey = 'maruthi-public-contacts-v1-roles:' + endpoint;
  let snapshot = previousSnapshot;
  try { snapshot = parseContacts(JSON.parse(storage?.getItem(storageKey) || 'null')) || snapshot; } catch {}
  try {
    const response = await request(endpoint, { method: 'GET', credentials: 'omit', cache: 'no-store', redirect: 'error', headers: { accept: 'application/json' }, signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error('Directory unavailable');
    const map = parseContacts(await response.json());
    if (!map) throw new Error('Invalid directory');
    snapshot = map;
    try {
      // Clear first: a quota error must not leave an older snapshot after withdrawal.
      storage?.removeItem(storageKey);
      storage?.setItem(storageKey, JSON.stringify({ version: 1, ready: true, items: [...map.values()], retiredKeys: [...map.retiredKeys] }));
    } catch {}
  } catch { /* use the last approved snapshot, never the disabled static fallback */ }
  applyContacts(root, snapshot || new Map());
  return snapshot;
}
export function startContactDirectory(root = document) {
  const endpoint = root.body.dataset.contactEndpoint;
  if (root.body.dataset.contactDirectory !== 'true' || !endpoint) return;
  let storage;
  try { storage = localStorage; } catch {}
  let running = false;
  let snapshot = null;
  async function run() {
    if (running) return;
    running = true;
    try { snapshot = await refreshContacts({ endpoint, root, storage, previousSnapshot: snapshot }); } finally { running = false; }
  }
  void run();
  window.addEventListener('focus', run);
  root.addEventListener('visibilitychange', () => { if (!root.hidden) void run(); });
  window.addEventListener('pageshow', run);
  window.setInterval(() => { if (!root.hidden) void run(); }, 60000);
}
