import { useEffect, useRef } from 'react';
import { Icon } from '../lib/icons';

/* Accessible modal: focus first control, trap Tab, close on Esc / backdrop, restore focus on unmount. */
export default function Modal({ title, size = '', cls = '', onClose, isTop, children }) {
  const modalRef = useRef(null);
  const prevFocus = useRef(document.activeElement);

  useEffect(() => {
    const m = modalRef.current;
    const first = m.querySelector('.modal-body input, .modal-body select, .modal-body textarea, .modal-body button');
    (first || m.querySelector('.modal-x')).focus();
    const prev = prevFocus.current;
    return () => { if (prev && prev.focus) { try { prev.focus(); } catch (e) { /* ignore */ } } };
  }, []);

  useEffect(() => {
    if (!isTop) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const f = Array.from(modalRef.current.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])'));
        if (!f.length) return;
        const a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isTop, onClose]);

  return (
    <div className="modal-wrap" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`modal ${size} ${cls}`} role="dialog" aria-modal="true" aria-label={title} ref={modalRef}>
        <button className="icon-btn modal-x" aria-label="Close dialog" onClick={onClose}><Icon name="x" /></button>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}
