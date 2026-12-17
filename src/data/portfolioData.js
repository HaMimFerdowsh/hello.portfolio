export const PROFILE = {
  name: 'Md. Ha-Mim Ferdowsh',
  shortName: 'Ha-Mim',
  brand: 'HaMim.Dev',
  role: 'Full Stack Developer & EEE Student at Daffodil International University',
  headline: 'Circuits in class, full stack apps after.',
  intro:
    "I'm an Electrical & Electronic Engineering student at Daffodil International University building full stack web apps. Thinking in both hardware and software helps me build clean APIs and responsive interfaces that hold up.",
  email: 'hamimferdowsh100@gmail.com',
  phone: '+880 1767-447610',
  github: 'https://github.com/HaMimFerdowsh',
  linkedin: 'https://www.linkedin.com/in/ha-mim-ferdowsh/',
  cvUrl: `${import.meta.env.BASE_URL}Md_Ha-Mim_Ferdowsh_CV.pdf`,
  portraitUrl: `${import.meta.env.BASE_URL}images/portrait.jpg`,
  typingLines: [
    '# i build APIs and dashboards',
    '# i connect FastAPI backends to React UIs',
    '# eee student wiring hardware & web logic',
    '# i ship clean databases and REST services',
  ],
};

export const STATS = [
  {
    value: '16+',
    label: 'Technologies',
    sub: 'Backend, frontend & SQL',
  },
  {
    value: '7',
    label: 'Languages reviewed by Bug Hunter',
    sub: null,
  },
  {
    value: '5',
    label: 'AI agents in Factory Brain',
    sub: null,
  },
  {
    value: 'EEE',
    label: 'B.Sc. at Daffodil International University',
    sub: 'In progress · Dhaka',
  },
];

export const PROJECTS = [
  {
    id: 'bug-hunter',
    title: 'Bug Hunter',
    subtitle: 'Bilingual Beginner Code Reviewer',
    summary:
      'Reviews small code snippets for beginners with severity, line number, bilingual (English + Bangla) explanations, suggested fixes and debugging questions.',
    tags: ['FastAPI', 'React', 'Python', 'REST API'],
    screenshot: `${import.meta.env.BASE_URL}images/bug-hunter.png`,
    liveUrl: 'https://bughunter-pi.vercel.app/',
    sources: [
      {
        label: 'Frontend Source',
        url: 'https://github.com/HaMimFerdowsh/Frontend---Bug_Hunter',
      },
      {
        label: 'Backend Source',
        url: 'https://github.com/HaMimFerdowsh/Bug_Hunter_Backend',
      },
    ],
    modal: {
      overview:
        'A beginner-focused code review tool built with a React frontend and stateless FastAPI backend that turns cryptic errors into actionable guidance.',
      highlights: [
        'Rule-based review for Python, JavaScript, TypeScript, Java, C#, Go and C/C++',
        'Diff review comparing code changes (fixed / introduced / unchanged)',
        'Redaction preview showing exactly what would be sent to an AI service',
        'Optional consent-gated AI review via an OpenAI-compatible API',
        'Stateless backend with no database (history stored locally in the browser)',
      ],
      formula: 'score = 100 - 15*errors - 5*warnings - 1*info',
      disclaimer: 'Findings are suggestions, never proof of a bug.',
    },
  },
  {
    id: 'factory-brain',
    title: 'Factory Brain',
    subtitle: 'Explainable Predictive Maintenance',
    summary:
      'Predicts whether a factory machine is likely to fail by analysing live sensor data, with explainable AI agents that diagnose and plan the repair.',
    tags: ['FastAPI', 'LangGraph', 'React', 'Vite', 'RAG', 'WebSocket'],
    screenshot: `${import.meta.env.BASE_URL}images/factory-brain.png`,
    liveUrl: 'https://silver-kitten-ae4724.netlify.app/',
    sources: [
      {
        label: 'Source Code',
        url: 'https://github.com/HaMimFerdowsh/International-Al-Builders-Congress',
      },
    ],
    modal: {
      overview:
        'An industrial flat matte command center for connected factories that monitors live equipment streams, catches failure signals early, and explains every repair recommendation.',
      highlights: [
        'Ingests live sensor streams (SECOM, TURBO, BOSCH)',
        'Detects anomalies, degradation and equipment defects in real time',
        'LangGraph multi-agent pipeline (Monitor, Diagnosis with RAG, Planner, Action, Supervisor) finds root causes from technical manuals, plans responses, generates repair instructions and opens tickets',
        'Every decision includes a full reasoning trace and manual citations',
        'High-risk actions require explicit human-in-the-loop approval',
        'Industrial flat matte dashboard with live WebSocket updates',
      ],
    },
  },
];

export const SKILL_COLUMNS = [
  {
    category: 'Languages',
    items: [
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    items: [
      { name: 'FastAPI', iconKey: 'fastapi' },
      { name: 'SQLAlchemy', iconKey: 'sqlalchemy' },
      { name: 'React', iconKey: 'react' },
      { name: 'Tailwind CSS', iconKey: 'tailwindcss' },
      { name: 'Bootstrap', iconKey: 'bootstrap' },
    ],
  },
  {
    category: 'Technologies',
    items: [
      { name: 'PostgreSQL', iconKey: 'postgresql' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'SQLite', iconKey: 'sqlite' },
      { name: 'REST API', iconKey: 'restapi' },
      { name: 'JWT Authentication', iconKey: 'jwt' },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'GitHub Pages', iconKey: 'github' },
    ],
  },
];
