import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ApplyModal from './modals/ApplyModal';
import CompanyModal from './modals/CompanyModal';
import DriveModal from './modals/DriveModal';
import RegisterModal from './modals/RegisterModal';
import CourseModal from './modals/CourseModal';

const MAP = { apply: ApplyModal, company: CompanyModal, drive: DriveModal, register: RegisterModal, course: CourseModal };

export default function ModalHost() {
  const { modals, closeModal, closeAll } = useApp();
  const { pathname } = useLocation();

  useEffect(() => { document.body.classList.toggle('no-scroll', modals.length > 0); }, [modals.length]);
  const prevPath = useRef(pathname);
  // layout effect runs before any page's useEffect, so a page may open a modal right after navigating
  useLayoutEffect(() => {
    if (prevPath.current !== pathname) { prevPath.current = pathname; closeAll(); }
  }, [pathname, closeAll]);

  return (
    <>
      {modals.map((m, i) => {
        const C = MAP[m.type];
        return C ? <C key={m.key} {...m.props} isTop={i === modals.length - 1} onClose={closeModal} /> : null;
      })}
    </>
  );
}
