const COURSES = [
  {
    id: 1,
    category: 'web',
    title: 'Full-Stack Web Development',
    instructor: 'Sarah Chen',
    duration: '42 hrs',
    lessons: 96,
    level: 'Beginner',
    rating: 4.9,
    students: 12400,
    progress: 72,
    emoji: '🌐',
    color: '#DBEAFE',
    badge: 'Bestseller',
    enrolled: true,
  },
  {
    id: 2,
    category: 'data',
    title: 'Data Science with Python',
    instructor: 'Dr. Raj Patel',
    duration: '38 hrs',
    lessons: 84,
    level: 'Intermediate',
    rating: 4.8,
    students: 9800,
    progress: 30,
    emoji: '📊',
    color: '#DCFCE7',
    badge: 'New',
    enrolled: true,
  },
  {
    id: 3,
    category: 'design',
    title: 'UI/UX Design Mastery',
    instructor: 'Mia Tanaka',
    duration: '28 hrs',
    lessons: 62,
    level: 'Beginner',
    rating: 4.7,
    students: 7200,
    progress: 0,
    emoji: '🎨',
    color: '#FEF9C3',
    badge: null,
    enrolled: false,
  },
  {
    id: 4,
    category: 'ai',
    title: 'Machine Learning A-Z',
    instructor: 'Prof. Alex Müller',
    duration: '55 hrs',
    lessons: 120,
    level: 'Advanced',
    rating: 4.9,
    students: 21000,
    progress: 0,
    emoji: '🤖',
    color: '#FCE7F3',
    badge: 'Trending',
    enrolled: false,
  },
  {
    id: 5,
    category: 'mobile',
    title: 'Flutter Mobile App Dev',
    instructor: 'Priya Sharma',
    duration: '30 hrs',
    lessons: 70,
    level: 'Intermediate',
    rating: 4.6,
    students: 5500,
    progress: 0,
    emoji: '📱',
    color: '#F3E8FF',
    badge: null,
    enrolled: false,
  },
  {
    id: 6,
    category: 'web',
    title: 'Advanced React & Next.js',
    instructor: 'Jake Morrison',
    duration: '24 hrs',
    lessons: 58,
    level: 'Advanced',
    rating: 4.8,
    students: 8100,
    progress: 100,
    emoji: '⚛️',
    color: '#E0F2FE',
    badge: 'Completed',
    enrolled: true,
  },
];

const CURRICULUM = [
  {
    module: 'Module 1: Foundations',
    lessons: [
      { title: 'HTML & CSS Basics',   dur: '12 min', done: true  },
      { title: 'Flexbox & Grid',      dur: '18 min', done: true  },
      { title: 'Responsive Design',   dur: '22 min', done: true  },
    ]
  },
  {
    module: 'Module 2: JavaScript',
    lessons: [
      { title: 'ES6+ Features',       dur: '25 min', done: true  },
      { title: 'Async / Promises',    dur: '20 min', done: true  },
      { title: 'DOM Manipulation',    dur: '15 min', done: false },
    ]
  },
  {
    module: 'Module 3: React Fundamentals',
    lessons: [
      { title: 'React Components',    dur: '16 min', done: false },
      { title: 'Props & State',       dur: '20 min', done: false },
      { title: 'Lifecycle Methods',   dur: '14 min', done: false },
      { title: 'useState & useEffect',dur: '18 min', done: false, active: true },
    ]
  },
  {
    module: 'Module 4: Backend & Node.js',
    lessons: [
      { title: 'Node.js Intro',       dur: '22 min', done: false },
      { title: 'Express.js',          dur: '28 min', done: false },
      { title: 'REST APIs',           dur: '30 min', done: false },
    ]
  },
];

const COMMENTS = [
  {
    initials: 'RK',
    name: 'Rahul Kumar',
    text: 'Great explanation of useEffect cleanup! Finally clicked for me.',
    time: '2 hours ago'
  },
  {
    initials: 'PS',
    name: 'Priya Singh',
    text: 'Could you do a video specifically on custom hooks next?',
    time: '5 hours ago'
  },
  {
    initials: 'JM',
    name: 'James Miller',
    text: 'The dependency array section was super clear. Thanks!',
    time: '1 day ago'
  },
];

const ACTIVITY = [60, 40, 90, 30, 75, 50, 85];