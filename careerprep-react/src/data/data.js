/* CareerPrep — ILLUSTRATIVE SAMPLE DATA ONLY.
   Nothing here is a verified opening, partnership, deadline or testimonial. */

export const dAhead = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

export const COMPANIES = [
    { id: 'tcs', name: 'TCS', initials: 'TC', color: '#e11d48', industry: 'IT Services & Consulting', desc: 'Large IT services organisation. Sample profile for practising how to read a company page.', cats: ['Software Engineering', 'Digital', 'Testing'] },
    { id: 'infosys', name: 'Infosys', initials: 'IN', color: '#2563eb', industry: 'IT Services & Consulting', desc: 'Global consulting and technology services. Sample profile for demo use.', cats: ['Java', 'Cloud', 'Data'] },
    { id: 'wipro', name: 'Wipro', initials: 'WP', color: '#7c3aed', industry: 'IT Services & Consulting', desc: 'Technology services and consulting company. Sample profile for demo use.', cats: ['Python', 'Support', 'Infrastructure'] },
    { id: 'accenture', name: 'Accenture', initials: 'AC', color: '#a855f7', industry: 'Professional Services', desc: 'Consulting, technology and operations services. Sample profile for demo use.', cats: ['Consulting', 'Cloud', 'Analytics'] },
    { id: 'cognizant', name: 'Cognizant', initials: 'CG', color: '#0ea5e9', industry: 'IT Services & Consulting', desc: 'Digital engineering and IT services. Sample profile for demo use.', cats: ['Web', 'QA', 'Data'] },
    { id: 'microsoft', name: 'Microsoft', initials: 'MS', color: '#16a34a', industry: 'Software & Cloud', desc: 'Software, cloud and devices. Sample profile for demo use.', cats: ['Cloud', 'AI', 'Software Engineering'] },
    { id: 'amazon', name: 'Amazon', initials: 'AM', color: '#f59e0b', industry: 'E-commerce & Cloud', desc: 'Retail, logistics and cloud computing. Sample profile for demo use.', cats: ['DSA', 'Cloud', 'Data Science'] },
    { id: 'deloitte', name: 'Deloitte', initials: 'DL', color: '#65a30d', industry: 'Professional Services', desc: 'Audit, consulting and advisory. Sample profile for demo use.', cats: ['Analytics', 'Consulting', 'Cyber'] }
  ];

