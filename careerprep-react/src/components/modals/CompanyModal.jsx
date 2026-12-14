import Modal from '../Modal';
import { LogoBadge } from '../Cards';
import { useApp } from '../../context/AppContext';
import { JOBS, INTERNSHIPS } from '../../data/data';
import { company } from '../../lib/helpers';

export default function CompanyModal({ id, isTop, onClose }) {
  const { openModal } = useApp();
  const c = company(id);
  const js = JOBS.filter((j) => j.co === id), is = INTERNSHIPS.filter((i) => i.co === id);
  const row = (k, x) => (
    <li className="row-item" key={x.id}>
      <div className="grow"><strong>{x.title}</strong><br /><span className="muted sm">{x.loc} · {x.mode}{k === 'internship' ? ' · ' + x.dur + ' months' : ''}</span></div>
      <button className="btn btn-primary btn-sm" onClick={() => openModal('apply', { kind: k, id: x.id })}>Apply Now</button>
    </li>
  );
  return (
    <Modal title={c.name + ' sample opportunities'} size="md" onClose={onClose} isTop={isTop}>
      <div className="apply-target"><LogoBadge c={c} /><div><h2 style={{ margin: 0 }}>{c.name}</h2><span className="muted sm">{c.industry}</span></div></div>
      <p className="notice">Sample opportunities for practice. CareerPrep has no partnership with {c.name}, and these are not verified openings. Check the company’s official careers page for real roles.</p>
      <h3>Sample jobs ({js.length})</h3>
      <ul className="list">{js.length ? js.map((j) => row('job', j)) : <li className="muted">No sample jobs for this company.</li>}</ul>
      <h3>Sample internships ({is.length})</h3>
      <ul className="list">{is.length ? is.map((i) => row('internship', i)) : <li className="muted">No sample internships for this company.</li>}</ul>
    </Modal>
  );
}
