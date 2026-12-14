// Everything the site says about me lives here, so content edits don't touch markup.

export const profile = {
  name: 'Aiman Asyraf',
  fullName: 'Aiman Asyraf Zulkefli',
  headline: 'Student developer and co-founder of WDED',
  status: 'Just finished my internship at ams OSRAM. Open to new roles.',
  summary:
    'Third-year student at Universiti Teknologi PETRONAS. I build apps for Malaysian users, from wedding marketplaces to prayer-time tools, and I recently completed an internship in SAP Authorization at ams OSRAM.',
  email: 'aimanasyraf115@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aiman-asyraf-zulkefli-a698772b4/',
  github: 'https://github.com/AimxnAsyraf',
};

export const experience = [
  {
    role: 'Co-Founder & Tech Lead',
    org: 'WDED (We Do Everything Digital)',
    period: 'Current',
  },
  {
    role: 'SAP Authorization Intern',
    org: 'ams OSRAM',
    period: 'May 2026 – Dec 2026',
    note: 'Completed',
  },
  {
    role: 'Student',
    org: 'Universiti Teknologi PETRONAS',
    period: 'Third year',
  },
];

export type Category = 'product' | 'hackathon' | 'tool';

export const categories: { id: Category; label: string }[] = [
  { id: 'product', label: 'Products' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'tool', label: 'Tools' },
];

export interface Project {
  name: string;
  description: string;
  stack: string[];
  status: string;
  category: Category;
  /** Live site, when one is up. */
  url?: string;
  /** Public source code, when the repo is public. */
  repo?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: 'Neekah',
    description:
      'A wedding marketplace for the Muslim nikah market in Southeast Asia. Couples find and shortlist vendors and send booking requests; vendors publish their offers and accept or decline.',
    stack: ['Flutter', 'Rails API', 'Supabase'],
    status: 'In progress',
    category: 'product',
    url: 'https://neekah.app/',
    featured: true,
  },
  {
    name: 'WDED',
    description:
      'The website for We Do Everything Digital, the studio I co-founded to build websites, PWA apps and AI agents for Malaysian businesses. Prerendered for speed and search, with three demo client sites.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Framer Motion'],
    status: 'Live',
    category: 'product',
    url: 'https://wded.org/',
    featured: true,
  },
  {
    name: 'SolatLah',
    description:
      'An accountability app that locks distracting apps until you take a live photo during the current prayer window, using JAKIM prayer times for all 60 zones.',
    stack: ['Expo', 'React Native', 'TypeScript'],
    status: 'In development',
    category: 'product',
  },
  {
    name: 'BookingJer',
    description:
      'Booking management for Malaysian travel agencies: group departures with seat control, deposits and balances, quotations and branded documents. One installation serves many agencies, each with its own data.',
    stack: ['Laravel', 'PHP', 'PostgreSQL'],
    status: 'In progress',
    category: 'product',
  },
  {
    name: 'HikeBuddy',
    description:
      'Find people to hike with in the Klang Valley. Anyone posts an open hike and others join, with a mobile app, a web admin page and push notifications.',
    stack: ['Flutter', 'Supabase', 'Deno'],
    status: 'In progress',
    category: 'product',
  },
  {
    name: 'JomTravel',
    description: 'Friendly travel tips for Malaysian travellers, with accounts, an admin area and end-to-end tests.',
    stack: ['Next.js', 'Tailwind', 'Supabase', 'Playwright'],
    status: 'In progress',
    category: 'product',
  },
  {
    name: 'SinggahPerak',
    description:
      'A rail-first trip planner for Perak: multilingual plans along ETS train routes that always include a night in Perak, kampung sellers who take bookings directly, and a tourism dashboard.',
    stack: ['JavaScript', 'Chart.js', 'Leaflet'],
    status: 'Hack2Impact 2026',
    category: 'hackathon',
    url: 'https://singgah-perak.pages.dev/',
    repo: 'https://github.com/AimxnAsyraf/singgah-perak',
    featured: true,
  },
  {
    name: 'PotSoft',
    description:
      'Citizens photograph a pothole; Gemini Vision rates its severity, finds the local authority responsible and ranks repairs on a contractor dashboard.',
    stack: ['Flutter', 'FastAPI', 'Gemini', 'Google Maps'],
    status: 'KitaHack 2026',
    category: 'hackathon',
    repo: 'https://github.com/TahPapeJe/PotSoft',
  },
  {
    name: 'ORIGIN: Digital Detective',
    description:
      'An OSINT toolkit that puts username, email and web lookups behind one API, with Gemini rating social posts for digital-safety risk.',
    stack: ['FastAPI', 'React', 'Gemini'],
    status: 'Secure Nex 2025, ranked 5 of 10',
    category: 'hackathon',
    repo: 'https://github.com/ManHazz/origin_hackathon_backend',
  },
  {
    name: 'PINJAM',
    description:
      'An agent that coordinates volunteers through their phones to prepare a physical space: it asks for photos, offers tasks, adapts when someone declines and checks the result.',
    stack: ['TypeScript', 'Node.js', 'Vite', 'Web Push'],
    status: 'Hackathon prototype',
    category: 'hackathon',
    repo: 'https://github.com/zafmy/SuperRing-Pinjam',
  },
  {
    name: 'ShellRecipes',
    description:
      'Step-by-step terminal recipes for real tasks, with commands for Linux, macOS and Windows, fill-in values and copy buttons.',
    stack: ['Astro', 'TypeScript'],
    status: 'Live',
    category: 'tool',
    url: 'https://shell-recipes.pages.dev/',
    repo: 'https://github.com/AimxnAsyraf/shell-recipes',
  },
  {
    name: 'excel-mcp',
    description:
      'An MCP server that turns a request to Claude into a realistic Malaysian synthetic dataset, delivered as a polished Excel workbook with linked tables and real patterns.',
    stack: ['Python', 'MCP', 'openpyxl'],
    status: 'In progress',
    category: 'tool',
  },
  {
    name: 'Subscription Tracker',
    description:
      'A private dashboard for subscription renewals, with Telegram reminders 7, 3 and 1 day before each one and totals in MYR.',
    stack: ['Cloudflare Workers', 'D1', 'TypeScript'],
    status: 'Personal tool',
    category: 'tool',
  },
  {
    name: 'Scholarship System',
    description:
      "Predicts scholarship eligibility from a student's results and co-curricular record, using trained models behind a Python API.",
    stack: ['Python', 'FastAPI', 'scikit-learn', 'Flask'],
    status: 'University project',
    category: 'tool',
    repo: 'https://github.com/AimxnAsyraf/Scholarship-System',
  },
];
