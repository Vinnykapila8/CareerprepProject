import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { EMAIL_RE } from '../lib/helpers';

/* One component for both /login and /signup (mode = 'login' | 'signup'). */
export default function Auth({ mode }) {
  const isUp = mode === 'signup';
  const { signIn, signUp, guest } = useApp();
  const navigate = useNavigate();
  const [sp] = useSearchParams();
  const rawNext = sp.get('next');
  const next = rawNext && /^\/[\w-]+(\/[\w-]+)?$/.test(rawNext) ? rawNext : '/dashboard';

  const formRef = useRef(null);
  const timerRef = useRef(null);
  const [v, setV] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState({ password: false, confirm: false });
  const [msg, setMsg] = useState({ text: '', cls: '' });
  const [busy, setBusy] = useState(false);

  useEffect(() => () => clearTimeout(timerRef.current), []);
  useEffect(() => { setErrors({}); setMsg({ text: '', cls: '' }); }, [mode]);

  const set = (k) => (e) => { setV((s) => ({ ...s, [k]: e.target.value })); setErrors((x) => ({ ...x, [k]: '' })); };

  const validate = () => {
    const e = {};
    if (isUp && v.name.trim().length < 2) e.name = 'Enter your full name.';
    const mail = v.email.trim();
    e.email = !mail ? 'Email is required.' : EMAIL_RE.test(mail) ? '' : 'Enter a valid email address, like name@example.com.';
    e.password = !v.password ? 'Password is required.' : isUp && (v.password.length < 8 || !/[A-Za-z]/.test(v.password) || !/\d/.test(v.password)) ? 'Use at least 8 characters with a letter and a number.' : '';
    if (isUp) e.confirm = !v.confirm ? 'Confirm your password.' : v.confirm !== v.password ? 'Passwords do not match.' : '';
    Object.keys(e).forEach((k) => { if (!e[k]) delete e[k]; });
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    setMsg({ text: '', cls: '' });
    const errs = validate();
    setErrors(errs);
    const first = ['name', 'email', 'password', 'confirm'].find((k) => errs[k]);
    if (first) { formRef.current.querySelector('#' + first).focus(); return; }
    setBusy(true);
    const job = isUp ? signUp(v.name, v.email, v.password) : signIn(v.email, v.password);
    job
      .then((r) => {
        if (!r.ok) { setMsg({ text: r.msg, cls: 'bad' }); return; }
        setMsg({ text: isUp ? 'Demo account created. Redirecting…' : 'Signed in. Redirecting…', cls: 'good' });
        timerRef.current = setTimeout(() => navigate(next), 500);
      })
      .catch(() => setMsg({ text: 'Something went wrong. Please try again.', cls: 'bad' }))
      .finally(() => setBusy(false));
  };

  const pwField = (id, label, auto) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="pw">
        <input id={id} type={show[id] ? 'text' : 'password'} autoComplete={auto} value={v[id]} onChange={set(id)} className={errors[id] ? 'invalid' : ''} aria-invalid={!!errors[id]} />
        <button type="button" aria-pressed={show[id]} aria-label={`Show or hide ${id === 'confirm' ? 'confirm ' : ''}password`} onClick={() => setShow((s) => ({ ...s, [id]: !s[id] }))}>{show[id] ? 'Hide' : 'Show'}</button>
      </div>
      <p className="err" id={id + '-err'} role="alert">{errors[id] || ''}</p>
    </div>
  );

  return (
    <div className="container">
      <div className="auth">
        <div className="auth-side">
          {isUp ? (
            <>
              <h1>Start your <span>career journey</span></h1>
              <ul><li>Track progress across courses</li><li>Practise applying with demo applications</li><li>Build a resume and rehearse interviews</li></ul>
            </>
          ) : (
            <>
              <h1>Welcome back to <span>CareerPrep</span></h1>
              <ul><li>Pick up your courses and practice</li><li>See your demo applications and saved jobs</li><li>Public pages never need an account</li></ul>
            </>
          )}
        </div>
        <div className="card auth-card">
          <h2>{isUp ? 'Sign Up' : 'Sign In'}</h2>
          <form ref={formRef} onSubmit={submit} noValidate>
            {isUp && (
              <div className="field">
                <label htmlFor="name">Full name</label>
                <input id="name" type="text" autoComplete="name" value={v.name} onChange={set('name')} className={errors.name ? 'invalid' : ''} aria-invalid={!!errors.name} />
                <p className="err" id="name-err" role="alert">{errors.name || ''}</p>
              </div>
            )}
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" autoComplete="email" value={v.email} onChange={set('email')} className={errors.email ? 'invalid' : ''} aria-invalid={!!errors.email} />
              <p className="err" id="email-err" role="alert">{errors.email || ''}</p>
            </div>
            {pwField('password', 'Password', isUp ? 'new-password' : 'current-password')}
            {isUp && pwField('confirm', 'Confirm password', 'new-password')}
            {isUp && <p className="muted sm">At least 8 characters, with a letter and a number.</p>}
            <div className={`form-msg ${msg.cls}`} role="alert">{msg.text}</div>
            <button className="btn btn-primary btn-lg" style={{ width: '100%' }} type="submit" disabled={busy}>{isUp ? 'Sign Up' : 'Sign In'}</button>
          </form>
          {!isUp && (
            <>
              <div className="sep">or</div>
              <button className="btn btn-outline" style={{ width: '100%' }} type="button" onClick={() => { guest(); navigate(next); }}>Continue as guest</button>
              <p className="alt">New here? <Link to="/signup">Create a demo account</Link></p>
            </>
          )}
          {isUp && <p className="alt">Already have an account? <Link to="/login">Sign in</Link></p>}
        </div>
      </div>
    </div>
  );
}
