export interface CollaborationFormat {
  id: string
  audience: 'Brands' | 'Colleges'
  title: string
  outcome: string
  deliverables: string[]
}

export const COLLABORATION_FORMATS: CollaborationFormat[] = [
  {
    id: 'branded-casing',
    audience: 'Brands',
    title: 'Co-Hosted Casing & Problem-Solving Sprints',
    outcome: 'Put real business or product challenges in front of sharp student teams (400+ casing outlines solved).',
    deliverables: ['Custom case prompt co-designed with your team', 'Peer team submissions & live finalist presentations', 'Direct visibility across 45+ institutions'],
  },
  {
    id: 'debate-clash',
    audience: 'Brands',
    title: 'Flagship Impromptu Debate & Speaking Showcases',
    outcome: 'Associate your brand with confident, authentic youth expression in a 100% free student movement.',
    deliverables: ['Themed speaking showcase & jury seat', 'Verified digital certificates & event reels', 'Organic student community awareness'],
  },
  {
    id: 'leader-talks',
    audience: 'Brands',
    title: 'Leader Talks, Workshops & Fireside Sessions',
    outcome: 'Bring your founders or functional leaders into zero-ego conversations with 5,000+ ambitious members.',
    deliverables: ['Moderated fireside or skill workshop', 'Q&A with undergrads, MBAs, CAs & early builders', 'Featured archive placement in Experience Gallery'],
  },
  {
    id: 'campus-chapter',
    audience: 'Colleges',
    title: 'Campus Speaking Chapters & Fluency Cohorts',
    outcome: 'Support students past stage anxiety and strengthen placement readiness — at zero cost to students.',
    deliverables: ['Structured impromptu speaking & debate cycles', 'Access to 14+ active pan-India initiatives', 'Student leadership pathways into Core Committee'],
  },
  {
    id: 'immersion-cohort',
    audience: 'Colleges',
    title: 'University Immersion Program (New Delhi Edition)',
    outcome: 'Customizable 2–7 day experiential learning combining market challenges, 10 strategic mind games & cohort observation.',
    deliverables: ['Department-calibrated workshops & debriefs', 'Live Delhi Market Challenge & Mind Games', 'Individual tracking & faculty insights summary'],
  },
]

export const IMPACT_PRINCIPLES = [
  {
    title: '100% Free for Student Builders',
    detail: 'Every core peer circle, debate clash, and speaking booth stays free so talent is never filtered by wallet size.',
  },
  {
    title: 'Registered National-Level NGO',
    detail: 'Structured student governance through the National Core Committee with transparent charter standards.',
  },
  {
    title: 'Verifiable Outcomes, Zero Vanity',
    detail: 'We report only real movement milestones — 5,000+ members, 45+ institutions, 400+ casing outlines, 300+ students past stage anxiety.',
  },
]
