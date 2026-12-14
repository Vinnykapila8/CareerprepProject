import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useAsync } from '../lib/hooks';
import { fetchCollection, runCodingTests } from '../lib/api';
import { store } from '../lib/store';
import { activity } from '../lib/helpers';
import { ErrorBox, Loading, PageHead } from '../components/Parts';

const getSolved = () => store.get('solved', []);
const getQuizStats = () => store.get('quiz', { best: null, attempts: 0 });

function Summary({ total }) {
  const qz = getQuizStats();
  return (
    <div className="stat-row">
      <div className="card stat-card"><div><p className="muted sm">Coding problems solved</p><strong className="big">{getSolved().length}/{total}</strong></div></div>
      <div className="card stat-card"><div><p className="muted sm">Best quiz score</p><strong className="big">{qz.best == null ? '—' : qz.best + '%'}</strong></div></div>
      <div className="card stat-card"><div><p className="muted sm">Quiz attempts</p><strong className="big">{qz.attempts}</strong></div></div>
    </div>
  );
}

function Quiz({ mcqs, onScored }) {
  const cats = ['All'].concat(Array.from(new Set(mcqs.map((m) => m.cat))));
  const [topic, setTopic] = useState('All');
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const [result, setResult] = useState('');
  const list = mcqs.filter((m) => topic === 'All' || m.cat === topic);

  const reset = () => { setAnswers({}); setChecked(false); setResult(''); };

  const check = () => {
    let ok = 0, ans = 0;
    list.forEach((m, i) => { if (answers[i] !== undefined) { ans++; if (answers[i] === m.a) ok++; } });
    if (!ans) { setResult('Answer at least one question first.'); return; }
    const pct = Math.round((ok / list.length) * 100);
    setChecked(true);
    setResult(`Score: ${ok} / ${list.length} (${pct}%)${ans < list.length ? ` — ${list.length - ans} unanswered` : ''}`);
    const qz = getQuizStats();
    qz.attempts++;
    qz.best = qz.best == null ? pct : Math.max(qz.best, pct);
    store.set('quiz', qz);
    activity(`Scored ${pct}% on a practice quiz`);
    onScored();
  };

  return (
    <>
      <div className="filters"><div className="field"><label htmlFor="qcat">Topic</label>
        <select id="qcat" value={topic} onChange={(e) => { setTopic(e.target.value); reset(); }}>{cats.map((c) => <option key={c}>{c}</option>)}</select></div></div>
      <form noValidate onSubmit={(e) => e.preventDefault()}>
        {list.map((m, i) => {
          const sel = answers[i];
          return (
            <fieldset className="card pad qitem" key={m.q}>
              <legend><span className="muted sm">{m.cat}</span><br />{i + 1}. {m.q}</legend>
              {m.o.map((o, k) => {
                let cls = 'opt';
                if (checked && sel !== undefined) {
                  if (k === sel) cls += k === m.a ? ' good' : ' bad';
                  else if (k === m.a && sel !== m.a) cls += ' good';
                }
                return (
                  <label className={cls} key={k}>
                    <input type="radio" name={`q${i}`} value={k} checked={sel === k} onChange={() => { setAnswers((a) => ({ ...a, [i]: k })); setChecked(false); }} /> <span>{o}</span>
                  </label>
                );
              })}
              <p className="why" hidden={!checked}>
                {sel === undefined ? 'Not answered. Correct answer: ' + m.o[m.a] : (sel === m.a ? 'Correct. ' : 'Not quite. ') + m.why}
              </p>
            </fieldset>
          );
        })}
      </form>
      <div className="form-actions"><button className="btn btn-primary" onClick={check}>Check answers</button><button className="btn btn-ghost" onClick={reset}>Reset</button></div>
      <p role="status" className="quiz-res">{result}</p>
    </>
  );
}

function CodeProblem({ p, onSolved }) {
  const { toast } = useApp();
  const [code, setCode] = useState(p.starter);
  const [hint, setHint] = useState(false);
  const [sol, setSol] = useState(false);
  const [res, setRes] = useState(null);
  const [running, setRunning] = useState(false);
  const solved = getSolved().includes(p.id);

  const run = () => {
    setRunning(true);
    runCodingTests(code, p) // Promise
      .then((r) => {
        setRes(r);
        if (!r.error && r.pass === r.total) {
          const s = getSolved();
          if (!s.includes(p.id)) {
            s.push(p.id); store.set('solved', s);
            activity('Solved coding problem: ' + p.title);
            toast('All tests passed — problem marked solved', 'ok');
          }
          onSolved();
        }
      })
      .finally(() => setRunning(false));
  };

  return (
    <article className="card pad cprob">
      <div className="sec-head"><h3>{p.title}</h3><span className="badge">{p.diff}</span> <span className="status open solved-b" hidden={!solved}>Solved ✓</span></div>
      <p>{p.desc}</p>
      <label className="sr-only" htmlFor={`ta-${p.id}`}>Your JavaScript solution for {p.title}</label>
      <textarea id={`ta-${p.id}`} className="codebox" rows={7} spellCheck={false} value={code} onChange={(e) => setCode(e.target.value)} />
      <div className="form-actions">
        <button className="btn btn-primary btn-sm" onClick={run} disabled={running}>Run tests</button>
        <button className="btn btn-outline btn-sm" onClick={() => setHint(!hint)}>Show hint</button>
        <button className="btn btn-ghost btn-sm" onClick={() => setSol(!sol)}>Show sample solution</button>
      </div>
      <div className="hint" hidden={!hint}><strong>Hint:</strong> {p.hint}</div>
      <pre className="code sol" hidden={!sol}><code>{p.solution}</code></pre>
      <ul className="results" role="status">
        {res && res.error && <li className="bad">Could not run your code: {res.error}</li>}
        {res && !res.error && (
          <>
            {res.rows.map((r) => <li key={r.i} className={r.ok ? 'good' : 'bad'}>{r.text}</li>)}
            <li><strong>{res.pass} / {res.total} tests passed</strong></li>
          </>
        )}
      </ul>
    </article>
  );
}

export default function Practice() {
  const { data, loading, error } = useAsync(() => Promise.all([fetchCollection('mcqs'), fetchCollection('coding')]), []);
  const [tab, setTab] = useState('quiz');
  const [, setVersion] = useState(0);
  const refresh = () => setVersion((v) => v + 1); // re-read stats from localStorage

  return (
    <div className="container">
      <PageHead title="Coding Practice"><p>Beginner-friendly multiple-choice questions and JavaScript coding problems with hints, sample solutions and automatic test checking. Progress is saved in this browser.</p></PageHead>
      {loading && <Loading />}
      {error && <ErrorBox error={error} />}
      {data && (
        <>
          <Summary total={data[1].length} />
          <div className="chips" role="tablist">
            <button className={`chip ${tab === 'quiz' ? 'on' : ''}`} role="tab" aria-selected={tab === 'quiz'} onClick={() => setTab('quiz')}>Quiz (MCQ)</button>
            <button className={`chip ${tab === 'code' ? 'on' : ''}`} role="tab" aria-selected={tab === 'code'} onClick={() => setTab('code')}>Coding problems</button>
          </div>
          <div>
            {tab === 'quiz' ? <Quiz mcqs={data[0]} onScored={refresh} /> : data[1].map((p) => <CodeProblem key={p.id} p={p} onSolved={refresh} />)}
          </div>
        </>
      )}
    </div>
  );
}
