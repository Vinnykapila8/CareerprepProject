import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { store } from '../lib/store';
import { activity, findItem, company, getSession, initials } from '../lib/helpers';
import { hashPassword, makeSalt } from '../lib/api';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

const blankProfile = { college: '', branch: '', year: '', phone: '', goal: '' };

export function AppProvider({ children }) {
  const navigate = useNavigate();
  const [theme, setThemeState] = useState(() => document.documentElement.dataset.theme || 'dark');
  const [tick, setTick] = useState(0); // bump to re-render everything that reads localStorage
  const [session, setSession] = useState(() => getSession());
  const [toasts, setToasts] = useState([]);
  const [modals, setModals] = useState([]);

  /* theme -> <html data-theme> + localStorage */
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('cp_theme', theme); } catch (e) { /* ignore */ }
  }, [theme]);
  const toggleTheme = () => setThemeState((t) => (t === 'dark' ? 'light' : 'dark'));

  const emit = useCallback(() => setTick((t) => t + 1), []);

  /* toasts */
  const toast = useCallback((msg, kind = '') => {
    const id = Date.now() + Math.random();
    setToasts((l) => [...l, { id, msg, kind, out: false }]);
    setTimeout(() => setToasts((l) => l.map((t) => (t.id === id ? { ...t, out: true } : t))), 3200);
    setTimeout(() => setToasts((l) => l.filter((t) => t.id !== id)), 3500);
  }, []);

  /* modals (stack) */
  const openModal = useCallback((type, props = {}) => setModals((m) => [...m, { type, props, key: Date.now() + Math.random() }]), []);
  const closeModal = useCallback(() => setModals((m) => m.slice(0, -1)), []);
  const closeAll = useCallback(() => setModals([]), []);

  /* demo auth — returns Promises */
  const signUp = useCallback((name, email, pw) => {
    const accounts = store.get('accounts', {});
    const mail = email.trim().toLowerCase();
    if (accounts[mail]) return Promise.resolve({ ok: false, msg: 'An account with this email already exists in this browser. Try signing in.' });
    const salt = makeSalt();
    return hashPassword(pw, salt).then((hash) => {
      accounts[mail] = { name: name.trim(), salt, hash };
      store.set('accounts', accounts);
      const s = { name: name.trim(), email: mail };
      store.set('session', s);
      store.set('profile', Object.assign({}, blankProfile, store.get('profile', {}), { name: name.trim(), email: mail }));
      activity('Created a demo account');
      setSession(s);
      return { ok: true };
    });
  }, []);

  const signIn = useCallback((email, pw) => {
    const accounts = store.get('accounts', {});
    const mail = email.trim().toLowerCase();
    const a = accounts[mail];
    if (!a) return Promise.resolve({ ok: false, msg: 'Email or password is incorrect. Demo accounts exist only in this browser.' });
    return hashPassword(pw, a.salt).then((hash) => {
      if (hash !== a.hash) return { ok: false, msg: 'Email or password is incorrect. Demo accounts exist only in this browser.' };
      const s = { name: a.name, email: mail };
      store.set('session', s);
      const p = store.get('profile', {});
      store.set('profile', Object.assign({}, blankProfile, p, { name: p.name || a.name, email: mail }));
      activity('Signed in');
      setSession(s);
      return { ok: true };
    });
  }, []);

  const guest = useCallback(() => {
    const s = { name: 'Guest', email: '', guest: true };
    store.set('session', s);
    if (!store.get('profile', null)) store.set('profile', { name: 'Guest', email: '', ...blankProfile });
    setSession(s);
  }, []);

  const signOut = useCallback(() => {
    store.del('session');
    setSession(null);
    setModals([]);
    navigate('/');
  }, [navigate]);

  const updateSessionName = (name) => {
    const s = getSession();
    if (!s) return;
    const next = { ...s, name, guest: s.guest && name === 'Guest' };
    store.set('session', next);
    setSession(next);
  };

  /* shared actions used by cards */
  const toggleSave = useCallback((k, id) => {
    let s = store.get('saved', []);
    const has = s.some((x) => x.k === k && x.id === id);
    s = has ? s.filter((x) => !(x.k === k && x.id === id)) : s.concat([{ k, id }]);
    store.set('saved', s);
    const item = findItem(k, id);
    activity((has ? 'Removed saved ' : 'Saved ') + (k === 'job' ? 'job: ' : 'internship: ') + (item ? item.title : '') + (item ? ' (' + company(item.co).name + ')' : ''));
    toast(has ? 'Removed from saved' : 'Saved — see Saved Jobs in your dashboard', 'ok');
    emit();
  }, [emit, toast]);

  const value = useMemo(
    () => ({
      theme, toggleTheme, setTheme: setThemeState, tick, emit, session, signUp, signIn, guest, signOut,
      updateSessionName, toasts, toast, modals, openModal, closeModal, closeAll, toggleSave, initials,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [theme, tick, session, toasts, modals, emit, toast, openModal, closeModal, closeAll, signUp, signIn, guest, signOut, toggleSave]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
