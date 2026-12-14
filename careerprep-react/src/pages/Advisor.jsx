import { useEffect, useRef, useState } from 'react';
import { Icon } from '../lib/icons';
import { getAdvisorRule } from '../lib/api';
import { FALLBACK } from '../data/advisorRules.jsx';
import { getProfile } from '../lib/helpers';
import { PageHead } from '../components/Parts';

const SUGGESTED = [
  'How should I prepare for placements?',
  'Which skills should I learn next?',
  'Help me improve my resume.',
  'How can I prepare for a technical interview?',
  'Suggest a web development learning roadmap.',
];

let nextId = 1;

export default function Advisor() {
  const p = getProfile();
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const [text, setText] = useState('');
  const [msgs, setMsgs] = useState(() => [{
    id: nextId++, who: 'bot',
    content: <>Hi{p.name && p.name !== 'Guest' ? ' ' + p.name.split(' ')[0] : ''}! I’m your CareerPrep advisor. <em>I’m a rule-based demo assistant, not a real AI model</em> — I match keywords to prepared career guidance. What would you like help with?</>,
  }]);

  // keep the newest message in view
  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [msgs]);

  const ask = (raw) => {
    const q = raw.trim();
    if (!q) return;
    const typingId = nextId++;
    setMsgs((m) => [...m, { id: nextId++, who: 'user', content: q }, { id: typingId, who: 'bot', typing: true }]);
    setText('');
    if (inputRef.current) inputRef.current.focus();
    // the reply arrives through a Promise
    getAdvisorRule(q).then((rule) => {
      setMsgs((m) => m.map((x) => (x.id === typingId ? { id: typingId, who: 'bot', content: rule ? rule.r() : FALLBACK } : x)));
    });
  };

  return (
    <div className="container">
      <PageHead title="AI Career Advisor"><p>Your personal assistant for career guidance. <strong>Demo notice:</strong> this advisor is rule-based JavaScript, not a real AI model, and gives general guidance only.</p></PageHead>
      <div className="advisor">
        <aside className="card sugg" aria-label="Suggested questions">
          <h2 style={{ fontSize: '1.05rem' }}>Suggested questions</h2>
          {SUGGESTED.map((s) => <button key={s} type="button" onClick={() => ask(s)}>{s}</button>)}
        </aside>
        <section className="card chat" aria-label="Chat with the advisor">
          <div className="chat-log" id="chatLog" ref={logRef} aria-live="polite">
            {msgs.map((m) => (
              <div key={m.id} className={`msg ${m.who}`}>
                {m.who === 'bot' ? (
                  <>
                    <span className="avatar bot" aria-hidden="true"><Icon name="bot" size={18} /></span>
                    <div className="bubble">
                      {m.typing ? <span className="typing" aria-label="Advisor is typing"><i /><i /><i /></span> : m.content}
                    </div>
                  </>
                ) : <div className="bubble">{m.content}</div>}
              </div>
            ))}
          </div>
          <form className="chat-form" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
            <label className="sr-only" htmlFor="chatInput">Type your message</label>
            <input id="chatInput" ref={inputRef} placeholder="Type your message…" autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
            <button className="btn btn-primary" type="submit">Send</button>
          </form>
        </section>
      </div>
    </div>
  );
}
