import FeedbackSection from '../components/FeedbackSection';
import { PageHead } from '../components/Parts';

export default function Feedback() {
  return (
    <div className="container">
      <PageHead title="Student Feedback"><p>Read sample feedback and share your own. Submitted feedback is stored only in this browser.</p></PageHead>
      <FeedbackSection />
    </div>
  );
}
