import { Link } from 'react-router-dom';
import { Icon } from '../lib/icons';
import { useApp } from '../context/AppContext';
import { useAsync } from '../lib/hooks';
import { fetchCollection } from '../lib/api';
import { dAhead } from '../data/data';
import { store } from '../lib/store';
import { ago, company, courseProgress, driveStatus, fmtDate, getApps, getProfile, getSaved, isRegistered } from '../lib/helpers';
import { CourseCard, LogoBadge } from '../components/Cards';
import { ErrorBox, Loading } from '../components/Parts';

export default function Dashboard() {
  const { tick } = useApp(); // re-render whenever stored data changes
  const { data, loading, error } = useAsync(() => Promise.all([fetchCollection('courses'), fetchCollection('drives')]), []);
  if (loading) return <div className="container"><Loading what="Loading your dashboard…" /></div>;
  if (error) return <div className="container"><ErrorBox error={error} /></div>;

  const [courses, drives] = data;
  const p = getProfile(), h = new Date().getHours();
  const greet = h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening';
  const a = getApps(), s = getSaved();
  const avg = Math.round(courses.reduce((t, c) => t + courseProgress(c), 0) / courses.length);
  const dl = drives.filter((d) => d.regIn >= 0).sort((x, y) => x.regIn - y.regIn);
  const rec = courses.filter((c) => courseProgress(c) < 100).sort((x, y) => courseProgress(y) - courseProgress(x)).slice(0, 3);
  const act = store.get('activity', []);

  return (
    <div className="container" data-tick={tick}>
      <div className="page-head"><h1>{greet}, {(p.name || 'Student').split(' ')[0]}! 👋</h1><p className="muted">Keep going — steady practice builds your career. Everything below is demo data stored in this browser.</p></div>
      <div className="stat-row">
        <Link className="card stat-card" to="/applications"><span className="stat-ic"><Icon name="file" size={22} /></span><div><p className="muted sm">Total applications</p><strong className="big">{a.length}</strong><span className="sm muted">demo</span></div></Link>
        <Link className="card stat-card" to="/saved"><span className="stat-ic"><Icon name="bookmark" size={22} /></span><div><p className="muted sm">Saved opportunities</p><strong className="big">{s.length}</strong><span className="sm muted">jobs &amp; internships</span></div></Link>
        <Link className="card stat-card" to="/courses?app=1"><span className="stat-ic"><Icon name="book" size={22} /></span><div><p className="muted sm">Learning progress</p><strong className="big">{avg}%</strong><span className="sm muted">across {courses.length} courses</span></div></Link>
        <Link className="card stat-card" to="/drives?app=1"><span className="stat-ic"><Icon name="calendar" size={22} /></span><div><p className="muted sm">Upcoming deadlines</p><strong className="big">{dl.length}</strong><span className="sm muted">sample drives</span></div></Link>
      </div>
      <div className="dash-grid">
        <section className="card pad">
          <div className="sec-head"><h2>Upcoming deadlines</h2><Link to="/drives?app=1">View all</Link></div>
          <p className="muted sm">Sample dates, generated relative to today.</p>
          <ul className="list">
            {dl.slice(0, 4).map((d) => {
              const c = company(d.co), [st, cls] = driveStatus(d);
              return (
                <li className="row-item" key={d.id}>
                  <LogoBadge c={c} />
                  <div className="grow"><strong>{c.name} · {d.title}</strong><br /><span className="muted sm">Register by {fmtDate(dAhead(d.regIn))}</span></div>
                  <span className={`status ${cls}`}>{isRegistered(d.id) ? 'Registered' : st}</span>
                </li>
              );
            })}
            {!dl.length && <li className="muted">No upcoming sample deadlines.</li>}
          </ul>
        </section>
        <section className="card pad">
          <div className="sec-head"><h2>Recent activity</h2></div>
          <ul className="list">
            {act.slice(0, 5).map((x, i) => <li className="row-item" key={i}><span className="dot-s" /><div className="grow">{x.t}<br /><span className="muted sm">{ago(x.ts)}</span></div></li>)}
            {!act.length && <li className="muted">Nothing yet. Save a job, apply (demo) or complete a lesson and it appears here.</li>}
          </ul>
        </section>
      </div>
      <section className="section-tight">
        <div className="sec-head"><h2>Recommended courses</h2><Link to="/courses?app=1">View all</Link></div>
        <div className="grid-3">{rec.map((c) => <CourseCard key={c.id} c={c} />)}</div>
      </section>
    </div>
  );
}