export const JOBS = [
    { id: 'j1', co: 'tcs', title: 'Frontend Developer', desc: 'Build responsive user interfaces with HTML, CSS and JavaScript for internal products.', loc: 'Noida', mode: 'Onsite', exp: '0–2 yrs · B.Tech/BCA', skills: ['React', 'JavaScript', 'HTML', 'CSS'], posted: 2 },
    { id: 'j2', co: 'tcs', title: 'Systems Engineer Trainee', desc: 'Entry-level role covering coding, testing and support across client projects.', loc: 'Pune', mode: 'Onsite', exp: 'Freshers · Any engineering degree', skills: ['Java', 'SQL', 'Problem Solving'], posted: 6 },
    { id: 'j3', co: 'infosys', title: 'Java Developer', desc: 'Develop and maintain backend services using Java and Spring.', loc: 'Bengaluru', mode: 'Hybrid', exp: '0–3 yrs · B.Tech/MCA', skills: ['Java', 'Spring Boot', 'SQL'], posted: 1 },
    { id: 'j4', co: 'infosys', title: 'Associate Data Analyst', desc: 'Clean data, build dashboards and share insights with project teams.', loc: 'Hyderabad', mode: 'Hybrid', exp: 'Freshers · Stats/CS background', skills: ['Excel', 'SQL', 'Python'], posted: 9 },
    { id: 'j5', co: 'wipro', title: 'Software Engineer', desc: 'Write clean Python and Django code and support deployment of web applications.', loc: 'Remote', mode: 'Remote', exp: '0–1 yrs · B.Tech/B.Sc CS', skills: ['Python', 'Django', 'Problem Solving'], posted: 3 },
    { id: 'j6', co: 'accenture', title: 'Application Development Analyst', desc: 'Design, build and test application features within agile delivery teams.', loc: 'Gurugram', mode: 'Hybrid', exp: 'Freshers · Any graduate with coding skills', skills: ['Java', 'Cloud Basics', 'Agile'], posted: 4 },
    { id: 'j7', co: 'accenture', title: 'Cloud Support Associate', desc: 'Monitor cloud workloads and resolve basic infrastructure tickets.', loc: 'Chennai', mode: 'Onsite', exp: '0–1 yrs · B.Tech/BCA', skills: ['Linux', 'AWS Basics', 'Networking'], posted: 12 },
    { id: 'j8', co: 'cognizant', title: 'Programmer Analyst Trainee', desc: 'Join a training programme followed by project work on enterprise applications.', loc: 'Kolkata', mode: 'Onsite', exp: 'Freshers · B.E/B.Tech', skills: ['Java', 'SQL', 'OOP'], posted: 5 },
    { id: 'j9', co: 'microsoft', title: 'Software Engineer (Early Career)', desc: 'Contribute to cloud-based products, working with code reviews and tests.', loc: 'Hyderabad', mode: 'Hybrid', exp: '0–2 yrs · CS degree', skills: ['C#', 'DSA', 'Azure Basics'], posted: 7 },
    { id: 'j10', co: 'amazon', title: 'Software Development Engineer I', desc: 'Design scalable services and solve algorithmic problems on large systems.', loc: 'Bengaluru', mode: 'Onsite', exp: '0–2 yrs · CS degree', skills: ['DSA', 'Java', 'System Design'], posted: 8 },
    { id: 'j11', co: 'amazon', title: 'Business Analyst Associate', desc: 'Analyse operations data and recommend improvements to process owners.', loc: 'Remote', mode: 'Remote', exp: 'Freshers · Any graduate', skills: ['SQL', 'Excel', 'Communication'], posted: 10 },
    { id: 'j12', co: 'deloitte', title: 'Analyst – Technology Consulting', desc: 'Support client engagements with analysis, documentation and prototyping.', loc: 'Mumbai', mode: 'Hybrid', exp: 'Freshers · B.Tech/MBA', skills: ['Analytics', 'PowerPoint', 'SQL'], posted: 11 }
  ];

export const INTERNSHIPS = [
    { id: 'i1', co: 'microsoft', title: 'Software Development Intern', loc: 'Hyderabad', mode: 'Hybrid', dur: 3, stipend: 40000, elig: 'Pre-final year B.Tech (CS/IT)', skills: ['Python', 'JavaScript', 'Azure'] },
    { id: 'i2', co: 'amazon', title: 'Data Science Intern', loc: 'Bengaluru', mode: 'Remote', dur: 2, stipend: 25000, elig: 'B.Tech / M.Sc with statistics basics', skills: ['Python', 'ML', 'Data Analysis'] },
    { id: 'i3', co: 'accenture', title: 'Marketing Intern', loc: 'Mumbai', mode: 'Onsite', dur: 2, stipend: 15000, elig: 'Any final-year graduate', skills: ['Communication', 'MS Office', 'Creativity'] },
    { id: 'i4', co: 'tcs', title: 'Web Development Intern', loc: 'Pune', mode: 'Onsite', dur: 6, stipend: 12000, elig: 'B.Tech/BCA, 2nd year and above', skills: ['HTML', 'CSS', 'JavaScript'] },
    { id: 'i5', co: 'infosys', title: 'Cloud Engineering Intern', loc: 'Bengaluru', mode: 'Hybrid', dur: 4, stipend: 18000, elig: 'Pre-final year B.Tech', skills: ['Linux', 'AWS Basics', 'Git'] },
    { id: 'i6', co: 'wipro', title: 'QA Testing Intern', loc: 'Remote', mode: 'Remote', dur: 3, stipend: 0, elig: 'Any CS/IT student', skills: ['Manual Testing', 'SQL', 'Bug Reports'] },
    { id: 'i7', co: 'cognizant', title: 'UI/UX Design Intern', loc: 'Chennai', mode: 'Hybrid', dur: 3, stipend: 14000, elig: 'Design or CS students with a portfolio', skills: ['Figma', 'Research', 'Prototyping'] },
    { id: 'i8', co: 'deloitte', title: 'Cyber Risk Intern', loc: 'Gurugram', mode: 'Onsite', dur: 2, stipend: 20000, elig: 'Final-year B.Tech/MCA', skills: ['Networking', 'Security Basics', 'Reports'] },
    { id: 'i9', co: 'amazon', title: 'Operations Analytics Intern', loc: 'Remote', mode: 'Remote', dur: 6, stipend: 22000, elig: 'Any graduate comfortable with Excel/SQL', skills: ['Excel', 'SQL', 'Dashboards'] }
  ];

