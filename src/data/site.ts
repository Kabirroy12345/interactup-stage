export const OUTBOUND_LINKS = {
  whatsappCommunity: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsappContact: 'https://wa.me/918383848516',
  whatsappPhoneDisplay: '+91 83838 48516',
  cofounderPitchForm: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  mindNutrientsForm: 'https://forms.gle/HPDf9FKAobU9k91t7',
  speakerBoothShare: 'https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t',
  fluencyRegisterForm: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
  theatreRegisterForm: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
  connectCirclePartnerForm: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
} as const

export const VOLUNTEER_MESSAGE =
  'I want to volunteer for the NGO, please let me know if there is any space and also let me know Round 1 of selection process.'

export function buildWhatsAppUrl(message: string): string {
  return `${OUTBOUND_LINKS.whatsappContact}?text=${encodeURIComponent(message)}`
}

export const VOLUNTEER_WHATSAPP_URL = buildWhatsAppUrl(VOLUNTEER_MESSAGE)

export const SITE_META = {
  name: 'InteractUp',
  legalType: 'Registered National-Level NGO',
  tagline: 'Where Nervous Talkers Become National Leaders',
  heroLine: "You don't have to be great to start, but you have to start to be great.",
  subheadline:
    'A student-led leadership and public-speaking movement built for zero-ego growth. Conquer stage anxiety, practice impromptu speaking, find authentic circles, and lead across campuses — 100% free.',
  logoPath: '/assets/images/logo.png',
  badgePath: '/assets/images/badge.png',
  copyright: '© 2026 InteractUp Community. Registered National-Level NGO. 100% Free for Students.',
} as const

export interface VerifiedStat {
  id: string
  value: number
  suffix: string
  label: string
  detail: string
  accent?: 'stage' | 'gold'
}

export const VERIFIED_STATS: VerifiedStat[] = [
  {
    id: 'members',
    value: 5000,
    suffix: '+',
    label: 'Members Nationwide',
    detail: 'Students, young MBAs, CAs, founders & creatives growing together.',
    accent: 'stage',
  },
  {
    id: 'institutions',
    value: 45,
    suffix: '+',
    label: 'Institutions Reached',
    detail: 'Campuses represented across India in debates, casing & circles.',
    accent: 'stage',
  },
  {
    id: 'initiatives',
    value: 14,
    suffix: '+',
    label: 'Active Initiatives',
    detail: 'Fluency chapters, casing cohorts, wellness circles & launchpad.',
    accent: 'gold',
  },
  {
    id: 'cases',
    value: 400,
    suffix: '+',
    label: 'Casing Outlines Solved',
    detail: 'Collaborative business & social problems tackled in peer teams.',
    accent: 'stage',
  },
  {
    id: 'anxiety',
    value: 300,
    suffix: '+',
    label: 'Past Stage Anxiety',
    detail: 'Students supported from first nervous mic to confident delivery.',
    accent: 'gold',
  },
  {
    id: 'free',
    value: 100,
    suffix: '%',
    label: 'Free For Students',
    detail: 'Zero paywalls, zero transactional gatekeeping. Built for builders.',
    accent: 'stage',
  },
]

export interface Pillar {
  id: string
  index: string
  title: string
  subtitle: string
  description: string
  stageCue: string
}

export const CORE_PILLARS: Pillar[] = [
  {
    id: 'peer-network',
    index: '01',
    title: 'Supportive Peer Network',
    subtitle: 'Zero card-swapping ego',
    description:
      'Students, MBAs, CAs, engineers, and creatives connect as genuine, supportive peers — sharing opportunities, feedback, and honest encouragement without transactional networking.',
    stageCue: 'CONNECTED',
  },
  {
    id: 'impromptu-expression',
    index: '02',
    title: 'Fearless Impromptu Expression',
    subtitle: 'From tremor to presence',
    description:
      'Crush stage anxiety and public speaking fear through the 30-Second Speaker Booth, Mrs. Shweta Shukla’s 4-seat Fluency Chapters, and weekend impromptu debate clashes.',
    stageCue: 'BRAVE',
  },
  {
    id: 'wellness-bonds',
    index: '03',
    title: 'Wellness & Authentic Bonds',
    subtitle: 'Strangers become family',
    description:
      'Curated Connect Circles and city meetups built around emotional safety, mental wellness, and real conversations — because confidence thrives where you feel genuinely seen.',
    stageCue: 'SEEN',
  },
]

