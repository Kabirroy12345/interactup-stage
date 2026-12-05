export interface MindGame {
  id: string
  index: string
  title: string
  category: 'Strategy & Logic' | 'Technical & Market' | 'Leadership & Ethics'
  focus: string
  fit: string
  description: string
}

export const IMMERSION_METRICS = [
  { label: 'Duration', value: '2–7 Days (Flexible)' },
  { label: 'Cohort Size', value: '20+ Students' },
  { label: 'Location', value: 'New Delhi' },
  { label: 'Starting From', value: '₹3,000 / student / day' },
] as const

export const PEDAGOGY_STAGES = [
  {
    step: '01',
    title: 'Applied Simulation',
    detail: 'Students step out of lecture halls into live market challenges and high-accountability stages.',
  },
  {
    step: '02',
    title: 'Facilitated Debrief',
    detail: 'Every challenge ends with structured reflection linking real choices back to communication and strategy.',
  },
  {
    step: '03',
    title: '360° Observation',
    detail: 'Individual behavioural tracking across leadership, composure, negotiation, and team accountability.',
  },
  {
    step: '04',
    title: 'Faculty Insights',
    detail: 'Deans, IQAC, and placement cells receive clear cohort-level observations calibrated by department.',
  },
] as const

export const IMMERSION_COMPETENCIES = [
  'Leadership & Decision-Making',
  'Teamwork & Collaboration',
  'Critical Thinking & Logic',
  'Communication & Negotiation',
  'Creativity & Innovation',
  'Adaptability & Composure',
  'Entrepreneurial Initiative',
  'Analytical & Data Reasoning',
  'Digital & Technical Fluency',
  'Ethical Judgement',
  'Executive Stage Presence',
  'Crisis & Resource Management',
] as const

export const IMMERSION_WORKSHOPS = [
  {
    title: 'Personality & Leadership Workshops',
    detail: 'Executive presence, vocal authority, and composure drills tailored to university cohorts.',
  },
  {
    title: 'AdMack',
    detail: 'Rapid-fire creative campaign, positioning, and live persuasion showcase under tight clocks.',
  },
  {
    title: 'Business Pitch',
    detail: 'Structured venture and problem-solution pitching with live questioning and scoring.',
  },
  {
    title: 'The Spotlight Arena & Creative Showdown',
    detail: 'High-accountability stage showcase blending impromptu expression and storytelling.',
  },
] as const

