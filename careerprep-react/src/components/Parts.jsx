/* Small presentational pieces shared by many pages. */
export const PageHead = ({ title, children }) => <div className="page-head"><h1>{title}</h1>{children}</div>;

export const Notice = ({ children, style }) => <p className="notice" style={style}>{children}</p>;

export const Loading = ({ what = 'Loading…' }) => <p className="muted" role="status" style={{ padding: '24px 0' }}>{what}</p>;

export const ErrorBox = ({ error }) => <div className="empty card" role="alert"><p>Could not load data: {error && error.message}</p></div>;

export function EmptyState({ msg, onClear }) {
  return (
    <div className="empty card">
      <p>{msg}</p>
      {onClear && <button className="btn btn-outline btn-sm" onClick={onClear}>Clear filters</button>}
    </div>
  );
}

export const ResultCount = ({ n }) => <p className="count" aria-live="polite">{n} {n === 1 ? 'result' : 'results'}</p>;

export function SearchField({ value, onChange, placeholder }) {
  return (
    <div className="field wide">
      <label htmlFor="search">Search</label>
      <input id="search" type="search" placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function SelectField({ id, label, value, onChange, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>{children}</select>
    </div>
  );
}
