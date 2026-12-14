import { useState } from 'react';
import { useAsync } from '../lib/hooks';
import { fetchCollection } from '../lib/api';
import { company, driveStatus } from '../lib/helpers';
import { DriveCard } from '../components/Cards';
import { EmptyState, ErrorBox, Loading, PageHead, ResultCount, SearchField, SelectField } from '../components/Parts';

export default function Drives() {
  const { data, loading, error } = useAsync(() => fetchCollection('drives'), []);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const q = search.toLowerCase();
  const items = (data || [])
    .filter((d) => (!status || driveStatus(d)[0] === status) && (!q || (d.title + company(d.co).name + d.skills.join(' ')).toLowerCase().includes(q)))
    .sort((a, b) => a.eventIn - b.eventIn);

  return (
    <div className="container">
      <PageHead title="Placement Drives"><p>Sample campus drives with illustrative dates generated relative to today. View details and try a demo registration.</p></PageHead>
      <div className="filters" role="search">
        <SearchField value={search} onChange={setSearch} placeholder="Search company or skill" />
        <SelectField id="status" label="Status" value={status} onChange={setStatus}>
          <option value="">All statuses</option><option value="Registration open">Registration open</option><option value="Closing soon">Closing soon</option><option value="Opens soon">Opens soon</option><option value="Closed">Closed</option>
        </SelectField>
      </div>
      {loading && <Loading />}
      {error && <ErrorBox error={error} />}
      {data && (
        <>
          <ResultCount n={items.length} />
          <div className="grid-3">{items.length ? items.map((d) => <DriveCard key={d.id} d={d} />) : <EmptyState msg="Nothing matches those filters yet." onClear={() => { setSearch(''); setStatus(''); }} />}</div>
        </>
      )}
    </div>
  );
}
