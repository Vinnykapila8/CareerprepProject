import { useState } from 'react';

/* FAQ-style accordion. `open` can be controlled by the parent (Interview page) or kept internally. */
export function AccordionItem({ id, question, open, onToggle, children }) {
  return (
    <div className="faq-item">
      <h3>
        <button className="faq-q" aria-expanded={open} aria-controls={id + '-a'} id={id + '-q'} onClick={onToggle}>
          {question}<span className="plus" aria-hidden="true">+</span>
        </button>
      </h3>
      <div className="faq-a" id={id + '-a'} role="region" aria-labelledby={id + '-q'} hidden={!open}>{children}</div>
    </div>
  );
}

export default function Accordion({ items, prefix = 'fa' }) {
  const [open, setOpen] = useState({});
  return (
    <div className="faq">
      {items.map((f, i) => (
        <AccordionItem key={i} id={`${prefix}${i}`} question={f.q} open={!!open[i]} onToggle={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}>
          <p>{f.a}</p>
        </AccordionItem>
      ))}
    </div>
  );
}
