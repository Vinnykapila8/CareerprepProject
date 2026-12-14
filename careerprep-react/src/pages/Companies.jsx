import { useState } from 'react';
import { useAsync } from '../lib/hooks';
import { fetchCollection } from '../lib/api';
import { CompanyCard } from '../components/Cards';
import { EmptyState, ErrorBox, Loading, PageHead, ResultCount, SearchField } from '../components/Parts';

export default function Companies() {
  const { data, loading, error } = useAsync(() => fetchCollection('companies'), []);
  const [search, setSearch] = useState('');
  const q = search.toLowerCase();
  const items = (data || []).filter((c) => !q || (c.name + c.industry + c.cats.join(' ')).toLowerCase().includes(q));

  return (
    <div className="container">
      <PageHead title="Companies"><p>Sample company profiles for exploring roles by employer. These companies do not officially partner with CareerPrep.</p></PageHead>
      <div className="filters" role="search"><SearchField value={search} onChange={setSearch} placeholder="Search company, industry or skill" /></div>
      {loading && <Loading />}
      {error && <ErrorBox error={error} />}
      {data && (
        <>
          <ResultCount n={items.length} />
          <div className="grid-3">{items.length ? items.map((c) => <CompanyCard key={c.id} c={c} />) : <EmptyState msg="Nothing matches those filters yet." onClear={() => setSearch('')} />}</div>
        </>
      )}
    </div>
  );
}
