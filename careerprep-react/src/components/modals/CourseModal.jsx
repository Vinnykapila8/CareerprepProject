import { useState } from 'react';
import Modal from '../Modal';
import { ProgressBar, Tag } from '../Cards';
import { useApp } from '../../context/AppContext';
import { store } from '../../lib/store';
import { COURSES } from '../../data/data';
import { activity, courseProgress, lessonsDone } from '../../lib/helpers';

export default function CourseModal({ id, isTop, onClose }) {
  const { emit } = useApp();
  const c = COURSES.find((x) => x.id === id);
  const [cur, setCur] = useState(0);
  const done = lessonsDone(id), p = courseProgress(c), L = c.lessons[cur];

  const toggleDone = () => {
    const all = store.get('lessons', {});
    let arr = all[id] || [];
    const was = arr.includes(cur);
    arr = was ? arr.filter((x) => x !== cur) : arr.concat([cur]);
    all[id] = arr;
    store.set('lessons', all);
    if (!was) activity('Completed lesson “' + L.t + '” in ' + c.title);
    emit();
  };

  return (
    <Modal title={c.title} size="lg" onClose={onClose} isTop={isTop}>
      <div className="course-view">
        <aside>
          <h2>{c.title}</h2>
          <p className="muted sm">{c.level} · {c.dur}</p>
          <ProgressBar p={p} label={c.title + ' progress'} />
          <ol className="lesson-list">
            {c.lessons.map((l, i) => (
              <li key={i}>
                <button className={i === cur ? 'on' : ''} onClick={() => setCur(i)}>
                  <span className={`dot ${done.includes(i) ? 'done' : ''}`}>{done.includes(i) ? '✓' : i + 1}</span> {l.t}
                </button>
              </li>
            ))}
          </ol>
          <div className="tags">{c.skills.map((s) => <Tag key={s}>{s}</Tag>)}</div>
          <p className="muted sm" style={{ marginTop: 12 }}>Sample learning content for practice. Marking lessons complete updates your progress in this browser.</p>
        </aside>
        <section>
          <p className="muted sm">Lesson {cur + 1} of {c.lessons.length}</p>
          <h3>{L.t}</h3>
          {L.body.map((b, i) => <p key={i}>{b}</p>)}
          {L.code && <pre className="code" tabIndex={0}><code>{L.code}</code></pre>}
          <div className="form-actions">
            <button className="btn btn-ghost" disabled={cur === 0} onClick={() => setCur(cur - 1)}>Previous</button>
            <button className={`btn ${done.includes(cur) ? 'btn-outline' : 'btn-primary'}`} onClick={toggleDone}>{done.includes(cur) ? 'Mark as not done' : 'Mark lesson complete'}</button>
            <button className="btn btn-ghost" disabled={cur === c.lessons.length - 1} onClick={() => setCur(cur + 1)}>Next</button>
          </div>
        </section>
      </div>
    </Modal>
  );
}
