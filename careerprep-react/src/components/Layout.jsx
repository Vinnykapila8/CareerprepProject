import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Icon, Logo } from '../lib/icons';
import { useApp } from '../context/AppContext';
import { store } from '../lib/store';
import { getProfile, notifCount } from '../lib/helpers';

const NAV = [
  ['Home', '/'], ['Courses', '/courses'], ['Internships', '/internships'], ['Jobs', '/jobs'],
  ['Companies', '/companies'], ['Placement Drives', '/drives'], ['AI Advisor', '/advisor'],
];
const SIDE = [
  ['Overview', '/dashboard', 'home'], ['My Applications', '/applications', 'file'], ['Saved Jobs', '/saved', 'bookmark'],
  ['Courses', '/courses?app=1', 'book'], ['Internships', '/internships?app=1', 'briefcase'], ['Jobs', '/jobs?app=1', 'target'],
  ['Companies', '/companies?app=1', 'building'], ['Placement Drives', '/drives?app=1', 'calendar'],
  ['Resume Builder', '/resume', 'resume'], ['Interview Preparation', '/interview', 'chat'], ['Coding Practice', '/practice', 'code'],
  ['Student Feedback', '/feedback', 'star'], ['Notifications', '/account/notifications', 'bell'],
  ['Profile', '/account/profile', 'user'], ['Settings', '/account/settings', 'sliders'], ['Help & Support', '/account/help', 'help'],
];

export function ThemeToggle({ side }) {
  const { theme, toggleTheme } = useApp();
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button className={side ? 'side-link' : 'icon-btn'} aria-pressed={theme === 'light'} title={`Switch to ${next} mode`} onClick={toggleTheme}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={side ? 19 : 18} />
      {side ? <span className="lbl">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span> : <span className="sr-only">Switch to {next} mode</span>}
    </button>
  );
}

function Header() {
  const { session, signOut } = useApp();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container nav">
        <Link className="brand" to="/" aria-label="CareerPrep home"><Logo size={36} /><span>Career<b>Prep</b></span></Link>
        <div className={`nav-panel ${open ? 'open' : ''}`} id="navPanel" onClick={(e) => { if (e.target.closest('a')) setOpen(false); }}>
          <nav aria-label="Primary">
            {NAV.map(([t, to]) => <NavLink key={to} to={to} end={to === '/'}>{t}</NavLink>)}
          </nav>
          <div className="nav-actions">
            <ThemeToggle />
            {session ? (
              <>
                <Link className="btn btn-outline btn-sm" to="/dashboard">Dashboard</Link>
                <button className="btn btn-primary btn-sm" onClick={signOut}>Sign Out</button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline btn-sm" to="/login">Sign In</Link>
                <Link className="btn btn-primary btn-sm" to="/signup">Sign Up</Link>
              </>
            )}
          </div>
        </div>
        <button className="icon-btn hamburger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="navPanel" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'x' : 'menu'} size={22} />
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container foot-grid">
        <div>
          <Link className="brand" to="/"><Logo size={32} /><span>Career<b>Prep</b></span></Link>
          <p className="muted sm" style={{ maxWidth: '34ch', marginTop: 10 }}>A student career-prep demo. Listings, companies, drives and testimonials are illustrative sample data.</p>
        </div>
        <div><h4>Explore</h4><Link to="/courses">Courses</Link><Link to="/internships">Internships</Link><Link to="/jobs">Jobs</Link><Link to="/companies">Companies</Link><Link to="/drives">Placement Drives</Link></div>
        <div><h4>Student tools</h4><Link to="/resume">Resume Builder</Link><Link to="/interview">Interview Preparation</Link><Link to="/practice">Coding Practice</Link><Link to="/advisor">AI Advisor</Link></div>
        <div><h4>About this demo</h4><p className="muted sm">Frontend-only project (React). Data stays in your browser. No company is affiliated with CareerPrep.</p></div>
      </div>
      <div className="container foot-bottom muted sm">© {new Date().getFullYear()} CareerPrep demo project</div>
    </footer>
  );
}

export function PublicShell({ children }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" style={{ position: 'relative' }}>{children}</main>
      <Footer />
    </>
  );
}

