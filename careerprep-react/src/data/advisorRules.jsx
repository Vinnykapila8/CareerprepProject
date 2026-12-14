import { Link } from 'react-router-dom';

/* Rule-based advisor: each rule has a keyword regex (k) and a render function (r) that returns JSX. */
export const RULES = [
  { k: /(^|\b)(hi|hello|hey|namaste)\b/, r: () => <>Hello! I’m the CareerPrep demo advisor. I can help with placement prep, skills, resumes, interviews and learning roadmaps. Try one of the suggested questions.</> },
  { k: /thank|thanks/, r: () => <>You’re welcome! Ask me anything else about your preparation.</> },
  {
    k: /placement|campus|prepare for (a )?job|get hired/,
    r: () => (
      <>
        <strong>A simple 8-week placement plan</strong>
        <ol>
          <li><strong>Weeks 1–2:</strong> Aptitude basics (percentages, ratios, series) — 30 minutes a day. <Link to="/courses?open=aptitude">Aptitude course</Link></li>
          <li><strong>Weeks 2–5:</strong> One language well (Java or Python) plus DSA: arrays, strings, hashing, linked lists. <Link to="/practice">Coding Practice</Link></li>
          <li><strong>Weeks 4–6:</strong> Core CS: DBMS, OOP, OS and networks. <Link to="/interview">Interview Prep</Link></li>
          <li><strong>Weeks 5–7:</strong> Two good projects and a one-page resume. <Link to="/resume">Resume Builder</Link></li>
          <li><strong>Week 8:</strong> Mock interviews and HR answers.</li>
        </ol>
        Check your college placement cell for real drive dates — ours are samples.
      </>
    ),
  },
  {
    k: /resume|cv\b/,
    r: () => (
      <>
        <strong>Resume checklist</strong>
        <ul>
          <li>One page, clean font, no photo unless asked.</li>
          <li>Lead with education, skills and projects as a fresher.</li>
          <li>Describe projects as <em>action + technology + outcome</em>.</li>
          <li>List only skills you can discuss in an interview.</li>
          <li>Proofread: spelling, consistent dates, working email.</li>
        </ul>
        Build one in the <Link to="/resume">Resume Builder</Link> and use Print / Save as PDF.
      </>
    ),
  },
  {
    k: /technical interview|tech interview|coding interview|technical round/,
    r: () => (
      <>
        <strong>Technical interview prep</strong>
        <ul>
          <li>Revise your resume — every project and skill is fair game.</li>
          <li>Practise explaining solutions aloud: restate, example, brute force, optimise, test.</li>
          <li>Know OOP, DBMS (joins, normalisation) and the basics of your main language.</li>
          <li>Solve 2–3 easy/medium problems daily in <Link to="/practice">Coding Practice</Link>.</li>
        </ul>
        Browse topic questions in <Link to="/interview">Interview Preparation</Link>.
      </>
    ),
  },
  {
    k: /web|roadmap|frontend|front-end|html|css|javascript/,
    r: () => (
      <>
        <strong>Web development roadmap</strong>
        <ol>
          <li>HTML and semantic markup, forms</li>
          <li>CSS: box model, flexbox, grid, responsive design</li>
          <li>JavaScript: DOM, events, fetch, arrays/objects</li>
          <li>Git and GitHub</li>
          <li>A framework (optional) such as React, once JavaScript feels comfortable</li>
          <li>Backend basics: APIs, a database, authentication</li>
          <li>Deploy 2–3 projects and publish a portfolio</li>
        </ol>
        Start the <Link to="/courses?open=web">Web Development course</Link>.
      </>
    ),
  },
  {
    k: /skill|learn next|what should i learn|upskill/,
    r: () => (
      <>
        <strong>Skills worth building next</strong>
        <ul>
          <li><strong>Foundation:</strong> one language (Java/Python), DSA basics, SQL, Git.</li>
          <li><strong>Differentiator:</strong> web development, cloud basics (AWS/Azure) or data analysis.</li>
          <li><strong>Soft skills:</strong> clear writing, explaining your projects, teamwork.</li>
        </ul>
        Tell me your target role (e.g. “web developer” or “data analyst”) and I’ll narrow it down.
      </>
    ),
  },
  {
    k: /data analyst|data science|machine learning|ml\b|ai\b/,
    r: () => (
      <>
        <strong>Data / AI path</strong>
        <ol>
          <li>Python, then NumPy and Pandas</li>
          <li>SQL and basic statistics</li>
          <li>Visualisation (Matplotlib or a BI tool)</li>
          <li>ML basics: regression, classification, evaluation</li>
          <li>2 projects with real datasets and a short write-up</li>
        </ol>
        See the <Link to="/courses?open=aiml">AI &amp; Machine Learning course</Link>.
      </>
    ),
  },
  {
    k: /dsa|data structure|algorithm|leetcode/,
    r: () => (
      <>
        <strong>DSA study order</strong>: complexity → arrays/strings → hashing → two pointers → recursion → linked lists → stacks/queues → trees → sorting/searching → basic graphs and DP. Solve 1–2 problems daily and review mistakes weekly. Practise in <Link to="/practice">Coding Practice</Link>.
      </>
    ),
  },
  {
    k: /hr\b|behaviou?ral|tell me about yourself|strength|weakness/,
    r: () => (
      <>
        For HR rounds, use <strong>Present → Past → Future</strong> for “tell me about yourself”, and the <strong>STAR</strong> method (Situation, Task, Action, Result) for behavioural questions. Practise sample questions in <Link to="/interview">Interview Preparation</Link>.
      </>
    ),
  },
  {
    k: /aptitude|reasoning|quant/,
    r: () => (
      <>
        Aptitude tips: learn formulas for percentages, ratios, time-speed-distance and work; practise 20 timed questions a day; skip and return to hard ones. Try the aptitude questions in <Link to="/practice">Coding Practice</Link> and the <Link to="/courses?open=aptitude">Aptitude course</Link>.
      </>
    ),
  },
  {
    k: /intern/,
    r: () => (
      <>
        For internships: build 1–2 small projects, keep a tidy GitHub, tailor a short cover note and apply early. Browse the sample <Link to="/internships">internship listings</Link> to practise filtering and applying (demo only).
      </>
    ),
  },
  {
    k: /java|python|c\+\+|language/,
    r: () => (
      <>
        Pick <strong>one</strong> language and go deep. Java is common in service-company tests; Python is great for fast problem-solving and data work. Start with the <Link to="/courses?open=java">Java</Link> or <Link to="/courses?open=python">Python</Link> course.
      </>
    ),
  },
  { k: /project/, r: () => <>Project ideas: a placement tracker, expense manager, quiz app, portfolio site, or a small API with a database. Aim for something you can demo and explain end to end: problem, design choices, challenges, outcome.</> },
  {
    k: /job|apply|opening/,
    r: () => (
      <>
        Browse the sample <Link to="/jobs">Jobs page</Link> to practise searching, saving and applying. Reminder: these are illustrative listings — check official company career pages for real openings.
      </>
    ),
  },
];

export const FALLBACK = (
  <>I don’t have a prepared answer for that yet. Try asking about <em>placement preparation, skills to learn, resume tips, technical interviews, or a web development roadmap</em>.</>
);
