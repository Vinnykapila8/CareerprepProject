import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { store } from '../lib/store';
import { activity, getProfile } from '../lib/helpers';
import { PageHead } from '../components/Parts';
import { ProgressBar } from '../components/Cards';

/* ---------- design options (arrays rendered with .map) ---------- */
const TEMPLATES = [
  { id: 'classic', label: 'Classic', hint: 'Traditional, ATS-friendly' },
  { id: 'modern', label: 'Modern', hint: 'Coloured header band' },
  { id: 'compact', label: 'Compact', hint: 'Fits more on one page' },
];
const ACCENTS = [
  { name: 'Teal', color: '#0f9d8c' }, { name: 'Navy', color: '#1d4ed8' }, { name: 'Purple', color: '#7c3aed' },
  { name: 'Crimson', color: '#be123c' }, { name: 'Amber', color: '#b45309' }, { name: 'Charcoal', color: '#374151' },
];
const FONTS = [{ id: 'serif', label: 'Serif' }, { id: 'sans', label: 'Sans-serif' }];

const GROUPS = {
  edu: { t: 'Education', f: [['degree', 'Degree / Course', 'B.Tech in Computer Science'], ['school', 'College / University', 'Your college'], ['year', 'Year', '2022 – 2026'], ['score', 'CGPA / Percentage', '8.1 CGPA']], blank: { degree: '', school: '', year: '', score: '' } },
  proj: { t: 'Projects', f: [['title', 'Project title', 'Placement Tracker'], ['tech', 'Technologies', 'React, JavaScript'], ['desc', 'What you built and the result', 'Built a tracker that…', true]], blank: { title: '', tech: '', desc: '' } },
  exp: { t: 'Experience / Internships', f: [['role', 'Role', 'Web Intern'], ['org', 'Organisation', 'Company name'], ['period', 'Period', 'Jun – Aug 2025'], ['desc', 'Responsibilities and outcomes', 'Developed…', true]], blank: { role: '', org: '', period: '', desc: '' } },
};

const DEFAULT_DESIGN = { template: 'classic', accent: ACCENTS[0].color, font: 'serif' };

const makeDefaults = () => {
  const p = getProfile();
  return {
    name: p.name === 'Guest' ? '' : p.name, headline: '', email: p.email, phone: p.phone, location: '',
    linkedin: '', github: '', website: '', objective: '', skills: '', languages: '', certs: '', achievements: '',
    edu: [{ degree: '', school: '', year: '', score: '' }], proj: [{ title: '', tech: '', desc: '' }], exp: [],
    design: { ...DEFAULT_DESIGN },
  };
};

const SAMPLE = () => ({
  ...makeDefaults(),
  name: 'Aarav Sharma', headline: 'Final-year B.Tech CSE student · Aspiring Full-Stack Developer',
  email: 'aarav.sharma@example.com', phone: '+91 98765 43210', location: 'Ludhiana, Punjab',
  linkedin: 'linkedin.com/in/aarav-sample', github: 'github.com/aarav-sample', website: '',
  objective: 'Motivated final-year computer science student with hands-on experience building React applications. Looking for a software developer role where I can apply my problem-solving skills and keep learning.',
  skills: 'JavaScript, React, HTML, CSS, Java, SQL, Git, REST APIs',
  languages: 'English, Hindi, Punjabi',
  certs: 'JavaScript Algorithms – freeCodeCamp (2025)\nSQL Fundamentals – Sample Academy (2024)',
  achievements: 'Solved 150+ practice problems on coding platforms\nFinalist, college hackathon 2025',
  edu: [{ degree: 'B.Tech in Computer Science', school: 'Sample Institute of Technology', year: '2022 – 2026', score: '8.1 CGPA' }],
  proj: [
    { title: 'CareerPrep', tech: 'React, Vite, React Router', desc: 'Built a 17-page career-prep web app with filters, demo applications, a resume builder and a coding practice runner.' },
    { title: 'Expense Manager', tech: 'JavaScript, Chart.js', desc: 'Tracked monthly spending with category charts; data stored locally in the browser.' },
  ],
  exp: [{ role: 'Web Development Intern', org: 'Sample Startup', period: 'Jun – Aug 2025', desc: 'Built responsive pages and fixed 20+ UI bugs; improved page load time by lazy-loading images.' }],
});

