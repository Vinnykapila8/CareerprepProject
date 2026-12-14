import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAsync } from '../lib/hooks';
import { fetchCollection } from '../lib/api';
import { company, uniq } from '../lib/helpers';
import { JobCard } from '../components/Cards';
import { EmptyState, ErrorBox, Loading, PageHead, ResultCount, SearchField, SelectField } from '../components/Parts';

export default function Jobs() {
  const [sp] = useSearchParams();
  // two collections fetched together with Promise.all
  const { data, loading, error } = useAsync(() => Promise.all([fetchCollection('jobs'), fetchCollection('companies')]), []);
  const [search, setSearch] = useState(sp.get('q') || '');
  const [co, setCo] = useState(sp.get('company') || '');
  const [location, setLocation] = useState('');
  const [mode, setMode] = useState('');
  const [sort, setSort] = useState('');

  const [jobs, companies] = data || [[], []];
  const q = search.toLowerCase();
  const items = jobs.filter((j) =>
    (!location || j.loc === location) && (!mode || j.mode === mode) && (!co || j.co === co) &&
    (!q || (j.title + j.desc + company(j.co).name + j.skills.join(' ')).toLowerCase().includes(q)));
  if (sort === 'company') items.sort((x, y) => company(x.co).name.localeCompare(company(y.co).name));
  else if (sort === 'title') items.sort((x, y) => x.title.localeCompare(y.title));
  else items.sort((x, y) => x.posted - y.posted);
  const clear = () => { setSearch(''); setCo(''); setLocation(''); setMode(''); setSort(''); };

  return (
    <div className="container">
      <PageHead title="Jobs"><p>Practise searching, saving and applying with sample listings from well-known employers. Listings are illustrative.</p></PageHead>
      <div className="filters" role="search">
        <SearchField value={search} onChange={setSearch} placeholder="Search title, company or skill" />
        <SelectField id="company" label="Company" value={co} onChange={setCo}>
          <option value="">All companies</option>{companies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </SelectField>
        <SelectField id="location" label="Location" value={location} onChange={setLocation}>
          <option value="">All locations</option>{uniq(jobs.map((j) => j.loc)).map((l) => <option key={l}>{l}</option>)}
        </SelectField>
        <SelectField id="mode" label="Work mode" value={mode} onChange={setMode}>
          <option value="">All work modes</option>{uniq(jobs.map((j) => j.mode)).map((l) => <option key={l}>{l}</option>)}
        </SelectField>
        <SelectField id="sort" label="Sort by" value={sort} onChange={setSort}>
          <option value="">Newest</option><option value="company">Company A–Z</option><option value="title">Title A–Z</option>
        </SelectField>
      </div>
      {loading && <Loading />}
      {error && <ErrorBox error={error} />}
      {data && (
        <>
          <ResultCount n={items.length} />
          <div className="grid-3">{items.length ? items.map((j) => <JobCard key={j.id} j={j} />) : <EmptyState msg="Nothing matches those filters yet." onClear={clear} />}</div>
        </>
      )}
    </div>
  );
}
