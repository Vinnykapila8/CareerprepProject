import { Icon } from '../lib/icons';
import { useApp } from '../context/AppContext';
import { JOBS, INTERNSHIPS, dAhead } from '../data/data';
import { courseImage } from '../data/images';
import {
  company, fmtDate, money, isSaved, hasApplied, courseProgress, hasRealProgress,
  driveStatus, canRegister, isRegistered,
} from '../lib/helpers';
import { COMPANIES } from '../data/data';

export const Tag = ({ children }) => <span className="tag">{children}</span>;
export const SampleBadge = () => <span className="badge sample" title="Illustrative sample data, not a real listing">Sample</span>;
export const LogoBadge = ({ c }) => <span className="logo-badge" style={{ '--c': c.color }} aria-hidden="true">{c.initials}</span>;

export function Stars({ n }) {
  return (
    <span className="stars" role="img" aria-label={`${n} out of 5 stars`}>
      {'★'.repeat(n)}<span className="off">{'★'.repeat(5 - n)}</span>
    </span>
  );
}

export function ProgressBar({ p, label = 'Progress', suffix = '' }) {
  return (
    <div className="progress-row">
      <div className="progress" role="progressbar" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <span style={{ width: p + '%' }} />
      </div>
      <span className="sm">{p}%{suffix}</span>
    </div>
  );
}

export function JobCard({ j }) {
  const { openModal, toggleSave } = useApp();
  const c = company(j.co), s = isSaved('job', j.id), a = hasApplied('job', j.id);
  return (
    <article className="card item-card">
      <div className="item-head"><LogoBadge c={c} /><div className="grow"><p className="muted sm">{c.name}</p><h3>{j.title}</h3></div><SampleBadge /></div>
      <p className="desc">{j.desc}</p>
      <ul className="meta"><li><Icon name="pin" size={15} /> {j.loc} · {j.mode}</li><li><Icon name="user" size={15} /> {j.exp}</li></ul>
      <div className="tags">{j.skills.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      <div className="item-foot">
        <button className="btn btn-primary btn-sm" onClick={() => openModal('apply', { kind: 'job', id: j.id })}>{a ? 'Applied (demo) ✓' : 'Apply Now'}</button>
        <button className="btn btn-ghost btn-sm" aria-pressed={s} onClick={() => toggleSave('job', j.id)}><Icon name="bookmark" size={15} /> {s ? 'Saved' : 'Save Job'}</button>
      </div>
    </article>
  );
}

export function InternCard({ i }) {
  const { openModal, toggleSave } = useApp();
  const c = company(i.co), s = isSaved('internship', i.id), a = hasApplied('internship', i.id);
  return (
    <article className="card item-card">
      <div className="item-head"><LogoBadge c={c} /><div className="grow"><p className="muted sm">{c.name}</p><h3>{i.title}</h3></div><SampleBadge /></div>
      <ul className="meta">
        <li><Icon name="pin" size={15} /> {i.loc} · {i.mode}</li>
        <li><Icon name="clock" size={15} /> {i.dur} months · {money(i.stipend)}</li>
        <li><Icon name="user" size={15} /> {i.elig}</li>
      </ul>
      <div className="tags">{i.skills.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      <div className="item-foot">
        <button className="btn btn-primary btn-sm" onClick={() => openModal('apply', { kind: 'internship', id: i.id })}>{a ? 'Applied (demo) ✓' : 'Apply Now'}</button>
        <button className="btn btn-ghost btn-sm" aria-pressed={s} onClick={() => toggleSave('internship', i.id)}><Icon name="bookmark" size={15} /> {s ? 'Saved' : 'Save Internship'}</button>
      </div>
    </article>
  );
}

export function CourseCard({ c }) {
  const { openModal } = useApp();
  const p = courseProgress(c), real = hasRealProgress(c), img = courseImage(c.id);
  return (
    <article className="card item-card">
      {img && <img className="course-thumb" src={img.src} alt={img.alt} loading="lazy" />}
      <div className="item-head"><span className="logo-badge ic-badge"><Icon name="book" size={20} /></span><div className="grow"><p className="muted sm">{c.cat}</p><h3>{c.title}</h3></div></div>
      <p className="desc">{c.desc}</p>
      <ul className="meta"><li><Icon name="chart" size={15} /> {c.level}</li><li><Icon name="clock" size={15} /> {c.dur}</li></ul>
      <div className="tags">{c.skills.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      {p > 0 && <ProgressBar p={p} label={`${c.title} progress`} suffix={real ? '' : ' · sample'} />}
      <div className="item-foot"><button className="btn btn-primary btn-sm" onClick={() => openModal('course', { id: c.id })}>{p > 0 ? 'Continue Learning' : 'Start Learning'}</button></div>
    </article>
  );
}

export function CompanyCard({ c }) {
  const { openModal } = useApp();
  const n = JOBS.filter((j) => j.co === c.id).length + INTERNSHIPS.filter((i) => i.co === c.id).length;
  return (
    <article className="card item-card">
      <div className="item-head"><LogoBadge c={c} /><div className="grow"><h3>{c.name}</h3><p className="muted sm">{c.industry}</p></div><SampleBadge /></div>
      <p className="desc">{c.desc}</p>
      <div className="tags">{c.cats.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      <div className="item-foot"><button className="btn btn-outline btn-sm" onClick={() => openModal('company', { id: c.id })}>Explore Jobs <span className="sm">({n} sample)</span></button></div>
    </article>
  );
}

export function CompanyTile({ c }) {
  const { openModal } = useApp();
  return (
    <button className="card co-tile" onClick={() => openModal('company', { id: c.id })}>
      <LogoBadge c={c} /><span><strong>{c.name}</strong><br /><span className="muted sm">{c.industry}</span></span>
    </button>
  );
}

export function DriveCard({ d }) {
  const { openModal } = useApp();
  const c = company(d.co), [st, cls] = driveStatus(d), reg = isRegistered(d.id), can = canRegister(d);
  return (
    <article className="card item-card">
      <div className="item-head"><LogoBadge c={c} /><div className="grow"><p className="muted sm">{c.name}</p><h3>{d.title}</h3></div><SampleBadge /></div>
      <p><span className={`status ${cls}`}>{st}</span></p>
      <ul className="meta">
        <li><Icon name="user" size={15} /> {d.elig}</li>
        <li><Icon name="clock" size={15} /> Register by {fmtDate(dAhead(d.regIn))} (sample)</li>
        <li><Icon name="calendar" size={15} /> Event {fmtDate(dAhead(d.eventIn))} (sample)</li>
      </ul>
      <div className="tags">{d.skills.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      <div className="item-foot">
        <button className="btn btn-outline btn-sm" onClick={() => openModal('drive', { id: d.id })}>View Details</button>
        <button className="btn btn-primary btn-sm" disabled={!can && !reg} onClick={() => openModal('register', { id: d.id })}>
          {reg ? 'Registered (demo) ✓' : can ? 'Register' : 'Not open'}
        </button>
      </div>
    </article>
  );
}

export const companyList = COMPANIES;
