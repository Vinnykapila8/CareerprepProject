import { useEffect, useRef, useState } from 'react';
import { useAsync } from '../lib/hooks';
import { fetchCollection } from '../lib/api';
import { store } from '../lib/store';
import { AccordionItem } from '../components/Accordion';
import { ProgressBar } from '../components/Cards';
import { ErrorBox, Loading, PageHead } from '../components/Parts';

export default function Interview() {
  const { data: bank, loading, error } = useAsync(() => fetchCollection('interview'), []);
  const [cur, setCur] = useState(null);
  const [open, setOpen] = useState({});
  const [done, setDone] = useState(() => store.get('iv', {}));
  const firstRun = useRef(true);

  useEffect(() => {
    if (firstRun.current) { firstRun.current = false; return; }
    store.set('iv', done);
  }, [done]);

  if (loading) return <div className="container"><Loading /></div>;
  if (error) return <div className="container"><ErrorBox error={error} /></div>;

  const cats = Object.keys(bank);
  const topic = cur || cats[0];
  const total = cats.reduce((t, c) => t + bank[c].length, 0);
  const got = cats.reduce((t, c) => t + (done[c] || []).length, 0);
  const pct = Math.round((got / total) * 100);

  const togglePractised = (i) => setDone((d) => {
    const a = d[topic] || [];
    return { ...d, [topic]: a.includes(i) ? a.filter((x) => x !== i) : a.concat([i]) };
  });

  return (
    <div className="container">
      <PageHead title="Interview Preparation"><p>Common questions with concise model answers. Open a question, think of your own answer first, then mark it as practised.</p></PageHead>
      <div className="card pad" aria-live="polite"><strong>{got} of {total} questions practised</strong><ProgressBar p={pct} label="Interview practice progress" /></div>
      <div className="chips" role="tablist" aria-label="Interview topics">
        {cats.map((c) => (
          <button key={c} role="tab" className={`chip ${c === topic ? 'on' : ''}`} aria-selected={c === topic} onClick={() => { setCur(c); setOpen({}); }}>
            {c} <span className="sm">{(done[c] || []).length}/{bank[c].length}</span>
          </button>
        ))}
      </div>
      <div className="faq">
        {bank[topic].map((x, i) => {
          const ok = (done[topic] || []).includes(i);
          return (
            <AccordionItem key={i} id={`ia${i}`} question={x.q} open={!!open[i]} onToggle={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}>
              <p>{x.a}</p>
              <button className={`btn ${ok ? 'btn-outline' : 'btn-primary'} btn-sm`} onClick={() => togglePractised(i)}>{ok ? 'Practised ✓ (undo)' : 'Mark as practised'}</button>
            </AccordionItem>
          );
        })}
      </div>
    </div>
  );
}
