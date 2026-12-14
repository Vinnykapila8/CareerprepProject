import { useState } from 'react';
import { useAsync } from '../lib/hooks';
import { fetchCollection } from '../lib/api';
import { company, uniq } from '../lib/helpers';
import { InternCard } from '../components/Cards';
import { EmptyState, ErrorBox, Loading, PageHead, ResultCount, SearchField, SelectField } from '../components/Parts';

export default function Internships() {
  const { data, loading, error } = useAsync(() => fetchCollection('internships'), []);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [mode, setMode] = useState('');
  const [sort, setSort] = useState('');

  const all = data || [];
  const q = search.toLowerCase();
  const items = all.filter((i) =>
    (!location || i.loc === location) && (!mode || i.mode === mode) &&
    (!q || (i.title + company(i.co).name + i.skills.join(' ') + i.elig).toLowerCase().includes(q)));
  if (sort === 'stipend') items.sort((x, y) => y.stipend - x.stipend);
  else if (sort === 'duration') items.sort((x, y) => x.dur - y.dur);
  else if (sort === 'company') items.sort((x, y) => company(x.co).name.localeCompare(company(y.co).name));
  const clear = () => { setSearch(''); setLocation(''); setMode(''); setSort(''); };

  return (
    <div className="container">
      <PageHead title="Internships"><p>Browse sample internships, filter by location and work mode, save favourites and practise applying.</p></PageHead>
      <div className="filters" role="search">
        <SearchField value={search} onChange={setSearch} placeholder="Search title, company or skill" />
        <SelectField id="location" label="Location" value={location} onChange={setLocation}>
          <option value="">All locations</option>{uniq(all.map((i) => i.loc)).map((l) => <option key={l}>{l}</option>)}
        </SelectField>
        <SelectField id="mode" label="Work mode" value={mode} onChange={setMode}>
          <option value="">All work modes</option>{uniq(all.map((i) => i.mode)).map((l) => <option key={l}>{l}</option>)}
        </SelectField>
        <SelectField id="sort" label="Sort by" value={sort} onChange={setSort}>
          <option value="">Default</option><option value="stipend">Stipend: high to low</option><option value="duration">Duration: shortest</option><option value="company">Company A–Z</option>
        </SelectField>
      </div>
      {loading && <Loading />}
      {error && <ErrorBox error={error} />}
      {data && (
        <>
          <ResultCount n={items.length} />
          <div className="grid-3">{items.length ? items.map((i) => <InternCard key={i.id} i={i} />) : <EmptyState msg="Nothing matches those filters yet." onClear={clear} />}</div>
        </>
      )}
    </div>
  );
}
