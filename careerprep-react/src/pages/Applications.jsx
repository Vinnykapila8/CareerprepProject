import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Field, focusFirstError, runRules } from '../components/Field';
import { PageHead } from '../components/Parts';
import { useApp } from '../context/AppContext';
import { getApps, req } from '../lib/helpers';
import { Icon } from '../lib/icons';
import { store } from '../lib/store';

const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];
const STATUS_CLASS = {
  Applied: 'open',
  Assessment: 'soon',
  Interview: 'warn',
  Offer: 'open',
  Rejected: 'closed',
};
const FORM_ORDER = ['tracker_title', 'tracker_company', 'tracker_date'];

function dateInputValue(value) {
  const date = typeof value === 'number' ? new Date(value) : new Date(value || '');
  if (Number.isNaN(date.getTime())) return '';
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function displayDate(value) {
  if (!value) return '—';
  const date = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(value + 'T12:00:00')
    : new Date(value);
  return Number.isNaN(date.getTime())
    ? '—'
    : date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function normalizedStatus(status) {
  return STATUSES.includes(status) ? status : 'Applied';
}

function emptyForm() {
  return {
    title: '',
    company: '',
    kind: 'job',
    status: 'Applied',
    appliedDate: dateInputValue(Date.now()),
    interviewDate: '',
    link: '',
    note: '',
  };
}

export default function Applications() {
  const { toast, emit } = useApp();
  const formRef = useRef(null);
  const apps = getApps();
  const [form, setForm] = useState(null);
  const [errors, setErrors] = useState({});
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All statuses');

  const openNewForm = () => {
    setErrors({});
    setForm(emptyForm());
  };

  const openEditForm = (app) => {
    setErrors({});
    setForm({
      id: app.id,
      title: app.title || '',
      company: app.company || '',
      kind: app.kind === 'internship' ? 'internship' : 'job',
      status: normalizedStatus(app.status),
      appliedDate: dateInputValue(app.appliedDate || app.ts),
      interviewDate: dateInputValue(app.interviewDate),
      link: app.link || '',
      note: app.note || '',
    });
  };

  const updateForm = (key) => (value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, ['tracker_' + key]: '' }));
  };

  const save = (event) => {
    event.preventDefault();
    const values = {
      tracker_title: form.title,
      tracker_company: form.company,
      tracker_date: form.appliedDate,
    };
    const nextErrors = runRules(values, {
      tracker_title: req('Role title'),
      tracker_company: req('Company name'),
      tracker_date: req('Application date'),
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      focusFirstError(formRef.current, nextErrors, FORM_ORDER);
      return;
    }

    const previous = form.id ? apps.find((app) => app.id === form.id) : null;
    const record = {
      ...(previous || {}),
      id: form.id || 'APP-' + Date.now().toString(36).toUpperCase(),
      kind: form.kind,
      title: form.title.trim(),
      company: form.company.trim(),
      status: form.status,
      appliedDate: form.appliedDate,
      ts: new Date(form.appliedDate + 'T12:00:00').getTime(),
      interviewDate: form.interviewDate,
      link: form.link.trim(),
      note: form.note.trim(),
    };
    const updated = form.id
      ? apps.map((app) => (app.id === form.id ? record : app))
      : [record, ...apps];
    store.set('apps', updated);
    setForm(null);
    toast(form.id ? 'Application updated' : 'Application added', 'ok');
    emit();
  };

  const changeStatus = (app, status) => {
    store.set(
      'apps',
      apps.map((item) => (item.id === app.id ? { ...item, status } : item))
    );
    toast('Application status updated', 'ok');
    emit();
  };

  const remove = (app) => {
    if (!window.confirm(`Remove your application for ${app.title || 'this role'} at ${app.company || 'this company'}?`)) return;
    store.set('apps', apps.filter((item) => item.id !== app.id));
    toast('Application removed');
    emit();
  };

  const counts = {
    total: apps.length,
    inProgress: apps.filter((app) => !['Offer', 'Rejected'].includes(normalizedStatus(app.status))).length,
    interviews: apps.filter((app) => normalizedStatus(app.status) === 'Interview').length,
    offers: apps.filter((app) => normalizedStatus(app.status) === 'Offer').length,
  };
  const filteredApps = apps
    .filter((app) => filter === 'All statuses' || normalizedStatus(app.status) === filter)
    .filter((app) => `${app.title || ''} ${app.company || ''}`.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => (b.ts || 0) - (a.ts || 0));

  return (
    <div className="container">
      <PageHead title="Application Tracker">
        <p>Keep your job and internship applications organized. Your tracker is saved in this browser; applications are not sent to companies.</p>
      </PageHead>

      <div className="tracker-stats" aria-label="Application summary">
        <div className="card tracker-stat"><span className="muted sm">Total applications</span><strong>{counts.total}</strong></div>
        <div className="card tracker-stat"><span className="muted sm">In progress</span><strong>{counts.inProgress}</strong></div>
        <div className="card tracker-stat"><span className="muted sm">Interviews</span><strong>{counts.interviews}</strong></div>
        <div className="card tracker-stat"><span className="muted sm">Offers</span><strong>{counts.offers}</strong></div>
      </div>

      <div className="tracker-toolbar">
        <div className="field tracker-search">
          <label htmlFor="application-search">Search applications</label>
          <input id="application-search" type="search" placeholder="Search role or company" value={search} onChange={(event) => setSearch(event.target.value)} />
        </div>
        <div className="field tracker-status-filter">
          <label htmlFor="application-status-filter">Filter by status</label>
          <select id="application-status-filter" value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option>All statuses</option>
            {STATUSES.map((status) => <option key={status}>{status}</option>)}
          </select>
        </div>
        <button className="btn btn-primary tracker-add" type="button" onClick={form ? () => setForm(null) : openNewForm}>
          <Icon name={form ? 'x' : 'briefcase'} size={17} />
          {form ? 'Close form' : 'Add application'}
        </button>
      </div>

      {form && (
        <section className="card tracker-form-card" aria-labelledby="tracker-form-title">
          <div className="tracker-form-heading">
            <div>
              <span className="eyebrow">{form.id ? 'Update your progress' : 'Keep every opportunity on track'}</span>
              <h2 id="tracker-form-title">{form.id ? 'Edit application' : 'Add an application'}</h2>
            </div>
          </div>
          <form ref={formRef} onSubmit={save}>
            <div className="form-grid">
              <Field id="tracker_title" label="Role title" req value={form.title} onChange={updateForm('title')} error={errors.tracker_title} ph="e.g. Frontend Developer" />
              <Field id="tracker_company" label="Company" req value={form.company} onChange={updateForm('company')} error={errors.tracker_company} ph="e.g. Acme Technologies" />
              <Field id="tracker_kind" label="Opportunity type" type="select" options={['Job', 'Internship']} value={form.kind === 'internship' ? 'Internship' : 'Job'} onChange={(value) => updateForm('kind')(value.toLowerCase())} />
              <Field id="tracker_status" label="Status" type="select" options={STATUSES} value={form.status} onChange={updateForm('status')} />
              <Field id="tracker_date" label="Application date" req type="date" value={form.appliedDate} onChange={updateForm('appliedDate')} error={errors.tracker_date} />
              <Field id="tracker_interview" label="Interview date (optional)" type="date" value={form.interviewDate} onChange={updateForm('interviewDate')} />
              <Field id="tracker_link" label="Job link (optional)" type="url" value={form.link} onChange={updateForm('link')} ph="https://example.com/role" />
              <Field id="tracker_note" label="Notes (optional)" type="textarea" cls="full" rows={3} value={form.note} onChange={updateForm('note')} ph="Follow-up details, recruiter contact, or next steps" />
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setForm(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary">{form.id ? 'Save changes' : 'Save application'}</button>
            </div>
          </form>
        </section>
      )}

      {filteredApps.length ? (
        <div className="table-wrap tracker-table-wrap">
          <table className="table tracker-table">
            <thead>
              <tr><th>Role &amp; company</th><th>Type</th><th>Applied</th><th>Interview</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr>
            </thead>
            <tbody>
              {filteredApps.map((app) => (
                <tr key={app.id}>
                  <td data-l="Role & company">
                    <strong>{app.title || 'Untitled role'}</strong>
                    <div className="muted sm">{app.company || 'Company not specified'}</div>
                    {app.note && <div className="tracker-note">{app.note}</div>}
                    {app.link && <a className="tracker-link" href={app.link} target="_blank" rel="noreferrer">View job listing <Icon name="arrow" size={14} /></a>}
                  </td>
                  <td data-l="Type">{app.kind === 'internship' ? 'Internship' : app.kind === 'job' ? 'Job' : 'Sample role'}</td>
                  <td data-l="Applied">{displayDate(app.appliedDate || app.ts)}</td>
                  <td data-l="Interview">{displayDate(app.interviewDate)}</td>
                  <td data-l="Status">
                    <label className="sr-only" htmlFor={`status-${app.id}`}>Status for {app.title || 'application'}</label>
                    <select
                      id={`status-${app.id}`}
                      className={`tracker-status-select ${STATUS_CLASS[normalizedStatus(app.status)]}`}
                      value={normalizedStatus(app.status)}
                      onChange={(event) => changeStatus(app, event.target.value)}
                    >
                      {STATUSES.map((status) => <option key={status}>{status}</option>)}
                    </select>
                  </td>
                  <td data-l="Actions">
                    <div className="tracker-actions">
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => openEditForm(app)}>Edit</button>
                      <button type="button" className="btn btn-ghost btn-sm tracker-delete" onClick={() => remove(app)}>Remove</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : apps.length ? (
        <div className="empty card">
          <p>No applications match your search or status filter.</p>
          <button className="btn btn-outline btn-sm" type="button" onClick={() => { setSearch(''); setFilter('All statuses'); }}>Clear filters</button>
        </div>
      ) : (
        <div className="empty card tracker-empty">
          <div className="tracker-empty-icon"><Icon name="briefcase" size={26} /></div>
          <h2>Your next opportunity starts here</h2>
          <p>Add applications you submitted to keep track of interviews, follow-ups, and outcomes.</p>
          <div className="tracker-empty-actions">
            <button className="btn btn-primary btn-sm" type="button" onClick={openNewForm}>Add your first application</button>
            <Link className="btn btn-ghost btn-sm" to="/jobs?app=1">Browse sample jobs</Link>
          </div>
        </div>
      )}
    </div>
  );
}