export const DRIVES = [
    { id: 'd1', co: 'tcs', title: 'Campus Hiring – Systems Engineer', elig: 'B.E/B.Tech, 60% throughout, no active backlogs', skills: ['Aptitude', 'Java/Python', 'Communication'], opensIn: -10, regIn: 6, eventIn: 14, venue: 'Sample campus auditorium', rounds: ['Online aptitude test', 'Technical interview', 'HR interview'] },
    { id: 'd2', co: 'infosys', title: 'Off-Campus Assessment Drive', elig: 'Final-year students, any stream with programming basics', skills: ['Logical Reasoning', 'Python', 'SQL'], opensIn: -5, regIn: 2, eventIn: 9, venue: 'Online (sample)', rounds: ['Reasoning & verbal', 'Coding test', 'Interview'] },
    { id: 'd3', co: 'accenture', title: 'Associate Software Engineer Drive', elig: 'B.E/B.Tech/MCA, 6.5 CGPA and above', skills: ['Cognitive Ability', 'Coding', 'Communication'], opensIn: -12, regIn: 18, eventIn: 30, venue: 'Sample campus seminar hall', rounds: ['Cognitive & technical test', 'Coding round', 'Communication assessment'] },
    { id: 'd4', co: 'wipro', title: 'Elite National Talent Hunt (sample)', elig: 'Final-year B.E/B.Tech/MCA', skills: ['Aptitude', 'Essay Writing', 'Coding'], opensIn: 5, regIn: 25, eventIn: 40, venue: 'Online (sample)', rounds: ['Aptitude', 'Written communication', 'Interview'] },
    { id: 'd5', co: 'cognizant', title: 'GenC Campus Drive', elig: 'B.E/B.Tech, no standing arrears', skills: ['Quantitative Aptitude', 'Java', 'Debugging'], opensIn: -30, regIn: -4, eventIn: -1, venue: 'Sample campus lab', rounds: ['Online test', 'Technical + HR'] },
    { id: 'd6', co: 'deloitte', title: 'Analyst Campus Programme', elig: 'B.Tech/MBA, strong analytical skills', skills: ['Analytics', 'Excel', 'Case Studies'], opensIn: 12, regIn: 35, eventIn: 50, venue: 'Sample business school', rounds: ['Case study', 'Group discussion', 'Partner interview'] }
  ];

