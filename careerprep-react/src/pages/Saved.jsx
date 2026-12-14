import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAsync } from '../lib/hooks';
import { fetchCollection } from '../lib/api';
import { getSaved } from '../lib/helpers';
import { InternCard, JobCard } from '../components/Cards';
import { ErrorBox, Loading, PageHead } from '../components/Parts';

export default function Saved() {
  const { tick } = useApp();
  const { data, loading, error } = useAsync(() => Promise.all([fetchCollection('jobs'), fetchCollection('internships')]), []);
  const [tab, setTab] = useState('job');

  if (loading) return <div className="container"><Loading /></div>;
  if (error) return <div className="container"><ErrorBox error={error} /></div>;

  const [allJobs, allInterns] = data;
  const s = getSaved();
  const jobs = s.filter((x) => x.k === 'job').map((x) => allJobs.find((j) => j.id === x.id)).filter(Boolean);
  const ints = s.filter((x) => x.k === 'internship').map((x) => allInterns.find((j) => j.id === x.id)).filter(Boolean);
  const isJob = tab === 'job';

  return (
    <div className="container" data-tick={tick}>
      <PageHead title="Saved Jobs"><p>Jobs and internships you saved for later (sample listings).</p></PageHead>
      <div className="chips" role="tablist">
        <button className={`chip ${isJob ? 'on' : ''}`} role="tab" aria-selected={isJob} onClick={() => setTab('job')}>Saved Jobs ({jobs.length})</button>
        <button className={`chip ${!isJob ? 'on' : ''}`} role="tab" aria-selected={!isJob} onClick={() => setTab('internship')}>Saved Internships ({ints.length})</button>
      </div>
      {(isJob ? jobs : ints).length ? (
        <div className="grid-3">{isJob ? jobs.map((j) => <JobCard key={j.id} j={j} />) : ints.map((i) => <InternCard key={i.id} i={i} />)}</div>
      ) : (
        <div className="empty card">
          <p>{isJob ? 'No saved jobs yet. Use “Save Job” on any sample listing.' : 'No saved internships yet.'}</p>
          <Link className="btn btn-primary btn-sm" to={isJob ? '/jobs?app=1' : '/internships?app=1'}>Browse {isJob ? 'jobs' : 'internships'}</Link>
        </div>
      )}
    </div>
  );
}
