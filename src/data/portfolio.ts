export type AppId =
  | 'about'
  | 'skills'
  | 'projects'
  | 'education'
  | 'contact'
  | 'resume'

export type SocialLinkId = 'github' | 'linkedin' | 'email'

export interface SocialLink {
  id: SocialLinkId
  label: string
  href: string
}

export interface PortfolioProfile {
  name: string
  initials: string
  subtitle: string
  email: string
  phone: string
  github: string
  githubUsername: string
  linkedin: string
  location: string
  contactSubtitle: string
  objective: string
  softSkills: string[]
  hero: {
    greeting: string
    roles: string[]
    bio: string
  }
  stickyNoteDefault: string
  resumeUrl: string
  resumeFilename: string
  links: SocialLink[]
}

export interface EducationEntry {
  degree: string
  institution: string
  location: string
  graduationYear: number
  cgpa: string
}

export type SkillCategoryId =
  | 'languages'
  | 'databases'
  | 'web-backend'
  | 'concepts'
  | 'tools'

export type SkillIconName = 'Code2' | 'Database' | 'Server' | 'Cpu' | 'Wrench'

export interface SkillCategory {
  id: SkillCategoryId
  label: string
  filterLabel: string
  iconName: SkillIconName
  items: string[]
}

export interface ProjectItem {
  id: string
  shortName: string
  title: string
  tagline: string
  stack: string[]
  bullets: string[]
  githubUrl: string | null
  liveUrl: string | null
  liveNote: string | null
  screenshots: string[]
}

export interface PortfolioData {
  profile: PortfolioProfile
  education: EducationEntry[]
  skills: SkillCategory[]
  currentlyBuilding: string[]
  projects: ProjectItem[]
}

