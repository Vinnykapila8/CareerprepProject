/* Controlled form field that renders the same markup/classes as the original project. */
export function Field({ id, label, type = 'text', req, value, onChange, error, options, ph, rows = 4, cls = '', auto, min, max, step, inputRef }) {
  const common = {
    id, name: id, ref: inputRef,
    'aria-required': req ? 'true' : undefined,
    'aria-invalid': error ? 'true' : 'false',
    'aria-describedby': error ? id + '-err' : undefined,
    className: error ? 'invalid' : undefined,
  };
  let ctl;
  if (type === 'select') {
    ctl = (
      <select {...common} value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
        <option value="">Select…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    );
  } else if (type === 'textarea') {
    ctl = <textarea {...common} rows={rows} placeholder={ph || ''} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />;
  } else {
    ctl = (
      <input {...common} type={type} placeholder={ph || ''} value={value ?? ''} autoComplete={auto}
        min={min} max={max} step={min != null ? step || 1 : undefined} onChange={(e) => onChange(e.target.value)} />
    );
  }
  return (
    <div className={`field ${cls}`}>
      <label htmlFor={id}>{label}{req && <> <span className="req" aria-hidden="true">*</span></>}</label>
      {ctl}
      <p className="err" id={id + '-err'} role="alert">{error || ''}</p>
    </div>
  );
}

/** Run validators ({ id: fn(value) -> message }) and return an errors object. */
export function runRules(values, rules) {
  const errors = {};
  Object.keys(rules).forEach((id) => {
    const m = rules[id]((values[id] ?? '').toString().trim());
    if (m) errors[id] = m;
  });
  return errors;
}

/** Focus the first invalid control inside a form element. */
export function focusFirstError(form, errors, order) {
  const first = order.find((id) => errors[id]);
  if (form && first) {
    const el = form.querySelector('#' + first);
    if (el) el.focus();
  }
}
