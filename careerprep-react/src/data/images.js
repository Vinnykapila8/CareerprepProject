/* Every image used by the app lives in an array and is rendered with .map() / .find(). */
import heroStudent from '../assets/images/hero-student.svg';
import heroInterview from '../assets/images/hero-interview.svg';
import heroCode from '../assets/images/hero-code.svg';

import javaImg from '../assets/images/course-java.svg';
import pythonImg from '../assets/images/course-python.svg';
import dsaImg from '../assets/images/course-dsa.svg';
import webImg from '../assets/images/course-web.svg';
import dbmsImg from '../assets/images/course-dbms.svg';
import aimlImg from '../assets/images/course-aiml.svg';
import aptitudeImg from '../assets/images/course-aptitude.svg';
import interviewImg from '../assets/images/course-interview.svg';

/* Home-page hero slideshow */
export const HERO_SLIDES = [
  { id: 'learn', src: heroStudent, alt: 'Illustration of a student working on a laptop', note: ['Learn', 'Practice', 'Get Hired'] },
  { id: 'interview', src: heroInterview, alt: 'Illustration of an interview conversation with chat bubbles', note: ['Rehearse', 'Answer', 'Shine'] },
  { id: 'code', src: heroCode, alt: 'Illustration of a code editor window', note: ['Code', 'Test', 'Repeat'] },
];

/* Course card thumbnails (looked up by course id) */
export const COURSE_IMAGES = [
  { courseId: 'java', src: javaImg, alt: 'Java course artwork' },
  { courseId: 'python', src: pythonImg, alt: 'Python course artwork' },
  { courseId: 'dsa', src: dsaImg, alt: 'Data structures course artwork' },
  { courseId: 'web', src: webImg, alt: 'Web development course artwork' },
  { courseId: 'dbms', src: dbmsImg, alt: 'Database course artwork' },
  { courseId: 'aiml', src: aimlImg, alt: 'AI and machine learning course artwork' },
  { courseId: 'aptitude', src: aptitudeImg, alt: 'Aptitude course artwork' },
  { courseId: 'interview', src: interviewImg, alt: 'Interview preparation course artwork' },
];

export const courseImage = (id) => COURSE_IMAGES.find((i) => i.courseId === id);
