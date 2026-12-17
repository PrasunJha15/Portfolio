export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: 'Freelance' | 'Team Project' | 'Hackathon';
  year: string;
  status: 'Active Build' | 'Completed' | 'Hackathon PS';
  stack: string[];
  summary: string;
  accent: string;
  visualType: 'psychologist' | 'perfume' | 'expense' | 'bhusetu' | 'matlab';
  caseStudy: {
    role: string;
    team: string;
    overview: string;
    problem: string;
    process: string[];
    solution: string[];
    deliverables: string[];
  };
}

export interface ExperienceItem {
  number: string;
  role: string;
  organization: string;
  period: string;
  type: 'Internship' | 'Leadership';
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  detail: string;
}

export interface SkillItem {
  name: string;
  subtitle: string;
  category: 'Languages' | 'Web & Frameworks' | 'Databases & Cloud' | 'Tools & Core CS';
  shortMark: string;
  accentBg: string;
  accentText: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  detail?: string;
}

export const PROFILE = {
  name: 'Prasun Jha',
  firstName: 'Prasun',
  lastName: 'Jha',
  wordmark: 'prasunjha',
  roleLineTop: 'FULL STACK',
  roleLineBottom: 'ENGINEER.',
  shortTitle: 'B.E. CSE · 5th Semester · Chandigarh University',
  location: 'Chandigarh, Punjab, India',
  availability: 'Open to Software & Full-Stack Internships',
  email: 'prasoonjha15@gmail.com',
  phone: '+91 9424313467',
  phoneHref: 'tel:+919424313467',
  resumeUrl: '/Prasun_Jha_Resume.pdf',
  resumeFileName: 'Prasun_Jha_Resume.pdf',
  summary:
    'Third-year B.E. Computer Science & Engineering student (5th semester) at Chandigarh University building full-stack React, Node.js, and Supabase web applications through real client freelance projects and team builds, backed by Java, Python, DSA, and Operating Systems fundamentals.',
  cardBio:
    'Third-year CSE engineer shipping React, Node.js & Supabase apps and leading SIH 2026 builds.',
};

export const STATS = [
  { value: '+05', labelTop: 'PROJECTS &', labelBottom: 'CLIENT BUILDS' },
  { value: '24', labelTop: 'RESOURCE', labelBottom: 'SECTIONS DESIGNED' },
  { value: '06', labelTop: 'MEMBER SIH', labelBottom: 'TEAM LED' },
  { value: '07', labelTop: 'VERIFIED', labelBottom: 'CERTIFICATIONS' },
];