export const MIND_GAMES: MindGame[] = [
  {
    id: 'sealed-brief',
    index: '01',
    title: 'The Sealed Brief',
    category: 'Strategy & Logic',
    focus: 'Information-Based Strategy',
    fit: 'All Disciplines',
    description: 'Teams decode partial intelligence under time pressure to make high-conviction strategic moves.',
  },
  {
    id: 'blind-commander',
    index: '02',
    title: 'Blind Commander',
    category: 'Leadership & Ethics',
    focus: 'Communication & Coordination',
    fit: 'Management & Engineering',
    description: 'Zero-ambiguity verbal leadership simulation where clarity of instruction determines execution.',
  },
  {
    id: 'survival-sim',
    index: '03',
    title: 'Survival Simulation',
    category: 'Strategy & Logic',
    focus: 'Resource Management',
    fit: 'All Disciplines',
    description: 'Trade-offs, consensus building, and calm prioritization under constrained resources.',
  },
  {
    id: 'build-under-pressure',
    index: '04',
    title: 'Build Under Pressure',
    category: 'Technical & Market',
    focus: 'Creative & Technical Execution',
    fit: 'Engineering & Design',
    description: 'Rapid prototyping sprint testing iterative problem solving and team division of labour.',
  },
  {
    id: 'great-negotiation',
    index: '05',
    title: 'The Great Negotiation',
    category: 'Leadership & Ethics',
    focus: 'Strategic Decision-Making',
    fit: 'Management, Law & Policy',
    description: 'Multi-party negotiation arena testing tact, listening, coalition building, and win-win framing.',
  },
  {
    id: 'final-code',
    index: '06',
    title: 'The Final Code',
    category: 'Strategy & Logic',
    focus: 'Observation & Logic',
    fit: 'All Disciplines',
    description: 'Pattern recognition and deductive synthesis puzzle solved collaboratively against the clock.',
  },
  {
    id: 'market-pulse',
    index: '07',
    title: 'The Market Pulse',
    category: 'Technical & Market',
    focus: 'Quantitative & Pricing',
    fit: 'Commerce & Management',
    description: 'Live pricing, margin optimization, and real-time demand adjustment challenge.',
  },
  {
    id: 'digital-tech-sprint',
    index: '08',
    title: 'Digital & Tech Sprint',
    category: 'Technical & Market',
    focus: 'Applied Technical Thinking',
    fit: 'Computer Science & STEM',
    description: 'Translating technical capabilities into user-ready product pitches for non-technical stakeholders.',
  },
  {
    id: 'crisis-room',
    index: '09',
    title: 'Crisis Room Simulation',
    category: 'Leadership & Ethics',
    focus: 'Crisis Leadership',
    fit: 'Management & Media',
    description: 'Live press-and-stakeholder simulation demanding composed judgment when variables shift fast.',
  },
  {
    id: 'boardroom-ethics',
    index: '10',
    title: 'Boardroom Ethics Dilemma',
    category: 'Leadership & Ethics',
    focus: 'Ethical Judgement',
    fit: 'Law, Policy & MBA',
    description: 'High-stakes governance dilemma balancing growth targets, accountability, and public trust.',
  },
]

export const DELHI_LANDMARKS_FEATURED = [
  'India Gate',
  'Qutub Minar',
  "Humayun's Tomb",
  'Lotus Temple',
  'Red Fort (Lal Qila)',
] as const

export const DELHI_LANDMARKS_MORE = [
  'Connaught Place',
  'Janpath Market',
  'Pradhanmantri Sangrahalaya',
  'National Museum',
  'Dilli Haat',
  'Lodhi Garden',
  'Purana Qila & Rajghat',
] as const

export const ITINERARY_TABS = [
  {
    id: 'day1',
    label: 'Day 1',
    heading: 'Day 1 — Arrival, Workshops & Market Kickoff',
    points: [
      'Cohort check-in, orientation & InteractUp Credits briefing',
      'Personality & Leadership Workshop + Spotlight icebreakers',
      'Briefing & launch of The Real Delhi Market Challenge',
      'Evening facilitated debrief & live music / jamming circle',
    ],
  },
  {
    id: 'day2',
    label: 'Day 2',
    heading: 'Day 2 — Market Mastery, Mind Games & Grand Finale',
    points: [
      'Field execution & live stakeholder discovery across Delhi hubs',
      'Strategic Mind Games & AdMack / Business Pitch arena',
      'Curated Delhi heritage & cultural circuit',
      'Grand Finale, Open-Stage Showcase & Awards ceremony',
    ],
  },
  {
    id: 'day3',
    label: 'Day 3 (Check-Out)',
    heading: 'Day 3 — Morning Check-Out (Standard 2-Day Cohorts)',
    points: [
      'Morning reflection breakfast & peer takeaways',
      'Faculty cohort debrief & observation handoff',
      '11:00 AM check-out with post-immersion pathway invites',
    ],
  },
  {
    id: 'extendable',
    label: 'Extendable (Days 3–7+)',
    heading: 'Extendable Days (Day 3 to Day 7+) — Deep Immersion Modules',
    points: [
      'Custom industry visits & corporate firesides calibrated by stream',
      'Multi-day hackathons, parliamentary debates & casing sprints',
      'Extended Delhi cultural & museum circuits',
      'Dedicated capstone evaluation & Grand Finale showcase',
    ],
  },
] as const