export const COURSES = [
    { id: 'java', title: 'Java Programming', cat: 'Programming', level: 'Beginner', dur: '8 weeks', seed: 40, desc: 'Core Java from syntax to object-oriented design, written for placement tests.', skills: ['OOP', 'Collections', 'Exceptions'],
      lessons: [
        { t: 'Variables, types and control flow', body: ['Java is statically typed: every variable has a declared type such as int, double, boolean or String.', 'Use if/else and for/while loops to control the flow of a program.'], code: 'int sum = 0;\nfor (int i = 1; i <= 5; i++) {\n  sum += i;\n}\nSystem.out.println(sum); // 15' },
        { t: 'Classes and objects', body: ['A class is a blueprint; an object is an instance of it. Fields hold state and methods hold behaviour.', 'Encapsulation means keeping fields private and exposing them through methods.'], code: 'class Student {\n  private String name;\n  Student(String name) { this.name = name; }\n  String getName() { return name; }\n}' },
        { t: 'Collections and exceptions', body: ['ArrayList and HashMap are the two collections you will use most often.', 'Wrap risky code in try/catch so the program can recover instead of crashing.'], code: 'List<Integer> nums = new ArrayList<>();\nnums.add(10);\ntry {\n  int x = nums.get(5);\n} catch (IndexOutOfBoundsException e) {\n  System.out.println("Bad index");\n}' }
      ] },
    { id: 'python', title: 'Python Programming', cat: 'Programming', level: 'Beginner', dur: '6 weeks', seed: 0, desc: 'Learn Python fundamentals, functions and file handling with small practice projects.', skills: ['Syntax', 'Functions', 'Lists & Dicts'],
      lessons: [
        { t: 'Python basics', body: ['Python uses indentation to define blocks, so consistent spacing matters.', 'Lists, tuples, sets and dictionaries cover most everyday data needs.'], code: 'marks = [72, 85, 90]\naverage = sum(marks) / len(marks)\nprint(round(average, 1))' },
        { t: 'Functions and modules', body: ['Functions package logic you want to reuse. Give them clear names and return values.', 'Import modules with import to reuse standard-library tools.'], code: 'def is_even(n):\n    return n % 2 == 0\n\nprint(is_even(8))  # True' },
        { t: 'Files and comprehensions', body: ['Use with open(...) so files are closed automatically.', 'List comprehensions build new lists in one readable line.'], code: 'squares = [x * x for x in range(1, 6)]\nprint(squares)  # [1, 4, 9, 16, 25]' }
      ] },
    { id: 'dsa', title: 'Data Structures and Algorithms', cat: 'DSA', level: 'Intermediate', dur: '10 weeks', seed: 20, desc: 'Arrays, linked lists, trees, sorting and searching — with complexity analysis.', skills: ['Arrays', 'Trees', 'Big-O'],
      lessons: [
        { t: 'Complexity and arrays', body: ['Big-O describes how running time grows with input size. Looping once over n items is O(n).', 'Arrays give O(1) access by index but O(n) insertion in the middle.'], code: '// Linear search: O(n)\nfunction find(arr, x) {\n  for (let i = 0; i < arr.length; i++) if (arr[i] === x) return i;\n  return -1;\n}' },
        { t: 'Binary search', body: ['On a sorted array, halve the search space each step to reach O(log n).', 'Always update low/high carefully to avoid infinite loops.'], code: 'function bsearch(a, x) {\n  let lo = 0, hi = a.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (a[mid] === x) return mid;\n    a[mid] < x ? lo = mid + 1 : hi = mid - 1;\n  }\n  return -1;\n}' },
        { t: 'Linked lists and trees', body: ['A linked list stores nodes with pointers; insertion at the head is O(1).', 'A binary tree node has up to two children; traversals are in-order, pre-order and post-order.'], code: 'class Node {\n  constructor(v) { this.val = v; this.left = null; this.right = null; }\n}' }
      ] },
    { id: 'web', title: 'Web Development', cat: 'Web Development', level: 'Beginner', dur: '8 weeks', seed: 65, desc: 'Build responsive websites with HTML, CSS and JavaScript, then ship a portfolio.', skills: ['HTML', 'CSS', 'JavaScript'],
      lessons: [
        { t: 'Semantic HTML', body: ['Use header, nav, main, section and footer so browsers and screen readers understand structure.', 'Every form input needs an associated label.'], code: '<main>\n  <h1>My Portfolio</h1>\n  <label for="email">Email</label>\n  <input id="email" type="email">\n</main>' },
        { t: 'Flexbox and Grid', body: ['Flexbox lays out items in one dimension; Grid handles rows and columns together.', 'Use media queries to adapt layouts to phones and tablets.'], code: '.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 16px;\n}' },
        { t: 'DOM and events', body: ['JavaScript can read and change the page through the DOM.', 'Add event listeners to respond to clicks and key presses.'], code: "document.querySelector('button').addEventListener('click', () => {\n  alert('Hello!');\n});" }
      ] },
    { id: 'dbms', title: 'Database Management Systems', cat: 'Databases', level: 'Intermediate', dur: '6 weeks', seed: 0, desc: 'Relational modelling, normalisation and SQL queries for interviews and projects.', skills: ['SQL', 'Normalisation', 'Joins'],
      lessons: [
        { t: 'Tables, keys and SQL basics', body: ['A primary key uniquely identifies each row; a foreign key links tables together.', 'SELECT, WHERE, ORDER BY and GROUP BY cover most beginner queries.'], code: 'SELECT dept, COUNT(*) AS total\nFROM students\nWHERE cgpa >= 7\nGROUP BY dept\nORDER BY total DESC;' },
        { t: 'Joins', body: ['INNER JOIN returns matching rows only; LEFT JOIN keeps all rows from the left table.'], code: 'SELECT s.name, c.title\nFROM students s\nJOIN enrollments e ON e.student_id = s.id\nJOIN courses c ON c.id = e.course_id;' },
        { t: 'Normalisation and transactions', body: ['1NF removes repeating groups, 2NF removes partial dependencies and 3NF removes transitive dependencies.', 'A transaction follows ACID: Atomicity, Consistency, Isolation, Durability.'], code: 'BEGIN;\nUPDATE accounts SET bal = bal - 100 WHERE id = 1;\nUPDATE accounts SET bal = bal + 100 WHERE id = 2;\nCOMMIT;' }
      ] },
    { id: 'aiml', title: 'Artificial Intelligence and Machine Learning', cat: 'AI/ML', level: 'Advanced', dur: '12 weeks', seed: 0, desc: 'Foundations of machine learning: data preparation, models and evaluation.', skills: ['Python', 'Regression', 'Evaluation'],
      lessons: [
        { t: 'What is machine learning?', body: ['Supervised learning learns from labelled examples; unsupervised learning finds patterns without labels.', 'Always split data into training and test sets to measure real performance.'], code: 'from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)' },
        { t: 'Linear regression', body: ['Linear regression fits a line that minimises the squared error between predictions and actual values.'], code: 'from sklearn.linear_model import LinearRegression\nmodel = LinearRegression().fit(X_train, y_train)\nprint(model.score(X_test, y_test))' },
        { t: 'Evaluating models', body: ['Accuracy can mislead on imbalanced data; precision, recall and F1 give a fuller picture.', 'Overfitting means the model memorises training data and fails on new data.'], code: 'from sklearn.metrics import classification_report\nprint(classification_report(y_test, preds))' }
      ] },
    { id: 'aptitude', title: 'Aptitude and Logical Reasoning', cat: 'Aptitude', level: 'Beginner', dur: '5 weeks', seed: 30, desc: 'Quantitative aptitude, series and puzzles — the core of most online placement tests.', skills: ['Percentages', 'Ratios', 'Series'],
      lessons: [
        { t: 'Percentages, ratios and averages', body: ['Percentage change = (new − old) ÷ old × 100.', 'If A:B = 2:3 and B:C = 4:5, combine them to get A:B:C = 8:12:15.'], code: 'Example: Price rises from 400 to 500.\nChange = (500 − 400) / 400 × 100 = 25%' },
        { t: 'Time, speed and work', body: ['Distance = speed × time. If A finishes a job in 10 days and B in 15, together they take 1 ÷ (1/10 + 1/15) = 6 days.'], code: 'Combined rate = 1/10 + 1/15 = 1/6\nTime together = 6 days' },
        { t: 'Number and letter series', body: ['Look for constant differences, constant ratios, squares or alternating patterns.'], code: '2, 6, 12, 20, ?\nDifferences: 4, 6, 8 → next difference 10 → 30' }
      ] },
    { id: 'interview', title: 'Interview Preparation', cat: 'Interview', level: 'Beginner', dur: '4 weeks', seed: 0, desc: 'Structure your answers, tell your story and rehearse technical and HR rounds.', skills: ['STAR method', 'Communication', 'Mock rounds'],
      lessons: [
        { t: 'Introducing yourself', body: ['Keep your introduction under 90 seconds: who you are, what you studied, one project, and why this role.'], code: 'Present → Past → Future\n"I am a final-year CS student… I built… I want to grow as…"' },
        { t: 'The STAR method', body: ['Answer behavioural questions with Situation, Task, Action, Result. Quantify results where you honestly can.'], code: 'S: Our team project missed an early deadline.\nT: I had to fix the plan.\nA: I split work into weekly goals.\nR: We shipped on time.' },
        { t: 'Handling technical questions', body: ['Think aloud, clarify the problem, start with a simple solution, then improve it. Honesty about what you do not know is fine.'], code: '1. Restate the problem\n2. Give an example\n3. Brute force → optimise\n4. Test with edge cases' }
      ] }
  ];