export const BENTO_PILLARS = [
  {
    title: 'FULL-STACK WEB, REACT & SUPABASE',
    description: 'React, Vite, TypeScript, Node.js, Express, MongoDB & PostgreSQL schemas built for production.',
    theme: 'orange' as const,
    targetSection: '#work',
  },
  {
    title: 'UI/UX SYSTEMS, GIS & IMAGE PROCESSING',
    description: 'Design systems, client resource architecture, BhuSetu DPI leadership & MATLAB algorithms.',
    theme: 'lime' as const,
    targetSection: '#experience',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'counselling-psychologist',
    number: '01',
    title: 'Professional Website for a Counselling Psychologist',
    shortTitle: 'Counselling Psychologist Platform',
    subtitle: 'Freelance Client Build · 24-Section Resource Architecture & Supabase',
    category: 'Freelance',
    year: '2026',
    status: 'Active Build',
    stack: ['React', 'Vite', 'TypeScript', 'Supabase', 'Vercel', 'Paytm'],
    summary:
      'Building a full-stack web platform for a real counselling psychologist client — combining a custom design system, Supabase schema, admin panel specification, SEO landing strategy, planned Paytm integration, and a 24-section resource library.',
    accent: '#F46C38',
    visualType: 'psychologist',
    caseStudy: {
      role: 'Lead Full-Stack Developer & Designer (Freelance)',
      team: 'Solo client engagement',
      overview:
        'End-to-end digital presence and client platform for an independent counselling psychologist, engineered with React, Vite, TypeScript, Supabase (PostgreSQL), and Vercel.',
      problem:
        'The practitioner needed a calm, credible web experience capable of converting organic visitors into booked consultations while organizing extensive psychoeducational content and preparing for domestic payments and self-serve administration.',
      process: [
        'Mapped information architecture into a structured 24-section resource library so visitors can browse topics cleanly.',
        'Designed a relational Supabase (PostgreSQL) schema and detailed admin panel specification for managing sessions and resources.',
        'Formulated an SEO landing-page strategy and cohesive component design system tailored to clinical trust and readability.',
      ],
      solution: [
        'Implemented the React + Vite + TypeScript frontend deployed on Vercel for fast edge delivery.',
        'Architected Supabase backend tables and admin workflows alongside a planned Paytm payment gateway integration path.',
      ],
      deliverables: [
        'React + TypeScript frontend & design system',
        'Supabase PostgreSQL schema & admin panel spec',
        '24-section structured resource library & SEO landing strategy',
        'Planned Paytm payment gateway integration architecture',
      ],
    },
  },
  {
    id: 'perfume-brand',
    number: '02',
    title: 'Perfume Brand Website',
    shortTitle: 'Perfume Brand Storefront',
    subtitle: 'Freelance · Low-Cost Vercel, Supabase & Resend Architecture',
    category: 'Freelance',
    year: '2026',
    status: 'Active Build',
    stack: ['Vercel', 'Supabase', 'Resend', 'React'],
    summary:
      'Developing a dedicated brand website for a fragrance client on a Vercel, Supabase, and Resend email stack — intentionally engineered to keep recurring infrastructure costs minimal.',
    accent: '#18181B',
    visualType: 'perfume',
    caseStudy: {
      role: 'Full-Stack Web Developer (Freelance)',
      team: 'Solo client engagement',
      overview:
        'A lean, brand-forward fragrance storefront and inquiry experience built on Vercel, Supabase, and Resend transactional email.',
      problem:
        'Early-stage D2C fragrance brands often overpay for bloated commerce SaaS tiers before validating product-market demand, eating into margins.',
      process: [
        'Evaluated lightweight hosting, database, and email combinations to minimize fixed monthly burn.',
        'Paired Vercel frontend hosting with Supabase data persistence and Resend for reliable order/inquiry emails.',
      ],
      solution: [
        'Delivered a clean editorial brand showcase backed by serverless triggers and cost-optimized Resend email workflows.',
      ],
      deliverables: [
        'Cost-optimized Vercel + Supabase architecture',
        'Resend transactional email integration',
        'Editorial product showcase UI',
      ],
    },
  },
  {
    id: 'expense-tracker',
    number: '03',
    title: 'ExpenseTracker — MERN Stack',
    shortTitle: 'ExpenseTracker (MERN)',
    subtitle: 'Team of 3 · Full-Stack Ledger & IEEE Technical Paper',
    category: 'Team Project',
    year: '2026',
    status: 'Completed',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'REST APIs'],
    summary:
      'Built a full-stack personal expense tracking application with MongoDB, Express.js, React, and Node.js, and authored the accompanying IEEE-format project report documenting system design and implementation.',
    accent: '#16A34A',
    visualType: 'expense',
    caseStudy: {
      role: 'Full-Stack Developer & Technical Author',
      team: 'Team of 3',
      overview:
        'A MERN-stack expense tracking application enabling structured income/expense recording, category breakdown, and persistent ledger management.',
      problem:
        'Users need fast, low-friction logging of daily transactions with clear visibility into spending categories without spreadsheet overhead.',
      process: [
        'Collaborated in a 3-member engineering team to define REST API contracts between Express.js and the React client.',
        'Modeled MongoDB collections for transactions and category summaries.',
        'Authored the IEEE-format project report covering architecture, methodology, and implementation details.',
      ],
      solution: [
        'Shipped a responsive React dashboard backed by Node.js/Express REST endpoints and MongoDB persistence.',
      ],
      deliverables: [
        'Full-stack MERN web application',
        'RESTful Express.js API & MongoDB models',
        'IEEE-format engineering project report',
      ],
    },
  },
  {
    id: 'bhusetu-sih',
    number: '04',
    title: 'BhuSetu — GIS Land Governance DPI',
    shortTitle: 'BhuSetu (SIH 2026 PS 26014)',
    subtitle: 'Smart India Hackathon 2026 · Team Leader (6 Members, Team GLCS)',
    category: 'Hackathon',
    year: '2026',
    status: 'Hackathon PS',
    stack: ['GIS Systems', 'Digital Public Infrastructure', 'System Architecture'],
    summary:
      'Led a 6-member team (Team GLCS) for Smart India Hackathon 2026 Problem Statement 26014: designing an integrated GIS-based Digital Public Infrastructure for transparent Land Governance.',
    accent: '#2563EB',
    visualType: 'bhusetu',
    caseStudy: {
      role: 'Team Leader — Team GLCS',
      team: '6 Members (Smart India Hackathon 2026)',
      overview:
        'Led architecture and coordination for PS 26014 (BhuSetu), an integrated GIS-based Digital Public Infrastructure concept for modern Land Governance.',
      problem:
        'Fragmented land records and disconnected spatial boundary registries create friction, disputes, and opacity for citizens and administrators.',
      process: [
        'Coordinated a 6-person multidisciplinary team across spatial data modeling, citizen-facing UX, and DPI integration.',
        'Defined system boundaries linking GIS parcel layers with verifiable digital public infrastructure workflows.',
      ],
      solution: [
        'Formulated the end-to-end BhuSetu blueprint combining geospatial visualization with structured governance workflows.',
      ],
      deliverables: [
        'PS 26014 Digital Public Infrastructure architecture',
        '6-member cross-functional team leadership',
        'GIS land governance workflow design',
      ],
    },
  },
  {
    id: 'matlab-upscaling',
    number: '05',
    title: 'Image Upscaling using MATLAB',
    shortTitle: 'Image Upscaling (MATLAB)',
    subtitle: 'Team of 3 · Fundamentals of Image Processing',
    category: 'Team Project',
    year: '2026',
    status: 'Completed',
    stack: ['MATLAB', 'Image Processing', 'Technical Reporting'],
    summary:
      'Implemented image upscaling techniques in MATLAB as part of a 3-member Fundamentals of Image Processing team, systematically documenting methodology and experimental results.',
    accent: '#D97706',
    visualType: 'matlab',
    caseStudy: {
      role: 'Developer & Co-Author',
      team: 'Team of 3',
      overview:
        'Comparative implementation of spatial image upscaling techniques in MATLAB for Fundamentals of Image Processing.',
      problem:
        'Enlarging low-resolution digital imagery introduces aliasing, blurring, and edge artifacts depending on the interpolation strategy.',
      process: [
        'Implemented image upscaling routines in MATLAB and evaluated visual fidelity across test samples.',
        'Compiled experimental methodology, observations, and visual outputs into a formal project report.',
      ],
      solution: [
        'Produced reproducible MATLAB upscaling scripts paired with structured analytical documentation.',
      ],
      deliverables: [
        'MATLAB image upscaling implementation',
        'Methodology & comparative results report',
      ],
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    number: '01',
    role: 'UI/UX Intern',
    organization: 'Ghaaspaat Farms Pvt. Ltd. (Tech & IT Department)',
    period: 'Jun 2026 – Jul 2026',
    type: 'Internship',
    summary:
      'Completed a one-month internship contributing directly to UI/UX design initiatives within the Tech & IT team.',
    highlights: [
      'Collaborated with the Tech & IT department on interface design workflows and user-facing product screens.',
      'Applied structured layout systems and usability-focused design thinking to live internal requirements.',
    ],
  },
  {
    number: '02',
    role: 'Team Leader — Team GLCS',
    organization: 'Smart India Hackathon 2026 (PS 26014 · BhuSetu)',
    period: '2026',
    type: 'Leadership',
    summary:
      'Led a 6-member engineering team tackling Problem Statement 26014: an integrated GIS-based Digital Public Infrastructure for Land Governance (BhuSetu).',
    highlights: [
      'Directed technical scoping, task delegation, and integration across a 6-member team.',
      'Architected a unified GIS-enabled Digital Public Infrastructure workflow for land governance.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Chandigarh University, Punjab',
    degree: 'Bachelor of Engineering — Computer Science & Engineering',
    period: '2024 – 2028',
    detail: 'Currently in 5th Semester · Core coursework in DSA, OOP, OS, DBMS & Computer Networks',
  },
  {
    institution: 'Royal HR Secondary School, Jabalpur',
    degree: 'Class XII (PCM), CBSE',
    period: '2023',
    detail: 'Physics, Chemistry & Mathematics track',
  },
  {
    institution: 'Little World School, Jabalpur',
    degree: 'Class X, CBSE',
    period: '2021',
    detail: '90.4% aggregate',
  },
];

export const SKILLS: SkillItem[] = [
  { name: 'React', subtitle: 'Frontend UI Library', category: 'Web & Frameworks', shortMark: 'Re', accentBg: '#0EA5E9', accentText: '#FFFFFF' },
  { name: 'TypeScript', subtitle: 'Typed JavaScript', category: 'Languages', shortMark: 'TS', accentBg: '#2563EB', accentText: '#FFFFFF' },
  { name: 'Node.js & Express', subtitle: 'Backend & REST APIs', category: 'Web & Frameworks', shortMark: 'Nd', accentBg: '#16A34A', accentText: '#FFFFFF' },
  { name: 'Supabase', subtitle: 'PostgreSQL & Auth', category: 'Databases & Cloud', shortMark: 'Sb', accentBg: '#10B981', accentText: '#FFFFFF' },
  { name: 'MongoDB', subtitle: 'NoSQL Database', category: 'Databases & Cloud', shortMark: 'Mg', accentBg: '#15803D', accentText: '#FFFFFF' },
  { name: 'Vercel', subtitle: 'Edge Deployment', category: 'Databases & Cloud', shortMark: '▲', accentBg: '#111111', accentText: '#FFFFFF' },
  { name: 'Vite', subtitle: 'Build Tooling', category: 'Web & Frameworks', shortMark: 'Vt', accentBg: '#D97706', accentText: '#FFFFFF' },
  { name: 'Java', subtitle: 'OOP & Core CS', category: 'Languages', shortMark: 'Jv', accentBg: '#EA580C', accentText: '#FFFFFF' },
  { name: 'Python', subtitle: 'Scripting & Data', category: 'Languages', shortMark: 'Py', accentBg: '#CA8A04', accentText: '#FFFFFF' },
  { name: 'JavaScript', subtitle: 'ES2022+ Web', category: 'Languages', shortMark: 'JS', accentBg: '#FACC15', accentText: '#111111' },
  { name: 'HTML5 & CSS3', subtitle: 'Semantic Markup & Layout', category: 'Languages', shortMark: '<>', accentBg: '#F46C38', accentText: '#FFFFFF' },
  { name: 'MERN Stack', subtitle: 'End-to-End Web Apps', category: 'Web & Frameworks', shortMark: 'MN', accentBg: '#0F172A', accentText: '#C5FF41' },
  { name: 'Git & GitHub', subtitle: 'Version Control', category: 'Tools & Core CS', shortMark: 'Gt', accentBg: '#DC2626', accentText: '#FFFFFF' },
  { name: 'MATLAB', subtitle: 'Image Processing', category: 'Tools & Core CS', shortMark: 'ML', accentBg: '#D97706', accentText: '#FFFFFF' },
  { name: 'IBM SPSS', subtitle: 'Statistical Analysis', category: 'Tools & Core CS', shortMark: 'SP', accentBg: '#1D4ED8', accentText: '#FFFFFF' },
  { name: 'DSA, OS & DBMS', subtitle: 'Core CS & Networks', category: 'Tools & Core CS', shortMark: 'CS', accentBg: '#334155', accentText: '#FFFFFF' },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Java Programming for Beginners', issuer: 'IBM (Coursera)', date: 'Apr 2026' },
  { title: 'Object-Oriented Programming and Functions', issuer: 'Packt (Coursera)', date: 'Apr 2026' },
  { title: 'Operating Systems and You: Becoming a Power User', issuer: 'Google (Coursera)', date: 'Mar 2026' },
  { title: 'Introduction to Software Engineering', issuer: 'IBM (Coursera)', date: 'Feb 2026' },
  {
    title: 'Become a Full-Stack Web Developer & Programmer: Foundations',
    issuer: 'LinkedIn Learning',
    date: 'Feb 2026',
    detail: '105 hrs + 32 hrs',
  },
  { title: 'Python for Data Science, AI & Development', issuer: 'IBM (Coursera)', date: 'Sep 2024' },
  { title: 'IoT Devices', issuer: 'University of Illinois Urbana-Champaign (Coursera)', date: 'Sep 2024' },
];
