/* ------------------------------------------------------------------
   Promise-based "API" layer.
   The original project read its data synchronously from window.CP_DATA.
   Here every data read / long-running action returns a Promise so the
   pages fetch their data with  useEffect(() => { api().then(...) }, []).
------------------------------------------------------------------- */
import { COMPANIES, JOBS, INTERNSHIPS, DRIVES, COURSES, INTERVIEW, MCQS, CODING } from '../data/data';
import { RULES } from '../data/advisorRules.jsx';

const COLLECTIONS = {
  companies: COMPANIES,
  jobs: JOBS,
  internships: INTERNSHIPS,
  drives: DRIVES,
  courses: COURSES,
  interview: INTERVIEW,
  mcqs: MCQS,
  coding: CODING,
};

/** Resolve with a collection after a short simulated network delay. */
export function fetchCollection(name, delay = 250) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const rows = COLLECTIONS[name];
      if (rows) resolve(rows);
      else reject(new Error(`Unknown collection "${name}"`));
    }, delay);
  });
}

/** Home page needs five collections at once -> Promise.all */
export function fetchHomeData() {
  return Promise.all([
    fetchCollection('courses'),
    fetchCollection('jobs'),
    fetchCollection('internships'),
    fetchCollection('companies'),
    fetchCollection('drives'),
  ]).then(([courses, jobs, internships, companies, drives]) => ({ courses, jobs, internships, companies, drives }));
}

/** Salted SHA-256 (demo auth only). Always returns a Promise. */
export function hashPassword(pw, salt) {
  const data = new TextEncoder().encode(salt + '::' + pw);
  if (window.crypto && window.crypto.subtle) {
    return window.crypto.subtle.digest('SHA-256', data).then((buf) =>
      Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('')
    );
  }
  let h = 5381;
  for (const b of data) h = ((h << 5) + h + b) >>> 0;
  return Promise.resolve('fallback-' + h.toString(16)); // non-cryptographic fallback for demo only
}

export const makeSalt = () =>
  Array.from(
    window.crypto && window.crypto.getRandomValues
      ? window.crypto.getRandomValues(new Uint8Array(8))
      : [Math.floor(Math.random() * 255)]
  )
    .map((b) => b.toString(16))
    .join('');

/** Rule-based advisor: resolves with the first matching rule (or null) after a "typing" delay. */
export function getAdvisorRule(text) {
  const lc = text.toLowerCase();
  return new Promise((resolve) => {
    setTimeout(() => resolve(RULES.find((r) => r.k.test(lc)) || null), 550);
  });
}

/** Run a user's JavaScript against a problem's tests. Resolves with { error } or { rows, pass }. */
export function runCodingTests(code, problem) {
  return new Promise((resolve) => {
    let fn;
    try {
      // eslint-disable-next-line no-new-func
      fn = new Function(code + '\n;return ' + problem.fn + ';')();
      if (typeof fn !== 'function') throw new Error('Function ' + problem.fn + ' was not found.');
    } catch (e) {
      resolve({ error: e.message });
      return;
    }
    let pass = 0;
    const rows = problem.tests.map(([args, exp], i) => {
      let got;
      let err;
      try {
        got = fn(...JSON.parse(JSON.stringify(args)));
      } catch (e) {
        err = e.message;
      }
      const ok = !err && JSON.stringify(got) === JSON.stringify(exp);
      if (ok) pass++;
      return {
        i: i + 1,
        ok,
        text: `Test ${i + 1}: ${ok ? 'passed' : 'failed'} — input ${JSON.stringify(args).slice(0, 60)}, expected ${JSON.stringify(exp).slice(0, 60)}${
          ok ? '' : ', got ' + (err ? 'error: ' + err : String(JSON.stringify(got)).slice(0, 60))
        }`,
      };
    });
    resolve({ rows, pass, total: problem.tests.length });
  });
}