export const portfolio: PortfolioData = {
  profile: {
    name: 'Aditya Karhale',
    initials: 'A',
    subtitle: 'Software Engineer (Trainee) | Computer Science Student',
    email: 'aditya.jnec@gmail.com',
    phone: '+91 8080514072',
    github: 'https://github.com/AdityaKarhale',
    githubUsername: 'AdityaKarhale',
    linkedin: 'https://www.linkedin.com/in/aditya-karhale-9992b7292',
    location: 'Chhatrapati Sambhajinagar, Maharashtra',
    contactSubtitle: 'Open to Software Engineer / Trainee opportunities.',
    objective:
      'Detail-oriented Computer Science student with practical experience building scalable backend architectures, managing relational databases, and debugging complex application workflows. Seeking a Software Engineer / Trainee role to apply strong analytical problem-solving to design efficient server-side systems, maintain code quality, and adapt quickly across modern engineering stacks.',
    softSkills: [
      'Effective team communication and clear, concise reporting',
      'Strong adherence to timelines and structured problem-solving',
      'Quick learner, comfortable picking up new tools, frameworks, and client-specific requirements',
      'Works efficiently under clear guidance and cross-functional leadership',
    ],
    hero: {
      greeting: "Hi, I'm",
      roles: [
        'Software Engineer Trainee',
        'Backend & Database Developer',
        'Full-Stack Builder',
      ],
      bio: 'Computer Science student building scalable backend systems and reliable relational databases.',
    },
    stickyNoteDefault: 'Double-click to edit. Welcome to my portfolio!',
    resumeUrl: '/Aditya_Karhale_Resume.pdf',
    resumeFilename: 'Aditya_Karhale_Resume.pdf',
    links: [
      {
        id: 'github',
        label: 'GitHub',
        href: 'https://github.com/AdityaKarhale',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/aditya-karhale-9992b7292',
      },
      {
        id: 'email',
        label: 'Email',
        href: 'mailto:aditya.jnec@gmail.com',
      },
    ],
  },

  education: [
    {
      degree: 'B.Tech, Computer Science and Engineering',
      institution: 'JNEC, MGM University',
      location: 'Chhatrapati Sambhajinagar',
      graduationYear: 2027,
      cgpa: '7.67',
    },
  ],

  skills: [
    {
      id: 'languages',
      label: 'Languages',
      filterLabel: 'Languages',
      iconName: 'Code2',
      items: ['C', 'C++', 'C#', 'Java (Core)', 'Python', 'SQL'],
    },
    {
      id: 'databases',
      label: 'Databases',
      filterLabel: 'Databases',
      iconName: 'Database',
      items: ['MySQL', 'SQLite', 'MongoDB'],
    },
    {
      id: 'web-backend',
      label: 'Web & Backend',
      filterLabel: 'Web & Backend',
      iconName: 'Server',
      items: [
        'Node.js',
        'Express.js',
        'React.js',
        'Servlets',
        'JDBC',
        '.NET',
        'WebSockets',
        'REST APIs',
        'PWA',
      ],
    },
    {
      id: 'concepts',
      label: 'Concepts',
      filterLabel: 'Concepts',
      iconName: 'Cpu',
      items: [
        'Object-Oriented Programming',
        'DBMS',
        'File Handling',
        'CRUD Operations',
      ],
    },
    {
      id: 'tools',
      label: 'Tools & OS',
      filterLabel: 'Tools',
      iconName: 'Wrench',
      items: ['Git/GitHub', 'MS Office', 'Windows', 'Linux (basic)'],
    },
  ],

  currentlyBuilding: [
    'Advanced SQL & Query Optimization',
    'SSRS (SQL Server Reporting Services)',
    'Crystal Reports',
    'Unit Testing (JUnit)',
  ],

  projects: [
    {
      id: 'online-bookstore',
      shortName: 'Online Bookstore',
      title: 'Online Bookstore & Order Management System',
      tagline:
        'Multi-user bookstore web app with catalog browsing, order tracking, and MySQL/JDBC persistence.',
      stack: ['Java', 'Servlets', 'JDBC', 'MySQL'],
      bullets: [
        'Built a multi-user web application for browsing a book catalog, placing orders, and tracking order status end to end.',
        'Designed a relational MySQL schema and wrote JDBC-based queries to handle inventory, orders, and user data with consistent state.',
        'Implemented Servlet-based request handling to separate business logic from presentation, mirroring standard enterprise application structure.',
      ],
      // TODO: paste the GitHub repo URL here
      githubUrl: null,
      // TODO: paste the live demo URL here
      liveUrl: null,
      liveNote: null,
      // TODO: add screenshot paths, e.g. '/projects/online-bookstore/1.png' (files go in public/projects/online-bookstore/)
      screenshots: [],
    },
    {
      id: 'weshare',
      shortName: 'WeShare',
      title: 'WeShare - Campus Lend/Sell Platform',
      tagline:
        'Full-stack MERN campus marketplace for students to lend, share, or sell items with in-app messaging.',
      stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      bullets: [
        'Built a full-stack MERN marketplace for students to lend, share, or sell campus items (books, drafters, stationery) to each other.',
        'Implemented user authentication, listing creation/browsing, and category-based search so students could quickly find relevant items.',
        'Added in-app messaging and transaction tracking so users could coordinate and complete a full lend/sell exchange end to end.',
        'Designed the MongoDB schema for users, listings, and conversations, exposed via REST APIs with Express/Node for the React front end.',
      ],
      // TODO: paste the GitHub repo URL here
      githubUrl: null,
      // TODO: paste the live demo URL here
      liveUrl: null,
      liveNote: null,
      // TODO: add screenshot paths, e.g. '/projects/weshare/1.png' (files go in public/projects/weshare/)
      screenshots: [],
    },
    {
      id: 'library-management',
      shortName: 'Library Management',
      title: 'Library Management System',
      tagline:
        'Library management system built first in C++ with file handling and evolved to Python, SQLite, and Tkinter.',
      stack: ['C++ (file handling)', 'Python', 'SQLite', 'Tkinter'],
      bullets: [
        'Built two iterations of a library system: an initial C++ console version using file handling and class-based modular design, followed by a Python/SQLite version with CRUD operations and a Tkinter GUI.',
        'Maintained relational data integrity across book and student records while moving from flat-file storage to a proper database backend.',
      ],
      // TODO: paste the GitHub repo URL here
      githubUrl: null,
      // TODO: paste the live demo URL here
      liveUrl: null,
      liveNote: 'Desktop application (C++ console / Python Tkinter GUI)',
      // TODO: add screenshot paths, e.g. '/projects/library-management/1.png' (files go in public/projects/library-management/)
      screenshots: [],
    },
    {
      id: 'media-remote-controller',
      shortName: 'Media Remote Controller',
      title: 'Cross-Platform Media Remote Controller',
      tagline:
        'Real-time playback and volume remote controller for Windows media apps via WebSockets and a PWA.',
      stack: ['C#/.NET', 'WebSockets', 'PWA'],
      bullets: [
        'Built a cross-platform remote controller enabling real-time playback and volume control of any Windows media app from a mobile device.',
        'Used WebSockets for low-latency, real-time communication between the mobile client and the Windows host application.',
        'Integrated native Android notifications via the Media Session API and packaged the mobile client as a PWA for cross-device use.',
      ],
      // TODO: paste the GitHub repo URL here
      githubUrl: null,
      // TODO: paste the live demo URL here
      liveUrl: null,
      liveNote: 'Requires Windows host application on local network',
      // TODO: add screenshot paths, e.g. '/projects/media-remote-controller/1.png' (files go in public/projects/media-remote-controller/)
      screenshots: [],
    },
  ],
}

export const PROJECT_SHORTCUTS = portfolio.projects.map(({ id, shortName }) => ({
  id,
  shortName,
}))

export const TOP_BAR_APPS: { id: AppId; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
  { id: 'resume', label: 'Resume' },
]

export const MOBILE_DOCK_APP_IDS: AppId[] = ['projects', 'about', 'contact', 'resume']
