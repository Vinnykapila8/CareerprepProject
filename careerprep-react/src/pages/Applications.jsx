import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { store } from '../lib/store';
import { getApps } from '../lib/helpers';
import { PageHead } from '../components/Parts';

export default function Applications() {
  const { toast, emit } = useApp();
  const apps = getApps();

  const remove = (id) => {
    if (!window.confirm('Remove this demo application?')) return;
    store.set('apps', getApps().filter((x) => x.id !== id));
    toast('Demo application removed');
    emit();
  };

  return (
    <div className="container">
      <PageHead title="My Applications"><p>You have <strong>{apps.length}</strong> demo application(s). These were saved in this browser only and were not sent to any company.</p></PageHead>
      {apps.length ? (
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Role</th><th>Company</th><th>Type</th><th>Applied</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {apps.map((x) => (
                <tr key={x.id}>
                  <td data-l="Role"><strong>{x.title}</strong><br /><span className="muted sm">{x.id}</span></td>
                  <td data-l="Company">{x.company}</td>
                  <td data-l="Type">{x.kind === 'job' ? 'Job' : 'Internship'}</td>
                  <td data-l="Applied">{new Date(x.ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                  <td data-l="Status"><span className="status soon">{x.status}</span></td>
                  <td><button className="btn btn-ghost btn-sm" onClick={() => remove(x.id)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty card"><p>No demo applications yet. Apply to a sample job or internship to practise.</p><Link className="btn btn-primary btn-sm" to="/jobs?app=1">Browse sample jobs</Link></div>
      )}
    </div>
  );
}
