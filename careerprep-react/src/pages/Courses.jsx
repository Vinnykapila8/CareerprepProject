import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAsync } from '../lib/hooks';
import { fetchCollection } from '../lib/api';
import { uniq } from '../lib/helpers';
import { CourseCard } from '../components/Cards';
import { EmptyState, ErrorBox, Loading, PageHead, ResultCount, SearchField, SelectField } from '../components/Parts';

export default function Courses() {
  const { openModal } = useApp();
  const [sp] = useSearchParams();
  const { data, loading, error } = useAsync(() => fetchCollection('courses'), []);
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('');
  const [cat, setCat] = useState('All');
  const openedRef = useRef(null);

  // ?open=<courseId> opens that course's lesson view once the data has loaded
  const openId = sp.get('open');
  useEffect(() => {
    if (data && openId && openedRef.current !== openId && data.some((c) => c.id === openId)) {
      openedRef.current = openId;
      openModal('course', { id: openId });
    }
  }, [data, openId, openModal]);

  const cats = data ? ['All'].concat(uniq(data.map((c) => c.cat))) : ['All'];
  const q = search.toLowerCase();
  const items = (data || []).filter((c) =>
    (cat === 'All' || c.cat === cat) && (!level || c.level === level) &&
    (!q || (c.title + c.desc + c.skills.join(' ') + c.cat).toLowerCase().includes(q)));
  const clear = () => { setSearch(''); setLevel(''); setCat('All'); };

  return (
    <div className="container">
      <PageHead title="Courses"><p>Structured sample lessons to build programming, aptitude and interview skills. Click Start Learning to open a lesson view and track progress.</p></PageHead>
      <div className="chips" role="group" aria-label="Course categories">
        {cats.map((c) => <button key={c} className={`chip ${c === cat ? 'on' : ''}`} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="filters" role="search">
        <SearchField value={search} onChange={setSearch} placeholder="Search courses or skills" />
        <SelectField id="level" label="Level" value={level} onChange={setLevel}>
          <option value="">All levels</option><option value="Beginner">Beginner</option><option value="Intermediate">Intermediate</option><option value="Advanced">Advanced</option>
        </SelectField>
      </div>
      {loading && <Loading />}
      {error && <ErrorBox error={error} />}
      {data && (
        <>
          <ResultCount n={items.length} />
          <div className="grid-3">
            {items.length ? items.map((c) => <CourseCard key={c.id} c={c} />) : <EmptyState msg="Nothing matches those filters yet." onClear={clear} />}
          </div>
        </>
      )}
    </div>
  );
}
