import { store } from './store';
import { COMPANIES, JOBS, INTERNSHIPS, DRIVES } from '../data/data';

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^\+?\d[\d\s-]{8,14}\d$/;

export const company = (id) =>
  COMPANIES.find((c) => c.id === id) || { name: 'Company', initials: '??', color: '#14b8a6' };

export const fmtDate = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export const ago = (ts) => {
  const m = Math.max(1, Math.round((Date.now() - ts) / 60000));
  if (m < 60) return m + ' min ago';
  const h = Math.round(m / 60);
  if (h < 24) return h + ' hr ago';
  const d = Math.round(h / 24);
  return d + (d === 1 ? ' day ago' : ' days ago');
};

export const money = (n) => (n ? '₹' + n.toLocaleString('en-IN') + '/month' : 'Unpaid / not listed');

export const initials = (n) =>
  (String(n || 'G').trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('') || 'G').toUpperCase();

export const uniq = (a) => Array.from(new Set(a)).sort();

/* ----- email / required validators (return '' when valid, a message otherwise) ----- */
export const req = (label) => (v) => (v ? '' : `${label} is required.`);
export const emailRule = (v) =>
  !v ? 'Email is required.' : EMAIL_RE.test(v) ? '' : 'Enter a valid email address, like name@example.com.';

/* ----- activity feed ----- */
export function activity(text) {
  const a = store.get('activity', []);
  a.unshift({ t: text, ts: Date.now() });
  store.set('activity', a.slice(0, 30));
}

/* ----- profile / session ----- */
export const getSession = () => store.get('session', null);
export const getProfile = () =>
  Object.assign(
    { name: (getSession() || {}).name || '', email: (getSession() || {}).email || '', college: '', branch: '', year: '', phone: '', goal: '' },
    store.get('profile', {})
  );

/* ----- saved + applications ----- */
export const getSaved = () => store.get('saved', []);
export const isSaved = (k, id) => getSaved().some((s) => s.k === k && s.id === id);
export const getApps = () => store.get('apps', []);
export const hasApplied = (k, id) => getApps().some((a) => a.kind === k && a.refId === id);
export const isRegistered = (id) => store.get('regs', []).some((r) => r.driveId === id);

/* ----- course progress ----- */
export const lessonsDone = (id) => store.get('lessons', {})[id] || [];
export function courseProgress(c) {
  const d = store.get('lessons', {});
  if (d[c.id]) return Math.round((d[c.id].length / c.lessons.length) * 100);
  return c.seed;
}
export const hasRealProgress = (c) => !!store.get('lessons', {})[c.id];

/* ----- drives ----- */
export function driveStatus(d) {
  if (d.regIn < 0) return ['Closed', 'closed'];
  if (d.opensIn > 0) return ['Opens soon', 'soon'];
  if (d.regIn <= 3) return ['Closing soon', 'warn'];
  return ['Registration open', 'open'];
}
export const canRegister = (d) => {
  const st = driveStatus(d)[0];
  return st === 'Registration open' || st === 'Closing soon';
};

/* ----- notifications ----- */
export function getNotifs() {
  const out = [{ id: 'n1', t: 'Welcome to CareerPrep! Start with a course or try the AI Advisor.', ts: Date.now() - 36e5 }];
  DRIVES.filter((d) => d.regIn >= 0 && d.regIn <= 3 && !isRegistered(d.id)).forEach((d) =>
    out.push({
      id: 'n-d' + d.id,
      t: `Sample drive “${d.title}” (${company(d.co).name}) closes in ${d.regIn} day${d.regIn === 1 ? '' : 's'} (sample date).`,
      ts: Date.now() - 72e5,
    })
  );
  if (!getApps().length) out.push({ id: 'n2', t: 'Tip: submit a demo application to practise the apply flow.', ts: Date.now() - 864e5 });
  if (!store.get('lessons', {})[Object.keys(store.get('lessons', {}))[0]])
    out.push({ id: 'n3', t: 'Pick a course and mark your first lesson complete.', ts: Date.now() - 1728e5 });
  return out;
}
export const notifCount = () => {
  const read = store.get('notifRead', []);
  return getNotifs().filter((n) => !read.includes(n.id)).length;
};

export const findItem = (kind, id) => (kind === 'job' ? JOBS : INTERNSHIPS).find((x) => x.id === id);
