import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../Modal';
import { Field, runRules, focusFirstError } from '../Field';
import { LogoBadge } from '../Cards';
import { Icon } from '../../lib/icons';
import { useApp } from '../../context/AppContext';
import { store } from '../../lib/store';
import { activity, company, emailRule, findItem, getApps, getProfile, hasApplied, PHONE_RE, req } from '../../lib/helpers';

const BRANCHES = ['B.Tech – CSE', 'B.Tech – IT', 'B.Tech – ECE', 'B.Tech – Other', 'BCA', 'MCA', 'B.Sc', 'MBA', 'Other'];
const YEARS = ['2026', '2027', '2028', '2029'];
const ORDER = ['a_name', 'a_email', 'a_phone', 'a_college', 'a_branch', 'a_year'];

export default function ApplyModal({ kind, id, isTop, onClose }) {
  const { toast, emit, closeAll } = useApp();
  const item = findItem(kind, id);
  const c = company(item.co);
  const formRef = useRef(null);
  const p = getProfile();
  const [v, setV] = useState({
    a_name: p.name === 'Guest' ? '' : p.name, a_email: p.email, a_phone: p.phone,
    a_college: p.college, a_branch: p.branch, a_year: p.year, a_note: '',
  });
  const [errors, setErrors] = useState({});
  const [consent, setConsent] = useState(false);
  const [consentErr, setConsentErr] = useState('');
  const [done, setDone] = useState(null);

  // already applied -> tell the user and don't show the form
  if (!done && hasApplied(kind, id)) {
    return (
      <Modal title={'Apply for ' + item.title} size="md" onClose={onClose} isTop={isTop}>
        <h2>Already applied</h2>
        <p>You already have a demo application for this role. See My Applications.</p>
        <div className="form-actions"><Link className="btn btn-primary" to="/applications" onClick={closeAll}>View My Applications</Link><button className="btn btn-ghost" onClick={onClose}>Close</button></div>
      </Modal>
    );
  }

  const set = (k) => (val) => { setV((s) => ({ ...s, [k]: val })); setErrors((e) => ({ ...e, [k]: '' })); };

  const submit = (e) => {
    e.preventDefault();
    const errs = runRules(v, {
      a_name: req('Full name'), a_email: emailRule,
      a_phone: (x) => (!x ? 'Phone number is required.' : PHONE_RE.test(x) ? '' : 'Enter a valid phone number (9–15 digits).'),
      a_college: req('College'), a_branch: req('Branch'), a_year: req('Graduation year'),
    });
    setErrors(errs);
    setConsentErr(consent ? '' : 'Please confirm to continue.');
    if (Object.keys(errs).length) focusFirstError(formRef.current, errs, ORDER);
    if (Object.keys(errs).length || !consent) return;

    const rec = {
      id: 'APP-' + Date.now().toString(36).toUpperCase(), kind, refId: id, title: item.title, company: c.name, co: item.co,
      name: v.a_name.trim(), email: v.a_email.trim(), phone: v.a_phone.trim(), college: v.a_college.trim(),
      branch: v.a_branch, year: v.a_year, note: v.a_note.trim(), ts: Date.now(), status: 'Demo – submitted',
    };
    store.set('apps', [rec].concat(getApps()));
    const pr = store.get('profile', {});
    if (!pr.college || !pr.phone) {
      store.set('profile', Object.assign(getProfile(), {
        college: pr.college || rec.college, phone: pr.phone || rec.phone, branch: pr.branch || rec.branch, year: pr.year || rec.year,
        name: pr.name && pr.name !== 'Guest' ? pr.name : rec.name, email: pr.email || rec.email,
      }));
    }
    activity('Applied (demo) for ' + item.title + ' at ' + c.name);
    emit();
    setDone(rec);
  };

  if (done) {
    return (
      <Modal title={'Apply for ' + item.title} size="md" onClose={onClose} isTop={isTop}>
        <div className="success">
          <div className="tick"><Icon name="check" size={30} /></div>
          <h2>Demo application saved</h2>
          <p>Your practice application for <strong>{item.title}</strong> at {c.name} was saved in this browser. <strong>It was not sent to the company.</strong></p>
          <p className="muted sm">Reference: {done.id}</p>
          <div className="form-actions center">
            <Link className="btn btn-primary" to="/applications" onClick={closeAll}>View My Applications</Link>
            <button className="btn btn-ghost" onClick={onClose}>Keep browsing</button>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title={'Apply for ' + item.title} size="md" onClose={onClose} isTop={isTop}>
      <h2>Apply Now</h2>
      <div className="apply-target"><LogoBadge c={c} /><div><strong>{item.title}</strong><br /><span className="muted sm">{c.name} · {item.loc} · {item.mode}</span></div></div>
      <p className="notice">Demo application — this is not sent to {c.name}. It is stored only in this browser so you can practise the process.</p>
      <form ref={formRef} onSubmit={submit} noValidate>
        <div className="form-grid">
          <Field id="a_name" label="Full name" req value={v.a_name} onChange={set('a_name')} error={errors.a_name} auto="name" />
          <Field id="a_email" label="Email" req type="email" value={v.a_email} onChange={set('a_email')} error={errors.a_email} auto="email" />
          <Field id="a_phone" label="Phone number" req type="tel" value={v.a_phone} onChange={set('a_phone')} error={errors.a_phone} ph="+91 98765 43210" auto="tel" />
          <Field id="a_college" label="College / University" req value={v.a_college} onChange={set('a_college')} error={errors.a_college} />
          <Field id="a_branch" label="Branch / Degree" req type="select" options={BRANCHES} value={v.a_branch} onChange={set('a_branch')} error={errors.a_branch} />
          <Field id="a_year" label="Graduation year" req type="select" options={YEARS} value={v.a_year} onChange={set('a_year')} error={errors.a_year} />
          <Field id="a_note" label="Why are you a good fit? (optional)" type="textarea" cls="full" ph="Mention a relevant project, skill or course." value={v.a_note} onChange={set('a_note')} />
          <div className="field full">
            <label className="check"><input type="checkbox" id="a_ok" checked={consent} onChange={(e) => { setConsent(e.target.checked); setConsentErr(''); }} /> <span>I understand this is a demo and nothing is sent to the company.</span></label>
            <p className="err" id="a_ok-err" role="alert">{consentErr}</p>
          </div>
        </div>
        <div className="form-actions"><button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button><button className="btn btn-primary" type="submit">Submit demo application</button></div>
      </form>
    </Modal>
  );
}
