import { Fragment, useRef, useState } from 'react';
import { Field, runRules } from './Field';
import { Stars } from './Cards';
import { useApp } from '../context/AppContext';
import { store } from '../lib/store';
import { COURSES, TESTIMONIALS } from '../data/data';
import { activity, getProfile, initials, req } from '../lib/helpers';

const CATS = COURSES.map((c) => c.title).concat(['Resume Builder', 'Coding Practice', 'AI Advisor', 'Overall experience']);

export default function FeedbackSection() {
  const { toast } = useApp();
  const p = getProfile();
  const formRef = useRef(null);
  const [mine, setMine] = useState(() => store.get('feedback', []));
  const [v, setV] = useState({ f_name: p.name === 'Guest' ? '' : p.name, f_cat: '', f_text: '' });
  const [rate, setRate] = useState(0);
  const [errors, setErrors] = useState({});
  const set = (k) => (val) => { setV((s) => ({ ...s, [k]: val })); setErrors((e) => ({ ...e, [k]: '' })); };

  const all = mine.map((f) => ({ ...f, mine: true })).concat(TESTIMONIALS);

  const submit = (e) => {
    e.preventDefault();
    const errs = runRules(v, {
      f_name: req('Name'), f_cat: req('Course or category'),
      f_text: (x) => (!x ? 'Feedback is required.' : x.length < 10 ? 'Please write at least 10 characters.' : ''),
    });
    if (!rate) errs.f_rate = 'Choose a star rating.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = ['f_name', 'f_cat', 'f_text'].find((k) => errs[k]);
      if (first && formRef.current) formRef.current.querySelector('#' + first).focus();
      return;
    }
    const n = v.f_name.trim();
    const list = [{ name: n, init: initials(n), cat: v.f_cat, rating: rate, text: v.f_text.trim(), ts: Date.now() }, ...store.get('feedback', [])];
    store.set('feedback', list);
    setMine(list);
    setV((s) => ({ ...s, f_cat: '', f_text: '' }));
    setRate(0);
    activity('Submitted demo feedback');
    toast('Thanks! Your feedback is saved in this browser.', 'ok');
  };

  return (
    <div className="feedback-layout">
      <div>
        <div className="fb-grid">
          {all.map((t, i) => (
            <figure className="card testi" key={(t.ts || 'sample') + '-' + i}>
              <div className="testi-top">
                <span className="avatar">{t.init || initials(t.name)}</span>
                <div><figcaption><strong>{t.name}</strong></figcaption><span className="muted sm">{t.mine ? 'Your demo feedback' : 'Sample profile'} · {t.cat}</span></div>
              </div>
              <Stars n={t.rating} />
              <blockquote>{t.text}</blockquote>
            </figure>
          ))}
        </div>
        <p className="muted sm" style={{ marginTop: 12 }}>Testimonials marked “Sample profile” are made-up demo content, not real student endorsements.</p>
      </div>
      <form className="card fb-form" ref={formRef} onSubmit={submit} noValidate>
        <h3>Share your feedback</h3>
        <Field id="f_name" label="Name" req value={v.f_name} onChange={set('f_name')} error={errors.f_name} />
        <Field id="f_cat" label="Course or category" req type="select" options={CATS} value={v.f_cat} onChange={set('f_cat')} error={errors.f_cat} />
        <div className="field">
          <span className="label" id="f_rate_l">Rating <span className="req">*</span></span>
          <div className="rate" role="radiogroup" aria-labelledby="f_rate_l">
            {[5, 4, 3, 2, 1].map((n) => (
              <Fragment key={n}>
                <input type="radio" name="f_rate" id={'r' + n} value={n} checked={rate === n} onChange={() => { setRate(n); setErrors((e) => ({ ...e, f_rate: '' })); }} />
                <label htmlFor={'r' + n} title={`${n} star${n > 1 ? 's' : ''}`}><span className="sr-only">{n} star{n > 1 ? 's' : ''}</span>★</label>
              </Fragment>
            ))}
          </div>
          <p className="err" id="f_rate-err" role="alert">{errors.f_rate || ''}</p>
        </div>
        <Field id="f_text" label="Your feedback" req type="textarea" ph="What worked well? What could be better?" value={v.f_text} onChange={set('f_text')} error={errors.f_text} />
        <button className="btn btn-primary" type="submit">Submit feedback</button>
      </form>
    </div>
  );
}
