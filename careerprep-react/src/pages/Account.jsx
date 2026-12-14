import { useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Field, runRules, focusFirstError } from '../components/Field';
import Accordion from '../components/Accordion';
import { PageHead } from '../components/Parts';
import { FAQS } from '../data/data';
import { store } from '../lib/store';
import { EMAIL_RE, ago, getNotifs, getProfile, initials, req } from '../lib/helpers';

const TABS = ['notifications', 'profile', 'settings', 'help'];

function Notifications() {
  const { emit } = useApp();
  const read = store.get('notifRead', []);
  const n = getNotifs();
  return (
    <>
      <div className="sec-head"><h2>Notifications</h2><button className="btn btn-outline btn-sm" onClick={() => { store.set('notifRead', n.map((x) => x.id)); emit(); }}>Mark all as read</button></div>
      <ul className="list card pad">
        {n.map((x) => (
          <li className={`row-item ${read.includes(x.id) ? '' : 'unread'}`} key={x.id}>
            <span className={`dot-s ${read.includes(x.id) ? 'off' : ''}`} />
            <div className="grow">{x.t}<br /><span className="muted sm">{ago(x.ts)}</span></div>
          </li>
        ))}
      </ul>
    </>
  );
}

function Profile() {
  const { toast, emit, updateSessionName } = useApp();
  const p = getProfile();
  const formRef = useRef(null);
  const [v, setV] = useState({ p_name: p.name, p_email: p.email, p_phone: p.phone, p_college: p.college, p_branch: p.branch, p_year: p.year, p_goal: p.goal });
  const [errors, setErrors] = useState({});
  const set = (k) => (val) => { setV((s) => ({ ...s, [k]: val })); setErrors((e) => ({ ...e, [k]: '' })); };

  const submit = (e) => {
    e.preventDefault();
    const errs = runRules(v, { p_name: req('Name'), p_email: (x) => (x && !EMAIL_RE.test(x) ? 'Enter a valid email address.' : '') });
    setErrors(errs);
    if (Object.keys(errs).length) { focusFirstError(formRef.current, errs, ['p_name', 'p_email']); return; }
    const np = { name: v.p_name.trim(), email: v.p_email.trim(), phone: v.p_phone.trim(), college: v.p_college.trim(), branch: v.p_branch.trim(), year: v.p_year, goal: v.p_goal.trim() };
    store.set('profile', np);
    updateSessionName(np.name);
    toast('Profile saved', 'ok');
    emit();
  };

  return (
    <>
      <div className="sec-head"><h2>Profile</h2></div>
      <form className="card pad" ref={formRef} onSubmit={submit} noValidate>
        <div className="prof-top"><span className="avatar lg">{initials(p.name)}</span><div><strong>{p.name || 'Student'}</strong><br /><span className="muted sm">Avatar uses your initials. Details are stored only in this browser.</span></div></div>
        <div className="form-grid">
          <Field id="p_name" label="Full name" req value={v.p_name} onChange={set('p_name')} error={errors.p_name} />
          <Field id="p_email" label="Email" type="email" value={v.p_email} onChange={set('p_email')} error={errors.p_email} />
          <Field id="p_phone" label="Phone" type="tel" value={v.p_phone} onChange={set('p_phone')} />
          <Field id="p_college" label="College / University" value={v.p_college} onChange={set('p_college')} />
          <Field id="p_branch" label="Branch / Degree" value={v.p_branch} onChange={set('p_branch')} />
          <Field id="p_year" label="Graduation year" type="select" options={['2026', '2027', '2028', '2029']} value={v.p_year} onChange={set('p_year')} />
          <Field id="p_goal" label="Career goal" type="textarea" rows={3} cls="full" ph="e.g. Web developer at a product company" value={v.p_goal} onChange={set('p_goal')} />
        </div>
        <div className="form-actions"><button className="btn btn-primary" type="submit">Save profile</button></div>
      </form>
    </>
  );
}

function Settings() {
  const { theme, setTheme, signOut } = useApp();
  const reset = () => {
    if (!window.confirm('This clears demo applications, saved items, progress, feedback, resume and accounts in this browser. Continue?')) return;
    const t = localStorage.getItem('cp_theme');
    Object.keys(localStorage).filter((k) => k.startsWith('cp_')).forEach((k) => localStorage.removeItem(k));
    if (t) localStorage.setItem('cp_theme', t);
    window.location.href = '/';
  };
  return (
    <>
      <div className="sec-head"><h2>Settings</h2></div>
      <div className="card pad">
        <h3>Appearance</h3>
        <div className="seg" role="radiogroup" aria-label="Theme">
          {['dark', 'light'].map((t) => (
            <button key={t} role="radio" aria-checked={theme === t} className={theme === t ? 'on' : ''} onClick={() => setTheme(t)}>{t[0].toUpperCase() + t.slice(1)}</button>
          ))}
        </div>
      </div>
      <div className="card pad"><h3>Demo data</h3><p className="muted">Applications, saved items, progress, feedback and your resume draft are stored in this browser’s localStorage.</p><button className="btn btn-outline" onClick={reset}>Reset all demo data</button></div>
      <div className="card pad"><h3>Account</h3><p className="muted">Demo authentication only. Passwords are salted and hashed in your browser, but this is not secure multi-user authentication.</p><button className="btn btn-ghost" onClick={signOut}>Sign out</button></div>
    </>
  );
}

function Help() {
  return (
    <>
      <div className="sec-head"><h2>Help &amp; Support</h2></div>
      <div className="card pad"><p>CareerPrep is a frontend-only demo with no support team or backend. These answers cover common questions.</p></div>
      <Accordion items={FAQS} prefix="h" />
      <p><Link className="btn btn-outline btn-sm" to="/advisor">Ask the AI Advisor</Link></p>
    </>
  );
}

export default function Account() {
  const { tab } = useParams();
  if (tab && !TABS.includes(tab)) return <Navigate to="/account/profile" replace />;
  const t = tab || 'profile';
  return (
    <div className="container">
      <PageHead title="My Account" />
      <div className="chips">
        {TABS.map((x) => <Link key={x} className={`chip ${x === t ? 'on' : ''}`} to={`/account/${x}`} aria-current={x === t ? 'page' : undefined}>{x[0].toUpperCase() + x.slice(1)}</Link>)}
      </div>
      <div id="acct">
        {t === 'notifications' && <Notifications />}
        {t === 'profile' && <Profile />}
        {t === 'settings' && <Settings />}
        {t === 'help' && <Help />}
      </div>
    </div>
  );
}