export const TESTIMONIALS = [
    { name: 'Sample Student A', init: 'SA', cat: 'Web Development', rating: 5, text: 'The step-by-step lessons made HTML and CSS feel manageable, and the roadmap kept me focused.' },
    { name: 'Sample Student B', init: 'SB', cat: 'Interview Preparation', rating: 4, text: 'Practising the question bank before mock rounds helped me organise my answers.' },
    { name: 'Sample Student C', init: 'SC', cat: 'Data Structures & Algorithms', rating: 5, text: 'Short coding challenges with hints are a good way to build a daily habit.' }
  ];

export const FAQS = [
    { q: 'Are the jobs and internships on CareerPrep real?', a: 'No. Every listing in this project is illustrative sample data created for demonstration. Verify any real opportunity on the official company careers site.' },
    { q: 'Does Apply Now send my application to a company?', a: 'No. Demo applications are stored only in this browser (localStorage) so you can practise the flow and see them under My Applications.' },
    { q: 'Do I need an account to explore?', a: 'No. All public pages work without signing in. The student dashboard needs a demo sign-in or guest mode.' },
    { q: 'Is the AI Advisor a real AI model?', a: 'No. It is a rule-based assistant written in JavaScript that matches keywords to prepared career advice.' },
    { q: 'Is my data safe?', a: 'Everything stays in your browser. This is a frontend-only demo with no server, so do not enter real sensitive information or a password you use elsewhere.' },
    { q: 'Can I save my resume as a PDF?', a: 'Yes. Use the Print / Save as PDF button in the Resume Builder and choose “Save as PDF” as the printer.' }
  ];

