import { useRef, useState } from 'react';
import Modal from '../Modal';
import { Field, runRules, focusFirstError } from '../Field';
import { LogoBadge } from '../Cards';
import { Icon } from '../../lib/icons';
import { useApp } from '../../context/AppContext';
import { store } from '../../lib/store';
import { DRIVES } from '../../data/data';
import { activity, company, emailRule, getProfile, isRegistered, req } from '../../lib/helpers';

const ORDER = ['r_name', 'r_email', 'r_college', 'r_cgpa'];

export default function RegisterModal({ id, isTop, onClose }) {
  const { emit } = useApp();
  const d = DRIVES.find((x) => x.id === id), c = company(d.co), p = getProfile();
  const formRef = useRef(null);
  const [v, setV] = useState({ r_name: p.name === 'Guest' ? '' : p.name, r_email: p.email, r_college: p.college, r_cgpa: '' });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const set = (k) => (val) => { setV((s) => ({ ...s, [k]: val })); setErrors((e) => ({ ...e, [k]: '' })); };

  if (!done && isRegistered(id)) {
    return (
      <Modal title={'Register for ' + d.title} size="md" onClose={onClose} isTop={isTop}>
        <h2>Already registered</h2>
        <p>You are already registered (demo) for this drive.</p>
        <div className="form-actions"><button className="btn btn-primary" onClick={onClose}>Close</button></div>
      </Modal>
    );
  }

  const submit = (e) => {
    e.preventDefault();
    const errs = runRules(v, {
      r_name: req('Full name'), r_email: emailRule, r_college: req('College'),
      r_cgpa: (x) => (x === '' ? 'CGPA is required.' : isNaN(+x) || +x < 0 || +x > 10 ? 'Enter a CGPA between 0 and 10.' : ''),
    });
    setErrors(errs);
    if (Object.keys(errs).length) { focusFirstError(formRef.current, errs, ORDER); return; }
    const regs = store.get('regs', []);
    regs.unshift({ driveId: id, name: v.r_name.trim(), email: v.r_email.trim(), ts: Date.now() });
    store.set('regs', regs);
    activity('Registered (demo) for ' + d.title + ' — ' + c.name);
    emit();
    setDone(true);
  };

  if (done) {
    return (
      <Modal title={'Register for ' + d.title} size="md" onClose={onClose} isTop={isTop}>
        <div className="success">
          <div className="tick"><Icon name="check" size={30} /></div>
          <h2>Demo registration confirmed</h2>
          <p>You are registered for <strong>{d.title}</strong> as a practice run. <strong>No real registration was made.</strong></p>
          <div className="form-actions center"><button className="btn btn-primary" onClick={onClose}>Done</button></div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title={'Register for ' + d.title} size="md" onClose={onClose} isTop={isTop}>
      <h2>Register (demo)</h2>
      <div className="apply-target"><LogoBadge c={c} /><div><strong>{d.title}</strong><br /><span className="muted sm">{c.name}</span></div></div>
      <p className="notice">Demo registration — nothing is sent to {c.name} or your college.</p>
      <form ref={formRef} onSubmit={submit} noValidate>
        <div className="form-grid">
          <Field id="r_name" label="Full name" req value={v.r_name} onChange={set('r_name')} error={errors.r_name} />
          <Field id="r_email" label="Email" req type="email" value={v.r_email} onChange={set('r_email')} error={errors.r_email} />
          <Field id="r_college" label="College / University" req value={v.r_college} onChange={set('r_college')} error={errors.r_college} />
          <Field id="r_cgpa" label="CGPA (out of 10)" req type="number" min={0} max={10} step={0.01} ph="e.g. 7.8" value={v.r_cgpa} onChange={set('r_cgpa')} error={errors.r_cgpa} />
        </div>
        <div className="form-actions"><button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button><button className="btn btn-primary" type="submit">Confirm demo registration</button></div>
      </form>
    </Modal>
  );
}
