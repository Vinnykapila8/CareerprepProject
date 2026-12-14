import Modal from '../Modal';
import { LogoBadge, SampleBadge, Tag } from '../Cards';
import { useApp } from '../../context/AppContext';
import { DRIVES, dAhead } from '../../data/data';
import { canRegister, company, driveStatus, fmtDate, isRegistered } from '../../lib/helpers';

export default function DriveModal({ id, isTop, onClose }) {
  const { openModal } = useApp();
  const d = DRIVES.find((x) => x.id === id);
  const c = company(d.co), [st, cls] = driveStatus(d), reg = isRegistered(id), can = canRegister(d);
  return (
    <Modal title={d.title} size="md" onClose={onClose} isTop={isTop}>
      <div className="apply-target"><LogoBadge c={c} /><div><h2 style={{ margin: 0 }}>{d.title}</h2><span className="muted sm">{c.name}</span></div></div>
      <p><span className={`status ${cls}`}>{st}</span> <SampleBadge /></p>
      <p className="notice">Sample drive with illustrative dates generated relative to today. It is not a verified upcoming event — confirm real drives with your college placement cell.</p>
      <dl className="details">
        <dt>Eligibility</dt><dd>{d.elig}</dd>
        <dt>Skills</dt><dd className="tags">{d.skills.map((s) => <Tag key={s}>{s}</Tag>)}</dd>
        <dt>Registration deadline</dt><dd>{fmtDate(dAhead(d.regIn))} (sample)</dd>
        <dt>Event date</dt><dd>{fmtDate(dAhead(d.eventIn))} (sample)</dd>
        <dt>Venue / mode</dt><dd>{d.venue}</dd>
        <dt>Selection rounds</dt><dd><ol>{d.rounds.map((r) => <li key={r}>{r}</li>)}</ol></dd>
      </dl>
      <div className="form-actions">
        <button className="btn btn-ghost" onClick={onClose}>Close</button>
        <button className="btn btn-primary" disabled={!can && !reg} onClick={() => openModal('register', { id })}>
          {reg ? 'Registered (demo) ✓' : can ? 'Register (demo)' : 'Registration not open'}
        </button>
      </div>
    </Modal>
  );
}