function DashShell({ children }) {
  const { session, signOut } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const p = getProfile();
  const [collapsed, setCollapsed] = useState(() => store.get('sideCollapsed', false));
  const [open, setOpen] = useState(false);
  const [gq, setGq] = useState('');
  const searchRef = useRef(null);
  const n = notifCount();

  useEffect(() => { setOpen(false); }, [location.pathname, location.search]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const toggleCollapse = () => { const c = !collapsed; setCollapsed(c); store.set('sideCollapsed', c); };
  const isOn = (to) => {
    const path = to.split('?')[0];
    const cur = location.pathname === '/account' ? '/account/profile' : location.pathname;
    return cur === path;
  };
  const onSearch = (e) => {
    e.preventDefault();
    const q = gq.trim();
    navigate('/jobs?app=1' + (q ? '&q=' + encodeURIComponent(q) : ''));
    if (searchRef.current) searchRef.current.blur();
  };
  const first = (p.name || 'Student').split(' ')[0];
  const ini = (String(p.name || 'G').trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('') || 'G').toUpperCase();

  return (
    <div className={`dash ${collapsed ? 'collapsed' : ''}`}>
      <a className="skip" href="#main">Skip to content</a>
      <div className={`scrim ${open ? 'on' : ''}`} id="scrim" onClick={() => setOpen(false)} />
      <aside className={`sidebar ${open ? 'open' : ''}`} id="sidebar" aria-label="Dashboard">
        <div className="side-top"><Link className="brand" to="/" aria-label="CareerPrep home"><Logo size={34} /><span className="lbl">Career<b>Prep</b></span></Link></div>
        <div className="side-user">
          <span className="avatar lg">{ini}</span>
          <div className="lbl"><strong>Hey, {first}!</strong><span className="muted sm">{p.college || (session.guest ? 'Guest mode' : 'Student')}</span></div>
        </div>
        <nav className="side-nav" aria-label="Dashboard sections">
          {SIDE.map(([t, to, ic]) => {
            const on = isOn(to);
            return (
              <Link key={to} to={to} className={on ? 'on' : ''} aria-current={on ? 'page' : undefined} title={t}>
                <Icon name={ic} size={19} /><span className="lbl">{t}</span>
                {t === 'Notifications' && <span className="pill" hidden={!n}>{n || ''}</span>}
              </Link>
            );
          })}
        </nav>
        <div className="side-bottom">
          <ThemeToggle side />
          <button className="side-link" id="collapseBtn" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} title="Collapse sidebar" onClick={toggleCollapse}>
            <Icon name="left" size={19} /><span className="lbl">Collapse</span>
          </button>
          <button className="side-link" onClick={signOut}><Icon name="logout" size={19} /><span className="lbl">Sign Out</span></button>
        </div>
      </aside>
      <div className="dash-main">
        <div className="topbar">
          <button className="icon-btn" aria-label="Open sidebar" aria-expanded={open} onClick={() => setOpen(true)}><Icon name="menu" size={22} /></button>
          <form className="gsearch" role="search" onSubmit={onSearch}>
            <Icon name="search" size={17} />
            <input ref={searchRef} type="search" placeholder="Search jobs, companies, courses…" aria-label="Search jobs, companies and courses" value={gq} onChange={(e) => setGq(e.target.value)} />
          </form>
          <span className="grow" />
          <Link className="icon-btn" to="/account/notifications" aria-label="Notifications"><Icon name="bell" size={20} /><span className="dot-n" hidden={!n} /></Link>
          <Link className="avatar" to="/account/profile" aria-label="Profile">{ini}</Link>
        </div>
        <div className="dash-content" id="dashContent"><main id="main" style={{ position: 'relative' }}>{children}</main></div>
      </div>
    </div>
  );
}

function Gate() {
  const { guest } = useApp();
  const { pathname } = useLocation();
  return (
    <div className="container narrow">
      <div className="card gate">
        <h1>Sign in to open your dashboard</h1>
        <p className="muted">The student dashboard keeps your applications, saved items and progress. This is a frontend-only demo: sign in with a demo account, or continue as a guest. Public pages never need an account.</p>
        <div className="form-actions center">
          <Link className="btn btn-primary" to={`/login?next=${encodeURIComponent(pathname)}`}>Sign In</Link>
          <Link className="btn btn-outline" to="/signup">Create demo account</Link>
          <button className="btn btn-ghost" onClick={guest}>Continue as guest</button>
        </div>
      </div>
    </div>
  );
}

/* Chooses the shell for a route (same rules as the original boot code). */
export function Page({ shell = 'public', children }) {
  const { session } = useApp();
  const [sp] = useSearchParams();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  let s = shell;
  if (s === 'public' && sp.has('app') && session) s = 'dash';
  if (s === 'dash') {
    if (!session) return <PublicShell><Gate /></PublicShell>;
    return <DashShell>{children}</DashShell>;
  }
  return <PublicShell>{children}</PublicShell>;
}
