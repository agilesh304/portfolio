export interface JourneyMilestone {
  id: string;
  date: string;
  title: string;
  organization: string;
  description: string;
  flagship?: boolean;
  badge?: {
    label: string;
    tone: 'gold' | 'ink';
  };
}

export interface CertificationItem {
  id: string;
  title: string;
  credential: string;
  issuer: string;
}

export interface StackCategory {
  label: string;
  items: {
    name: string;
    core?: boolean;
  }[];
}

export interface CodingProfileLink {
  label: string;
  href: string;
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'uip-17',
    date: '2026',
    title: 'Shortlisted — Unisys Innovation Program (UIP 17)',
    organization: 'National-level innovation challenge',
    description: 'Selected among national-level innovation challenge teams.',
    flagship: true,
    badge: {
      label: 'NATIONAL SHORTLIST',
      tone: 'gold',
    },
  },
  {
    id: 'scimit-26',
    date: 'FEB 2026',
    title: "SCIMIT '26 — 16th Project EXPO",
    organization: 'Manakula Vinayagar Institute of Technology, Puducherry',
    description:
      'Demonstrated Automated Students Coding Activity Tracker (National Science Day Celebration, 28 Feb 2026).',
  },
  {
    id: 'ai-ignite',
    date: 'JAN 2026',
    title: 'AI IGNITE — 36-Hour National Hackathon',
    organization: 'Sri Manakula Vinayagar Engineering College (SMVEC), Puducherry',
    description: 'Theme: "Research to Real-World Impact!" (23–24 Jan 2026).',
  },
  {
    id: 'technovation-2k25',
    date: 'SEP 2025',
    title: 'Technovation 2K25 — Consolidated Prize',
    organization: 'Mailam Engineering College',
    description: 'Paper Presentation at National Level Technical Fest (27 Sep 2025).',
    badge: {
      label: 'AWARD',
      tone: 'ink',
    },
  },
  {
    id: 'btech-aiml',
    date: '2023 – 2027',
    title: 'B.Tech AI & Machine Learning · ByteBreakers Lead',
    organization: 'MVIT, Puducherry · 8.86 CGPA (up to 6th Semester)',
    description: 'Leading student-built campus software initiatives.',
    flagship: true,
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-ml',
    title: 'AWS Academy Graduate',
    credential: 'Machine Learning Foundations',
    issuer: 'Amazon Web Services',
  },
  {
    id: 'hackerrank-py',
    title: 'Python (Basic) Certificate',
    credential: 'Verified Skill Assessment',
    issuer: 'HackerRank',
  },
];

export const TECH_STACK: StackCategory[] = [
  {
    label: 'LANGUAGES',
    items: [
      { name: 'Python', core: true },
      { name: 'TypeScript', core: true },
      { name: 'SQL', core: true },
      { name: 'Java (Learning)' },
    ],
  },
  {
    label: 'ML & DATA',
    items: [
      { name: 'Scikit-learn', core: true },
      { name: 'Pandas', core: true },
      { name: 'NumPy', core: true },
      { name: 'Random Forest' },
      { name: 'Data Preprocessing' },
      { name: 'Model Evaluation' },
      { name: 'PySpark (Fundamentals)' },
    ],
  },
  {
    label: 'WEB, 3D & EDGE',
    items: [
      { name: 'React', core: true },
      { name: 'FastAPI', core: true },
      { name: 'Three.js', core: true },
      { name: 'Tailwind CSS' },
      { name: 'Cloudflare Pages / Durable Objects' },
      { name: 'PWA' },
      { name: 'REST APIs' },
      { name: 'HTML / CSS' },
    ],
  },
  {
    label: 'DATABASES',
    items: [
      { name: 'Supabase', core: true },
      { name: 'Firebase / Firestore' },
      { name: 'MySQL' },
    ],
  },
  {
    label: 'TOOLS & WORKFLOW',
    items: [
      { name: 'Git', core: true },
      { name: 'GitHub', core: true },
      { name: 'VS Code' },
      { name: 'Jupyter Notebook' },
      { name: 'Cursor' },
      { name: 'Antigravity IDE' },
    ],
  },
];

export const CODING_PROFILES: CodingProfileLink[] = [
  { label: 'GitHub', href: 'https://github.com/agilesh304' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/agilesh-s-252b5a290' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/agilesh304/' },
  { label: 'CodeChef', href: 'https://www.codechef.com/users/agilesh304' },
  { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/agilesh304' },
];
