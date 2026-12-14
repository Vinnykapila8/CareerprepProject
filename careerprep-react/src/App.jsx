import { Navigate, Route, Routes } from 'react-router-dom';
import { Page } from './components/Layout';
import Spheres from './components/Spheres';
import Toasts from './components/Toasts';
import ModalHost from './components/ModalHost';

import Home from './pages/Home';
import Courses from './pages/Courses';
import Internships from './pages/Internships';
import Jobs from './pages/Jobs';
import Companies from './pages/Companies';
import Drives from './pages/Drives';
import Advisor from './pages/Advisor';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';
import Saved from './pages/Saved';
import Resume from './pages/Resume';
import Interview from './pages/Interview';
import Practice from './pages/Practice';
import Feedback from './pages/Feedback';
import Account from './pages/Account';

const pub = (el) => <Page shell="public">{el}</Page>;
const dash = (el) => <Page shell="dash">{el}</Page>;

export default function App() {
  return (
    <>
      <Spheres />
      <Routes>
        <Route path="/" element={pub(<Home />)} />
        <Route path="/courses" element={pub(<Courses />)} />
        <Route path="/internships" element={pub(<Internships />)} />
        <Route path="/jobs" element={pub(<Jobs />)} />
        <Route path="/companies" element={pub(<Companies />)} />
        <Route path="/drives" element={pub(<Drives />)} />
        <Route path="/advisor" element={pub(<Advisor />)} />
        <Route path="/login" element={pub(<Auth mode="login" />)} />
        <Route path="/signup" element={pub(<Auth mode="signup" />)} />
        <Route path="/dashboard" element={dash(<Dashboard />)} />
        <Route path="/applications" element={dash(<Applications />)} />
        <Route path="/saved" element={dash(<Saved />)} />
        <Route path="/resume" element={dash(<Resume />)} />
        <Route path="/interview" element={dash(<Interview />)} />
        <Route path="/practice" element={dash(<Practice />)} />
        <Route path="/feedback" element={dash(<Feedback />)} />
        <Route path="/account" element={dash(<Account />)} />
        <Route path="/account/:tab" element={dash(<Account />)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ModalHost />
      <Toasts />
    </>
  );
}