/* ---------- small pieces ---------- */
function Group({ k, items, onChange, onAdd, onRemove }) {
  const g = GROUPS[k];
  return (
    <fieldset className="card pad rgroup">
      <legend>{g.t}</legend>
      {items.map((it, i) => (
        <div className="rentry" key={i}>
          <div className="form-grid">
            {g.f.map(([f, label, ph, ta]) => (
              <div className={`field ${ta ? 'full' : ''}`} key={f}>
                <label htmlFor={`${k}-${i}-${f}`}>{label}</label>
                {ta
                  ? <textarea id={`${k}-${i}-${f}`} rows={3} placeholder={ph} value={it[f]} onChange={(e) => onChange(k, i, f, e.target.value)} />
                  : <input id={`${k}-${i}-${f}`} placeholder={ph} value={it[f]} onChange={(e) => onChange(k, i, f, e.target.value)} />}
              </div>
            ))}
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onRemove(k, i)}>Remove</button>
        </div>
      ))}
      {!items.length && <p className="muted sm">None added.</p>}
      <button type="button" className="btn btn-outline btn-sm" onClick={() => onAdd(k)}>+ Add {g.t.split(' ')[0].toLowerCase()}</button>
    </fieldset>
  );
}

const Sec = ({ t, children }) => (children ? <section><h2>{t}</h2>{children}</section> : null);
const lines = (txt) => txt.split('\n').map((s) => s.trim()).filter(Boolean);
const commas = (txt) => txt.split(',').map((s) => s.trim()).filter(Boolean);

/* Promise wrapper around FileReader (used when importing a saved resume) */
const readFile = (file) => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(String(r.result));
  r.onerror = () => reject(new Error('Could not read the file.'));
  r.readAsText(file);
});