export const INTERVIEW = {
    'Java': [
      { q: 'What is the difference between JDK, JRE and JVM?', a: 'The JVM runs bytecode. The JRE is the JVM plus core libraries needed to run programs. The JDK is the JRE plus development tools such as the compiler.' },
      { q: 'Difference between == and equals()?', a: '== compares references for objects (or values for primitives); equals() compares logical content when overridden, as in String.' },
      { q: 'What is the difference between ArrayList and LinkedList?', a: 'ArrayList is backed by an array (fast index access, slow middle insertion). LinkedList uses nodes (fast insertion at ends, slow index access).' },
      { q: 'What is the use of the final keyword?', a: 'A final variable cannot be reassigned, a final method cannot be overridden and a final class cannot be extended.' }
    ],
    'Python': [
      { q: 'What is the difference between a list and a tuple?', a: 'Lists are mutable; tuples are immutable and can be used as dictionary keys when their items are hashable.' },
      { q: 'What are *args and **kwargs?', a: '*args collects extra positional arguments into a tuple; **kwargs collects extra keyword arguments into a dictionary.' },
      { q: 'What is a list comprehension?', a: 'A compact way to build a list: [x*x for x in range(5) if x % 2 == 0].' },
      { q: 'How does Python manage memory?', a: 'It uses reference counting plus a cyclic garbage collector to free objects that are no longer reachable.' }
    ],
    'OOP': [
      { q: 'Name the four pillars of OOP.', a: 'Encapsulation, abstraction, inheritance and polymorphism.' },
      { q: 'Overloading vs overriding?', a: 'Overloading: same method name with different parameters in one class (compile time). Overriding: a subclass redefines a parent method (runtime).' },
      { q: 'What is an abstract class vs an interface?', a: 'An abstract class can hold state and partial implementation; an interface defines a contract that classes implement, and a class may implement many.' },
      { q: 'What is encapsulation?', a: 'Bundling data with the methods that operate on it and restricting direct access, typically with private fields and getters/setters.' }
    ],
    'DBMS': [
      { q: 'What are ACID properties?', a: 'Atomicity, Consistency, Isolation and Durability — guarantees that make database transactions reliable.' },
      { q: 'Primary key vs unique key?', a: 'A table has one primary key which cannot be NULL; it can have several unique keys, and these may allow a NULL depending on the database.' },
      { q: 'What is normalisation?', a: 'Organising tables to reduce redundancy and update anomalies, e.g. 1NF, 2NF and 3NF.' },
      { q: 'INNER JOIN vs LEFT JOIN?', a: 'INNER JOIN returns only matching rows. LEFT JOIN returns all left rows and matching right rows, with NULLs where there is no match.' }
    ],
    'Data Structures and Algorithms': [
      { q: 'Stack vs queue?', a: 'A stack is LIFO (last in, first out); a queue is FIFO (first in, first out).' },
      { q: 'When would you use a hash map?', a: 'When you need average O(1) lookup, insertion and deletion by key, such as counting frequencies or checking duplicates.' },
      { q: 'What is the time complexity of binary search?', a: 'O(log n), on a sorted array.' },
      { q: 'How do you detect a cycle in a linked list?', a: 'Use Floyd’s tortoise and hare: move two pointers at different speeds; if they meet, there is a cycle.' }
    ],
    'Web Development': [
      { q: 'What is the CSS box model?', a: 'Each element is content plus padding, border and margin. box-sizing: border-box includes padding and border within the width.' },
      { q: 'Difference between let, const and var?', a: 'var is function-scoped and hoisted; let and const are block-scoped. const cannot be reassigned.' },
      { q: 'What is semantic HTML and why does it matter?', a: 'Using elements like <nav> and <article> that describe meaning; it improves accessibility and SEO.' },
      { q: 'What is event bubbling?', a: 'An event fires on the target and then propagates up through its ancestors, so a parent listener can handle child events.' }
    ],
    'HR Interview Questions': [
      { q: 'Tell me about yourself.', a: 'Give a 60–90 second summary: education, key skills and one project, then why you want this role. Avoid reciting your whole résumé.' },
      { q: 'What are your strengths and weaknesses?', a: 'Pick strengths relevant to the role with a brief example. For a weakness, choose a real, minor one and describe what you are doing to improve it.' },
      { q: 'Why should we hire you?', a: 'Connect your skills and projects to the role’s needs, and show eagerness to learn.' },
      { q: 'Where do you see yourself in five years?', a: 'Describe skill growth and increasing responsibility, in a way that fits the company’s direction.' }
    ],
    'Aptitude and Logical Reasoning': [
      { q: 'A train 100 m long passes a pole in 10 s. What is its speed?', a: '100 ÷ 10 = 10 m/s = 36 km/h.' },
      { q: 'What comes next: 3, 6, 11, 18, ?', a: 'Differences are 3, 5, 7, so the next difference is 9 → 27.' },
      { q: 'If 12 workers finish a job in 10 days, how many days will 20 workers take?', a: 'Work = 12 × 10 = 120 worker-days; 120 ÷ 20 = 6 days.' },
      { q: 'A shopkeeper sells at 20% profit on cost ₹500. What is the selling price?', a: '500 × 1.2 = ₹600.' }
    ]
  };

