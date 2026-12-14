import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../lib/icons';
import { useAsync } from '../lib/hooks';
import { fetchHomeData } from '../lib/api';
import { HERO_SLIDES } from '../data/images';
import { FAQS } from '../data/data';
import { CompanyTile, CourseCard, DriveCard, InternCard, JobCard } from '../components/Cards';
import FeedbackSection from '../components/FeedbackSection';
import Accordion from '../components/Accordion';
import { ErrorBox, Loading } from '../components/Parts';

/* Hero slideshow — images come from the HERO_SLIDES array. useRef keeps the interval id. */
function HeroSlides() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduce) return undefined;
    timerRef.current = setInterval(() => setIdx((i) => (i + 1) % HERO_SLIDES.length), 4000);
    return () => clearInterval(timerRef.current);
  }, [paused]);

  const cur = HERO_SLIDES[idx];
  return (
    <div className="illus" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {HERO_SLIDES.map((s, i) => (
        <img key={s.id} className="hero-img" src={s.src} alt={s.alt} hidden={i !== idx} />
      ))}
      <div className="handnote" aria-hidden="true">{cur.note.map((w, i) => <span key={w}>{w}{i < cur.note.length - 1 && <br />}</span>)}</div>
      <div className="slide-dots" role="group" aria-label="Hero illustrations">
        {HERO_SLIDES.map((s, i) => (
          <button key={s.id} className={i === idx ? 'on' : ''} aria-label={`Show illustration ${i + 1}`} aria-pressed={i === idx} onClick={() => setIdx(i)} />
        ))}
      </div>
    </div>
  );
}

const HERO_CARDS = [
  ['/companies', 'building', 'Top Companies', 'Sample company profiles'],
  ['/jobs', 'briefcase', 'Job Opportunities', 'Sample roles for freshers'],
  ['/internships', 'book', 'Internships', 'Learn · Gain · Grow'],
  ['/advisor', 'bot', 'AI Interview Prep', 'Practise with the AI Advisor'],
];
const STATS = [
  ['user', '10K+', 'Students Placed'], ['briefcase', '500+', 'Jobs & Internships'],
  ['book', '200+', 'Learning Resources'], ['star', '4.8/5', 'Student Rating'],
];

const Section = ({ title, to, intro, children }) => (
  <section className="section-tight">
    <div className="container">
      <div className="sec-head"><h2>{title}</h2>{to && <Link to={to}>View all</Link>}</div>
      {intro && <p className="sec-intro">{intro}</p>}
      {children}
    </div>
  </section>
);

export default function Home() {
  const { data, loading, error } = useAsync(fetchHomeData, []);

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-panel">
            <div className="hero-inner">
              <div>
                <h1>Your Career <span className="accent">Starts Here</span></h1>
                <p className="lead">Get job-ready with expert resources, real opportunities, and AI-powered guidance to build your dream career.</p>
                <div className="hero-cta">
                  <Link className="btn btn-primary btn-lg" to="/jobs">Explore Jobs</Link>
                  <Link className="btn btn-outline btn-lg" to="/courses">Browse Courses</Link>
                  <Link className="btn btn-outline btn-lg" to="/advisor">Try AI Advisor</Link>
                </div>
              </div>
              <div className="hero-visual">
                <HeroSlides />
                <div className="hero-cards">
                  {HERO_CARDS.map(([to, ic, t, s]) => (
                    <Link key={to} className="hc" to={to} style={{ textDecoration: 'none', color: 'inherit' }}>
                      <span className="hi"><Icon name={ic} size={22} /></span>
                      <span><strong>{t}</strong><span className="sm">{s}</span></span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="hero-stats">
              {STATS.map(([ic, n, l]) => (
                <div className="hs" key={l}>
                  <span className="hi"><Icon name={ic} size={24} /></span>
                  <div><strong>{n}</strong><span>{l}</span><span style={{ fontSize: '.74rem' }}>(Illustrative demo data)</span></div>
                </div>
              ))}
            </div>
          </div>
          <p className="demo-note">All numbers above are illustrative demo statistics, not verified results. Listings throughout this site are sample data.</p>
        </div>
      </section>

      {loading && <div className="container"><Loading what="Loading featured content…" /></div>}
      {error && <div className="container"><ErrorBox error={error} /></div>}

      {data && (
        <>
          <Section title="Featured Courses" to="/courses"><div className="grid-3">{data.courses.slice(0, 3).map((c) => <CourseCard key={c.id} c={c} />)}</div></Section>
          <Section title="Latest Job Opportunities" to="/jobs" intro="Sample listings for practice — not real openings."><div className="grid-3">{data.jobs.slice(0, 3).map((j) => <JobCard key={j.id} j={j} />)}</div></Section>
          <Section title="Featured Internships" to="/internships" intro="Sample internships for practice — not currently open positions."><div className="grid-3">{data.internships.slice(0, 3).map((i) => <InternCard key={i.id} i={i} />)}</div></Section>
          <Section title="Top Companies" to="/companies" intro="Sample company profiles. CareerPrep has no partnership with any company shown."><div className="grid-co">{data.companies.slice(0, 6).map((c) => <CompanyTile key={c.id} c={c} />)}</div></Section>
          <Section title="Upcoming Placement Drives" to="/drives" intro="Sample drives with illustrative dates — confirm real drives with your placement cell."><div className="grid-3">{data.drives.filter((d) => d.regIn >= 0).slice(0, 3).map((d) => <DriveCard key={d.id} d={d} />)}</div></Section>
        </>
      )}

      <Section title="Student Feedback" to="/feedback"><FeedbackSection /></Section>
      <section className="section-tight"><div className="container"><div className="sec-head"><h2>Frequently Asked Questions</h2></div><Accordion items={FAQS} prefix="fa" /></div></section>
    </>
  );
}
