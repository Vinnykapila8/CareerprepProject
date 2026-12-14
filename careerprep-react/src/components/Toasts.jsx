import { useApp } from '../context/AppContext';

export default function Toasts() {
  const { toasts } = useApp();
  if (!toasts.length) return null;
  return (
    <div id="toasts" role="status" aria-live="polite">
      {toasts.map((t) => <div key={t.id} className={`toast ${t.kind} ${t.out ? 'out' : ''}`}>{t.msg}</div>)}
    </div>
  );
}