export interface ScrollChapter {
  id: string
  cue: string
  step: string
  title: string
  narrative: string
  proof: string
  ctaLabel: string
  ctaTo: string
}

export const STAGE_CHAPTERS: ScrollChapter[] = [
  {
    id: 'nervous',
    cue: 'CHAPTER 01',
    step: 'Nervous',
    title: 'The room goes quiet. Your heart gets loud.',
    narrative:
      'Every strong speaker remembers the first time their throat went dry holding a mic. InteractUp exists so you never have to face that silence alone.',
    proof: '300+ students helped past stage anxiety',
    ctaLabel: 'See how we begin',
    ctaTo: '/speak',
  },
  {
    id: 'brave',
    cue: 'CHAPTER 02',
    step: 'Brave',
    title: 'Thirty seconds is all it takes to cross the line.',
    narrative:
      'Step into our on-device 30-Second Speaker Booth or Mrs. Shweta Shukla’s Fluency Chapters (capped at 4 seats so every voice is heard). Zero judgment. Immediate clarity.',
    proof: 'Batches capped at 4 · On-device audio privacy',
    ctaLabel: 'Open 30s Speaker Booth',
    ctaTo: '/speak',
  },
  {
    id: 'seen',
    cue: 'CHAPTER 03',
    step: 'Seen',
    title: 'Consistency rewarded — never punished.',
    narrative:
      'Our Certificate Streak System pauses your streak on a tough round instead of wiping your progress to zero, with LinkedIn-verifiable certificate IDs and instant story drafting.',
    proof: 'Loss pauses, never resets · LinkedIn verifiable',
    ctaLabel: 'Explore Streak Arena',
    ctaTo: '/streak',
  },
  {
    id: 'connected',
    cue: 'CHAPTER 04',
    step: 'Connected',
    title: 'Find your circle in three honest answers.',
    narrative:
      'Skip the stiff networking mixers. Match with peers across fluency, casing, wellness, theatre, and startups — plus offline chapters like Bangalore Connect Circle.',
    proof: '14+ active initiatives · 100% free',
    ctaLabel: 'Find Your Circle',
    ctaTo: '/circles',
  },
  {
    id: 'leading',
    cue: 'CHAPTER 05',
    step: 'Leading',
    title: 'Run rooms. Build ventures. Teach in ten minutes.',
    narrative:
      'Step into the National Core Committee, match co-founders at Startup Launchpad, or join 6–7 builders in invite-only Mind Nutrients where everyone teaches a topic in 10 minutes.',
    proof: '400+ casing outlines solved · Student-governed',
    ctaLabel: 'Meet Core Committee',
    ctaTo: '/committee',
  },
  {
    id: 'national',
    cue: 'CHAPTER 06',
    step: 'National',
    title: 'From a first campus mic to a nationwide movement.',
    narrative:
      '5,000+ members across 45+ institutions, University Immersion cohorts in New Delhi, and high-trust collaborations for colleges and purpose-driven brands.',
    proof: '5,000+ members · 45+ institutions',
    ctaLabel: 'Explore National Impact',
    ctaTo: '/impact',
  },
]

export const MARQUEE_ITEMS: string[] = [
  '30-Second Speaker Booth',
  'Fluency Chapters (Max 4 Seats)',
  'Impromptu Debate Clashes',
  'Connect Circle Wellness',
  'Certificate Streak Ladder',
  'University Immersion · New Delhi',
  'National Core Committee',
  'Startup Launchpad',
  'Mind Nutrients (6–7 Builders)',
  'Collaborative Casing Cohorts',
  'LinkedIn Portfolio Builder',
  'Bangalore Connect Circle',
]
