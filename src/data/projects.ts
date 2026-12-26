export type DepartmentFilter = 'All' | 'AI & ML' | 'CSE' | 'IT';

export interface LeaderboardEntry {
  id: string;
  initials: string;
  handle: string;
  department: Exclude<DepartmentFilter, 'All'>;
  solved: number;
  score: number;
  weeklyStreak: number;
}

export interface CafeMenuItem {
  id: string;
  name: string;
  tag: string;
  price: number;
}

export interface ArchitectureNode {
  step: string;
  title: string;
  detail: string;
}

export type CaseStudyId = 'mvit-world' | 'mvit-code' | 'nfc-menu' | 'upi-intelligence';

export interface CaseStudyContent {
  id: CaseStudyId;
  eyebrow: string;
  title: string;
  subtitle: string;
  role: string;
  /** Heading over `role`. Defaults to ROLE. */
  roleLabel?: string;
  timeline: string;
  overview: string;
  problemStatement: string;
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  evolutionTitle: string;
  evolutionPoints: string[];
  honestScope: string;
  links: {
    label: string;
    href: string;
    primary?: boolean;
  }[];
}

export const WORLD_FEATURES: string[] = [
  'Procedural 3D campus, from the Main Block to the Sports Ground',
  'One shared campus room, designed for about 50 players',
  'Ground League in 4v4, 2v2 and 1v1, plus Pen Fight and Bench Dodge',
  'Touch controls, multi-mood soundtrack, installable on phones',
];

export const WORLD_STACK: string[] = [
  'Three.js',
  'React',
  'TypeScript',
  'Vite',
  'Durable Objects',
  'PeerJS',
  'Supabase',
];

export const MVIT_FEATURES: string[] = [
  'Reads LeetCode, SkillRack, CodeChef, HackerRank and GitHub',
  'A robot that gains a part at 100, 300, 500, 800 and 1,000 solved',
  'Student and department rankings, with profile search',
];

/** Read from the public ranks page. Update the date with the numbers. */
export const MVIT_FACTS = {
  asOf: '26 Dec 2026',
  items: [
    { value: '74', label: 'students ranked' },
    { value: '13', label: 'departments' },
    { value: '38,754', label: 'problems solved' },
  ],
};

export const MVIT_STACK: string[] = ['React', 'Python', 'FastAPI', 'Supabase'];

export const LEADERBOARD_SAMPLE_DATA: LeaderboardEntry[] = [
  // AI & ML
  {
    id: 'aiml-1',
    initials: 'AS',
    handle: 'agilesh_aiml',
    department: 'AI & ML',
    solved: 284,
    score: 1420,
    weeklyStreak: 19,
  },
  {
    id: 'aiml-2',
    initials: 'KR',
    handle: 'karthik_ml27',
    department: 'AI & ML',
    solved: 251,
    score: 1295,
    weeklyStreak: 14,
  },
  {
    id: 'aiml-3',
    initials: 'SN',
    handle: 'sanjana_py',
    department: 'AI & ML',
    solved: 229,
    score: 1180,
    weeklyStreak: 22,
  },
  {
    id: 'aiml-4',
    initials: 'DV',
    handle: 'dharun_vec',
    department: 'AI & ML',
    solved: 194,
    score: 1015,
    weeklyStreak: 9,
  },
  {
    id: 'aiml-5',
    initials: 'PR',
    handle: 'priya_nn',
    department: 'AI & ML',
    solved: 176,
    score: 940,
    weeklyStreak: 12,
  },

  // CSE
  {
    id: 'cse-1',
    initials: 'VR',
    handle: 'vikram_dsa',
    department: 'CSE',
    solved: 278,
    score: 1390,
    weeklyStreak: 16,
  },
  {
    id: 'cse-2',
    initials: 'MK',
    handle: 'meera_codes',
    department: 'CSE',
    solved: 244,
    score: 1245,
    weeklyStreak: 21,
  },
  {
    id: 'cse-3',
    initials: 'AR',
    handle: 'arjun_cpp',
    department: 'CSE',
    solved: 218,
    score: 1130,
    weeklyStreak: 11,
  },
  {
    id: 'cse-4',
    initials: 'NV',
    handle: 'nivedha_dev',
    department: 'CSE',
    solved: 189,
    score: 990,
    weeklyStreak: 15,
  },
  {
    id: 'cse-5',
    initials: 'RJ',
    handle: 'rohan_sys',
    department: 'CSE',
    solved: 168,
    score: 885,
    weeklyStreak: 8,
  },

  // IT
  {
    id: 'it-1',
    initials: 'TN',
    handle: 'tharun_it27',
    department: 'IT',
    solved: 263,
    score: 1335,
    weeklyStreak: 18,
  },
  {
    id: 'it-2',
    initials: 'LK',
    handle: 'lavanya_sql',
    department: 'IT',
    solved: 232,
    score: 1195,
    weeklyStreak: 13,
  },
  {
    id: 'it-3',
    initials: 'HB',
    handle: 'harish_bit',
    department: 'IT',
    solved: 205,
    score: 1060,
    weeklyStreak: 17,
  },
  {
    id: 'it-4',
    initials: 'YG',
    handle: 'yogesh_io',
    department: 'IT',
    solved: 181,
    score: 955,
    weeklyStreak: 7,
  },
  {
    id: 'it-5',
    initials: 'AD',
    handle: 'ananya_web',
    department: 'IT',
    solved: 161,
    score: 845,
    weeklyStreak: 10,
  },
];