export const MCQS = [
    { cat: 'Programming', q: 'Which keyword is used to inherit a class in Java?', o: ['implements', 'extends', 'inherits', 'super'], a: 1, why: 'A class extends another class; implements is for interfaces.' },
    { cat: 'Programming', q: 'What is the output of print(type([])) in Python?', o: ["<class 'tuple'>", "<class 'list'>", "<class 'dict'>", "<class 'set'>"], a: 1, why: '[] creates a list.' },
    { cat: 'Programming', q: 'Which data structure uses FIFO order?', o: ['Stack', 'Queue', 'Tree', 'Graph'], a: 1, why: 'A queue serves the oldest element first.' },
    { cat: 'Programming', q: 'What is the time complexity of binary search?', o: ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'], a: 2, why: 'Each step halves the search space.' },
    { cat: 'Programming', q: 'Which HTML element is best for the main navigation links?', o: ['<div>', '<nav>', '<section>', '<span>'], a: 1, why: '<nav> is the semantic element for navigation.' },
    { cat: 'Programming', q: 'In JavaScript, which keyword declares a block-scoped constant?', o: ['var', 'let', 'const', 'static'], a: 2, why: 'const is block-scoped and cannot be reassigned.' },
    { cat: 'Databases', q: 'Which SQL clause filters grouped results?', o: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], a: 1, why: 'HAVING filters after GROUP BY; WHERE filters rows before grouping.' },
    { cat: 'Databases', q: 'Which normal form removes transitive dependencies?', o: ['1NF', '2NF', '3NF', 'BCNF only'], a: 2, why: '3NF removes transitive dependencies on the primary key.' },
    { cat: 'Aptitude', q: 'What is 15% of 240?', o: ['32', '34', '36', '38'], a: 2, why: '240 × 0.15 = 36.' },
    { cat: 'Aptitude', q: 'Find the next term: 2, 4, 8, 16, ?', o: ['24', '30', '32', '64'], a: 2, why: 'Each term doubles.' },
    { cat: 'Aptitude', q: 'A can do a job in 12 days and B in 6 days. Together they take:', o: ['3 days', '4 days', '6 days', '9 days'], a: 1, why: '1/12 + 1/6 = 1/4, so 4 days.' },
    { cat: 'Aptitude', q: 'If all roses are flowers and some flowers fade, which must be true?', o: ['All roses fade', 'Some roses fade', 'Roses are flowers', 'No flower is a rose'], a: 2, why: 'Only the first statement is certain.' }
  ];