export default function Resume() {
  const { toast } = useApp();
  const [st, setSt] = useState(() => {
    const d = makeDefaults();
    const saved = store.get('resume', {});
    return { ...d, ...saved, design: { ...d.design, ...(saved.design || {}) } };
  });
  const firstRun = useRef(true);
  const fileRef = useRef(null);
  const paperRef = useRef(null);

  // autosave the draft (skip the very first render so we don't overwrite with defaults)
  useEffect(() => {
    if (firstRun.current) { firstRun.current = false; return; }
    store.set('resume', st);
  }, [st]);

  // the accent colour is applied to the paper through a CSS variable
  useEffect(() => {
    if (paperRef.current) paperRef.current.style.setProperty('--acc', st.design.accent);
  }, [st.design.accent]);

  const setField = (k) => (e) => setSt((s) => ({ ...s, [k]: e.target.value }));
  const setDesign = (k, v) => setSt((s) => ({ ...s, design: { ...s.design, [k]: v } }));
  const changeItem = (k, i, f, val) => setSt((s) => ({ ...s, [k]: s[k].map((it, idx) => (idx === i ? { ...it, [f]: val } : it)) }));
  const addItem = (k) => setSt((s) => ({ ...s, [k]: [...s[k], { ...GROUPS[k].blank }] }));
  const removeItem = (k, i) => setSt((s) => ({ ...s, [k]: s[k].filter((_, idx) => idx !== i) }));

  const print = () => { activity('Printed / saved resume as PDF'); window.print(); };
  const clear = () => {
    if (!window.confirm('Clear all resume fields?')) return;
    store.del('resume');
    firstRun.current = true;
    setSt(makeDefaults());
  };
  const loadSample = () => {
    if (!window.confirm('Replace the current form with a sample resume?')) return;
    setSt(SAMPLE());
    toast('Sample resume loaded — edit it with your own details', 'ok');
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(st, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'careerprep-resume.json';
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    activity('Exported resume data');
    toast('Resume data downloaded', 'ok');
  };
  const importJson = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    readFile(file)
      .then((text) => {
        const data = JSON.parse(text);
        if (typeof data !== 'object' || !data || !('edu' in data)) throw new Error('This file is not a CareerPrep resume.');
        const d = makeDefaults();
        setSt({ ...d, ...data, design: { ...d.design, ...(data.design || {}) } });
        toast('Resume imported', 'ok');
      })
      .catch((err) => toast(err.message || 'Could not import that file.', 'bad'))
      .finally(() => { if (fileRef.current) fileRef.current.value = ''; });
  };

  /* ---- preview data ---- */
  const contact = [st.email, st.phone, st.location].filter(Boolean).join(' · ');
  const links = [st.linkedin, st.github, st.website].filter(Boolean).join(' · ');
  const edu = st.edu.filter((e) => e.degree || e.school);
  const proj = st.proj.filter((e) => e.title || e.desc);
  const exp = st.exp.filter((e) => e.role || e.org);
  const skills = commas(st.skills).join(' · ');
  const languages = commas(st.languages).join(' · ');
  const certs = lines(st.certs);
  const wins = lines(st.achievements);
  const any = st.name || st.objective || edu.length || proj.length || exp.length || skills || certs.length || wins.length;

  /* ---- completeness checklist ---- */
  const checks = [
    ['Name, email and phone', !!(st.name && st.email && st.phone)],
    ['Career objective (40+ characters)', st.objective.trim().length >= 40],
    ['At least one education entry', edu.length > 0],
    ['5 or more skills', commas(st.skills).length >= 5],
    ['A project with a description', proj.some((p) => p.desc.trim())],
    ['Experience, certifications or achievements', exp.length > 0 || certs.length > 0 || wins.length > 0],
    ['LinkedIn or GitHub link', !!(st.linkedin || st.github)],
  ];
  const score = Math.round((checks.filter(([, ok]) => ok).length / checks.length) * 100);

  const paperClass = `tpl-${st.design.template} ${st.design.font === 'sans' ? 'font-sans' : ''}`;

  return (
    <div className="container">
      <PageHead title="Resume Builder"><p>Fill in the form, pick a template and colour, and watch your resume update live. Your draft is saved in this browser only — nothing is uploaded or sent to employers.</p></PageHead>
      <div className="resume-actions form-actions" style={{ justifyContent: 'flex-start', margin: '0 0 16px', flexWrap: 'wrap' }}>
        <button className="btn btn-primary" type="button" onClick={print}>Print / Save as PDF</button>
        <button className="btn btn-outline" type="button" onClick={loadSample}>Load sample</button>
        <button className="btn btn-outline" type="button" onClick={exportJson}>Export data</button>
        <button className="btn btn-outline" type="button" onClick={() => fileRef.current && fileRef.current.click()}>Import data</button>
        <input ref={fileRef} type="file" accept="application/json,.json" onChange={importJson} hidden aria-label="Import resume data file" />
        <button className="btn btn-ghost" type="button" onClick={clear}>Clear form</button>
      </div>
      <div className="resume-layout">
        <form id="rform" onSubmit={(e) => e.preventDefault()}>
          <fieldset className="card pad">
            <legend>Resume strength</legend>
            <ProgressBar p={score} label="Resume completeness" />
            <ul className="rcheck">
              {checks.map(([label, ok]) => <li key={label} className={ok ? 'ok' : ''}><span aria-hidden="true">{ok ? '✓' : '○'}</span> {label}</li>)}
            </ul>
          </fieldset>

          <fieldset className="card pad">
            <legend>Design</legend>
            <p className="rlabel">Template</p>
            <div className="chips" role="radiogroup" aria-label="Template">
              {TEMPLATES.map((t) => (
                <button type="button" key={t.id} role="radio" aria-checked={st.design.template === t.id} className={`chip ${st.design.template === t.id ? 'on' : ''}`} title={t.hint} onClick={() => setDesign('template', t.id)}>{t.label}</button>
              ))}
            </div>
            <p className="rlabel">Accent colour</p>
            <div className="swatches" role="radiogroup" aria-label="Accent colour">
              {ACCENTS.map((a) => (
                <button type="button" key={a.color} role="radio" aria-checked={st.design.accent === a.color} aria-label={a.name}
                  className={`swatch ${st.design.accent === a.color ? 'on' : ''}`} style={{ background: a.color }} title={a.name} onClick={() => setDesign('accent', a.color)} />
              ))}
            </div>
            <p className="rlabel">Font style</p>
            <div className="chips" role="radiogroup" aria-label="Font style">
              {FONTS.map((f) => (
                <button type="button" key={f.id} role="radio" aria-checked={st.design.font === f.id} className={`chip ${st.design.font === f.id ? 'on' : ''}`} onClick={() => setDesign('font', f.id)}>{f.label}</button>
              ))}
            </div>
          </fieldset>

          <fieldset className="card pad">
            <legend>Personal details</legend>
            <div className="form-grid">
              <div className="field"><label htmlFor="r-name">Full name</label><input id="r-name" value={st.name} onChange={setField('name')} autoComplete="name" /></div>
              <div className="field"><label htmlFor="r-headline">Headline</label><input id="r-headline" value={st.headline} onChange={setField('headline')} placeholder="Final-year CSE student · Web developer" /></div>
              <div className="field"><label htmlFor="r-email">Email</label><input id="r-email" type="email" value={st.email} onChange={setField('email')} autoComplete="email" /></div>
              <div className="field"><label htmlFor="r-phone">Phone</label><input id="r-phone" type="tel" value={st.phone} onChange={setField('phone')} autoComplete="tel" /></div>
              <div className="field"><label htmlFor="r-location">Location</label><input id="r-location" value={st.location} onChange={setField('location')} placeholder="City, State" /></div>
              <div className="field"><label htmlFor="r-linkedin">LinkedIn</label><input id="r-linkedin" value={st.linkedin} onChange={setField('linkedin')} placeholder="linkedin.com/in/your-name" /></div>
              <div className="field"><label htmlFor="r-github">GitHub</label><input id="r-github" value={st.github} onChange={setField('github')} placeholder="github.com/your-name" /></div>
              <div className="field"><label htmlFor="r-website">Portfolio / website</label><input id="r-website" value={st.website} onChange={setField('website')} placeholder="yourname.dev" /></div>
            </div>
          </fieldset>
          <fieldset className="card pad">
            <legend>Career objective</legend>
            <div className="field"><label htmlFor="r-obj">Two sentences on your goal and strengths</label><textarea id="r-obj" rows={3} value={st.objective} onChange={setField('objective')} placeholder="Final-year CS student seeking a software role where I can apply…" /></div>
          </fieldset>
          <Group k="edu" items={st.edu} onChange={changeItem} onAdd={addItem} onRemove={removeItem} />
          <fieldset className="card pad">
            <legend>Technical skills &amp; languages</legend>
            <div className="field"><label htmlFor="r-skills">Skills (separate with commas)</label><input id="r-skills" value={st.skills} onChange={setField('skills')} placeholder="Java, Python, SQL, HTML, CSS, Git" /></div>
            <div className="field"><label htmlFor="r-lang">Languages you speak (separate with commas)</label><input id="r-lang" value={st.languages} onChange={setField('languages')} placeholder="English, Hindi" /></div>
          </fieldset>
          <Group k="proj" items={st.proj} onChange={changeItem} onAdd={addItem} onRemove={removeItem} />
          <Group k="exp" items={st.exp} onChange={changeItem} onAdd={addItem} onRemove={removeItem} />
          <fieldset className="card pad">
            <legend>Certifications &amp; achievements</legend>
            <div className="field"><label htmlFor="r-certs">Certifications (one per line)</label><textarea id="r-certs" rows={3} value={st.certs} onChange={setField('certs')} placeholder="Course name – Provider (year)" /></div>
            <div className="field"><label htmlFor="r-wins">Achievements (one per line)</label><textarea id="r-wins" rows={3} value={st.achievements} onChange={setField('achievements')} placeholder="Hackathon finalist, 2025" /></div>
          </fieldset>
        </form>
        <div className="paper-wrap">
          <p className="muted sm resume-actions">Live preview</p>
          <div id="paper" ref={paperRef} className={paperClass} aria-live="polite">
            {any ? (
              <>
                <header>
                  <h1>{st.name || 'Your Name'}</h1>
                  {st.headline && <p className="headline">{st.headline}</p>}
                  <p>{contact}</p>
                  {links && <p>{links}</p>}
                </header>
                <Sec t="Career Objective">{st.objective && <p>{st.objective}</p>}</Sec>
                <Sec t="Education">{edu.length > 0 && edu.map((e, i) => <div className="ri" key={i}><div className="rr"><strong>{e.degree}</strong><span>{e.year}</span></div><div className="rr"><span>{e.school}</span><span>{e.score}</span></div></div>)}</Sec>
                <Sec t="Technical Skills">{skills && <p>{skills}</p>}</Sec>
                <Sec t="Projects">{proj.length > 0 && proj.map((e, i) => <div className="ri" key={i}><div className="rr"><strong>{e.title}</strong><span>{e.tech}</span></div><p>{e.desc}</p></div>)}</Sec>
                <Sec t="Experience">{exp.length > 0 && exp.map((e, i) => <div className="ri" key={i}><div className="rr"><strong>{e.role}{e.org ? ', ' + e.org : ''}</strong><span>{e.period}</span></div><p>{e.desc}</p></div>)}</Sec>
                <Sec t="Certifications">{certs.length > 0 && <ul>{certs.map((c, i) => <li key={i}>{c}</li>)}</ul>}</Sec>
                <Sec t="Achievements">{wins.length > 0 && <ul>{wins.map((c, i) => <li key={i}>{c}</li>)}</ul>}</Sec>
                <Sec t="Languages">{languages && <p>{languages}</p>}</Sec>
              </>
            ) : <p className="muted" style={{ textAlign: 'center', padding: '60px 0' }}>Start typing on the left — your resume appears here.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