export const CAFE_MENU_ITEMS: CafeMenuItem[] = [
  { id: 'filter-coffee', name: 'Filter Coffee', tag: 'Hot Brass Tumbler', price: 40 },
  { id: 'masala-dosa', name: 'Masala Dosa', tag: 'Crisp · Chutney Trio', price: 85 },
  { id: 'ghee-roast', name: 'Ghee Roast', tag: 'Golden · Clarified', price: 110 },
];

export const NFC_STACK: string[] = ['React', 'Firebase', 'Firestore', 'NFC'];

export const NEET_STACK: string[] = ['HTML', 'CSS', 'JavaScript', 'Service Worker'];

export const UPI_STACK: string[] = ['Python', 'FastAPI', 'SQLite', 'JavaScript'];

export const CASE_STUDIES: Record<CaseStudyId, CaseStudyContent> = {
  'mvit-world': {
    id: 'mvit-world',
    eyebrow: 'FLAGSHIP · LIVE 3D WORLD',
    title: 'MVIT World',
    subtitle: 'Browser-Based 3D Campus You Can Walk Around',
    role: 'Creator & Product Lead · with a peer dev team',
    timeline: 'Live in production',
    overview:
      'MVIT World is a 3D replica of the Manakula Vinayagar Institute of Technology campus that opens in a browser tab. Students walk the grounds together, meet at the canteen, and challenge each other to short matches.',
    problemStatement:
      'It had to run on phones and low-end laptops, and it had to keep a shared multiplayer campus alive on free-tier infrastructure. Both limits shaped the geometry, the networking and the caching.',
    architectureSummary:
      'The campus is generated in the browser. One Durable Object holds the shared room, and the game falls back to peer-to-peer channels when that room is not available.',
    architectureNodes: [
      {
        step: '01 · CLIENT',
        title: 'React + Three.js',
        detail: 'Builds the campus from code and layout data, with touch controls for phones.',
      },
      {
        step: '02 · DEFAULT ROOM',
        title: 'Cloudflare Durable Object',
        detail: 'One shared campus over hibernating WebSockets, designed for about 50 players at once.',
      },
      {
        step: '03 · FALLBACK',
        title: 'PeerJS Channels',
        detail: 'If the room is unreachable, full or near its daily budget, players connect peer to peer instead.',
      },
      {
        step: '04 · DATA',
        title: 'Edge Functions + Supabase',
        detail: 'Votes are cached at the edge. Supabase keeps the visit count and adds up players across the PeerJS channels.',
      },
    ],
    evolutionTitle: 'Production Problems & Trade-offs',
    evolutionPoints: [
      'Votes were using about 900 of the 1,000 KV list calls the free plan allows each day, because every open page polled the API once a minute. The vote summary is now cached at the edge for five minutes, and a new vote updates that cached copy without another list call.',
      'Multiplayer began on PeerJS channels, which split players into separate groups. Moving the default to one Durable Object put everyone on the same campus, and PeerJS stayed as the fallback.',
      'Leaving a match has two rules. In a squad game a bot takes the empty seat so the match can finish. In a 1v1 the match ends and the other player is told who left.',
    ],
    honestScope:
      'About 50 players is the size the room is designed for, not a traffic record. MVIT World can be installed from the browser, but it needs a connection to play.',
    links: [
      {
        label: 'Enter MVIT World',
        href: 'https://mvit-world.pages.dev/',
        primary: true,
      },
    ],
  },
  'mvit-code': {
    id: 'mvit-code',
    eyebrow: 'FLAGSHIP · LIVE PLATFORM',
    title: 'MVIT CODE',
    subtitle: 'Campus Coding Performance Platform',
    role: 'Project Lead / Developer · ByteBreakers',
    timeline: 'Active Production Deployment',
    overview:
      'MVIT CODE centralizes competitive programming and coding platform activity across Manakula Vinayagar Institute of Technology, giving students and faculty a single place to inspect verified profiles, department-wise standings, and campus leaderboards.',
    problemStatement:
      'Student coding progress was fragmented across LeetCode, SkillRack, CodeChef, HackerRank and GitHub with no unified campus view, forcing manual spreadsheet tracking during placement prep and project expos.',
    architectureSummary:
      'A decoupled client-API-database architecture built so platform profile sync jobs and relational department ranking queries run cleanly on the backend.',
    architectureNodes: [
      {
        step: '01 · SOURCES',
        title: 'Coding Platforms',
        detail: 'Student handles linked across supported competitive coding profiles.',
      },
      {
        step: '02 · INGESTION',
        title: 'Python / FastAPI Sync',
        detail: 'Structured endpoints fetch, normalize, and validate coding activity workflows.',
      },
      {
        step: '03 · STORAGE',
        title: 'Supabase PostgreSQL',
        detail: 'Relational tables store profiles, department mappings, and ranking snapshots.',
      },
      {
        step: '04 · CLIENT',
        title: 'React Campus Dashboards',
        detail: 'Department leaderboards, student search, and institutional monitoring views.',
      },
    ],
    evolutionTitle: 'Evolution & Trade-offs (Firebase → Supabase + FastAPI)',
    evolutionPoints: [
      'Initial prototype used Firebase/Firestore for rapid setup, but cross-department sorting, profile search, and multi-column ranking aggregations grew awkward in NoSQL queries.',
      'Migrated persistence to Supabase (PostgreSQL) paired with a dedicated Python + FastAPI service for predictable SQL leaderboards, cleaner schema constraints, and maintainable API workflows.',
      'Trade-off: Introducing a separate FastAPI backend added deployment coordination versus a single BaaS, in exchange for reliable server-side data normalization.',
    ],
    honestScope:
      'Shipped today: coding activity tracking workflows, student dashboards, department-wise rankings, leaderboards, student search, and institutional monitoring. Automated AI-based study recommendations and predictive analytics remain future roadmap concepts and are not claimed as live features.',
    links: [
      {
        label: 'Visit Live App',
        href: 'https://bb-campus-platform.vercel.app/',
        primary: true,
      },
    ],
  },
  'nfc-menu': {
    id: 'nfc-menu',
    eyebrow: 'WEB + HARDWARE WORKFLOW',
    title: 'NFC Smart Restaurant Menu Ordering System',
    subtitle: 'Contactless Table Ordering & Live Kitchen Queue',
    role: 'Team Leader',
    timeline: 'Mar – Apr 2025',
    overview:
      'A contactless dining workflow pairing physical NFC table tags with a lightweight React + Firebase web menu so diners scan once, submit itemized orders in seconds, and stream tickets straight to the kitchen display.',
    problemStatement:
      'Printed menus wear out, updates require reprints, and verbal or handwritten order relays between tables and kitchen counters create bottlenecks and order mix-ups during peak hours.',
    architectureSummary:
      'Zero-app mobile browser entry triggered by NDEF URI records written onto table NFC tags, backed by Firestore real-time listeners.',
    architectureNodes: [
      {
        step: '01 · HARDWARE',
        title: 'Table NFC Tag (NDEF)',
        detail: 'Encodes table identifier URL; tapping opens the browser menu with no app install.',
      },
      {
        step: '02 · FRONTEND',
        title: 'React Mobile Web Menu',
        detail: 'Renders live items, quantities, and cart state bound to the scanned table ID.',
      },
      {
        step: '03 · REALTIME DB',
        title: 'Firebase / Firestore',
        detail: 'Writes structured order documents with timestamp and table metadata.',
      },
      {
        step: '04 · OPERATIONS',
        title: 'Kitchen Display Queue',
        detail: 'Subscribes to live Firestore snapshots to display incoming KOT tickets immediately.',
      },
    ],
    evolutionTitle: 'Design Decisions & Trade-offs',
    evolutionPoints: [
      'Chose URL-based NFC tags over a native mobile app so any customer smartphone opens the ordering menu directly in the default browser.',
      'Used Firebase/Firestore real-time listeners instead of polling so kitchen order tickets appear immediately after checkout without manual refresh.',
      'Trade-off: Relying on a live cloud connection simplifies prototype deployment and multi-device sync, though production restaurant rollouts would require offline queue buffering.',
    ],
    honestScope:
      'The ~30% faster order processing and ~80% reduction in kitchen miscommunication are estimated workflow impacts observed during prototype testing—not audited long-term restaurant production metrics.',
    links: [
      {
        label: 'View Source',
        href: 'https://github.com/agilesh304/NFC-Restaurant-menu',
        primary: true,
      },
    ],
  },
  'upi-intelligence': {
    id: 'upi-intelligence',
    eyebrow: 'PROTOTYPE · 2026',
    title: 'UPI Intelligence',
    subtitle: 'Sorting UPI Payments From Bank SMS Alerts',
    role: 'Unisys Innovation Program (UIP 17)',
    roleLabel: 'BUILT FOR',
    timeline: 'Prototype, not deployed',
    overview:
      'UPI Intelligence reads the text of a bank SMS and works out what the payment was for. It pulls out the amount, the payee, the UPI ID and the merchant code, then files the payment under a category such as Food, Travel or Rent.',
    problemStatement:
      'A bank alert says who was paid and how much, but not what it was for. Tagging every small UPI payment by hand gets tedious, so this only asks when it is not sure.',
    architectureSummary:
      'Three checks run in order, from the most certain to the least. The first one that matches decides the category.',
    architectureNodes: [
      {
        step: '01 · READ',
        title: 'SMS Parser',
        detail: 'Finds the amount, payee, UPI ID and four-digit merchant category code in the message.',
      },
      {
        step: '02 · KNOWN PAYEE',
        title: 'Learning Ledger (SQLite)',
        detail: 'If this UPI ID was tagged before, the saved category is used again.',
      },
      {
        step: '03 · MERCHANT CODE',
        title: 'Code Lookup',
        detail: 'A known merchant code decides on its own. 5812, for example, is a restaurant.',
      },
      {
        step: '04 · KEYWORDS',
        title: 'Weighted Keywords',
        detail: 'Words such as “metro” or “groceries” score each category. If nothing matches, the user is asked to tag it.',
      },
    ],
    evolutionTitle: 'Design Decisions & Trade-offs',
    evolutionPoints: [
      'It uses rules, not a trained model. Every result carries the check that produced it, so a wrong category is easy to trace.',
      'A tag from the user is saved against the UPI ID, so the next payment to the same payee is sorted without asking.',
      'Trade-off: the parser is written around a few SMS formats. Banks word their alerts differently, so each new format may need its own pattern.',
    ],
    honestScope:
      'This is a prototype. The demo screen plays through sample messages with scripted results and is not connected to the FastAPI backend yet. Accuracy has not been measured, so no figure is given.',
    links: [],
  },
};