export const CODING = [
    { id: 'c1', title: 'Sum of an array', diff: 'Easy', fn: 'sumArray', desc: 'Write sumArray(arr) that returns the sum of all numbers in the array. An empty array returns 0.', starter: 'function sumArray(arr) {\n  // your code here\n}', hint: 'Keep a running total and add each element in a loop, or use arr.reduce.', solution: 'function sumArray(arr) {\n  let total = 0;\n  for (const n of arr) total += n;\n  return total;\n}', tests: [[[[1, 2, 3]], 6], [[[]], 0], [[[-2, 5]], 3]] },
    { id: 'c2', title: 'Palindrome check', diff: 'Easy', fn: 'isPalindrome', desc: 'Write isPalindrome(s) that returns true if the string reads the same forwards and backwards, ignoring case.', starter: 'function isPalindrome(s) {\n  // your code here\n}', hint: 'Lower-case the string, reverse it and compare.', solution: 'function isPalindrome(s) {\n  const t = s.toLowerCase();\n  return t === t.split("").reverse().join("");\n}', tests: [[['Level'], true], [['hello'], false], [['a'], true]] },
    { id: 'c3', title: 'Factorial', diff: 'Easy', fn: 'factorial', desc: 'Write factorial(n) that returns n! for n ≥ 0. Remember 0! = 1.', starter: 'function factorial(n) {\n  // your code here\n}', hint: 'Multiply the numbers from 1 to n, or call the function recursively with n − 1.', solution: 'function factorial(n) {\n  return n <= 1 ? 1 : n * factorial(n - 1);\n}', tests: [[[0], 1], [[5], 120], [[7], 5040]] },
    { id: 'c4', title: 'Count vowels', diff: 'Easy', fn: 'countVowels', desc: 'Write countVowels(s) that returns how many vowels (a, e, i, o, u – any case) appear in the string.', starter: 'function countVowels(s) {\n  // your code here\n}', hint: 'Loop through the characters and check whether "aeiou" includes each lower-cased character.', solution: 'function countVowels(s) {\n  let c = 0;\n  for (const ch of s.toLowerCase()) if ("aeiou".includes(ch)) c++;\n  return c;\n}', tests: [[['CareerPrep'], 4], [['rhythm'], 0], [['AEIOU'], 5]] },
    { id: 'c5', title: 'FizzBuzz', diff: 'Medium', fn: 'fizzBuzz', desc: 'Write fizzBuzz(n) that returns an array of strings from 1 to n: "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both, otherwise the number as a string.', starter: 'function fizzBuzz(n) {\n  // your code here\n}', hint: 'Check divisibility by 15 first, then 3, then 5.', solution: 'function fizzBuzz(n) {\n  const out = [];\n  for (let i = 1; i <= n; i++) {\n    out.push(i % 15 === 0 ? "FizzBuzz" : i % 3 === 0 ? "Fizz" : i % 5 === 0 ? "Buzz" : String(i));\n  }\n  return out;\n}', tests: [[[5], ['1', '2', 'Fizz', '4', 'Buzz']], [[15], ['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz']]] },
    { id: 'c6', title: 'Second largest', diff: 'Medium', fn: 'secondLargest', desc: 'Write secondLargest(arr) that returns the second largest distinct number, or null if there is none.', starter: 'function secondLargest(arr) {\n  // your code here\n}', hint: 'Remove duplicates with a Set, sort descending and take index 1.', solution: 'function secondLargest(arr) {\n  const u = [...new Set(arr)].sort((a, b) => b - a);\n  return u.length > 1 ? u[1] : null;\n}', tests: [[[[4, 9, 2, 9]], 4], [[[5, 5]], null], [[[1, 2, 3, 4]], 3]] }
  ];