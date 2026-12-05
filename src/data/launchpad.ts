import { OUTBOUND_LINKS } from './site'

export interface ActiveCompetition {
  id: string
  badge: string
  status: 'Active Competition' | 'Live Workshop' | 'Ongoing Challenge'
  title: string
  description: string
  skillFocus: string
  ctaLabel: string
  ctaHref: string
  isExternal: boolean
}

export const ACTIVE_COMPETITIONS: ActiveCompetition[] = [
  {
    id: 'impromptu-stage',
    badge: '2-Min Surprise Topic',
    status: 'Active Competition',
    title: 'Impromptu Debates & Stage Presence',
    description:
      'Ditch the stage fright. Receive a spontaneous prompt, speak for 2 minutes in a supportive room, and unlock certified streak progression.',
    skillFocus: 'Impromptu clarity, vocal composure & quick framing',
    ctaLabel: 'Apply on WhatsApp',
    ctaHref: OUTBOUND_LINKS.whatsappCommunity,
    isExternal: true,
  },
  {
    id: 'wellness-mixer',
    badge: 'Authentic Bonds',
    status: 'Live Workshop',
    title: 'Connect Circle Wellness Mixer',
    description:
      'Share honest stories, join zero-ego bonding games, and meet peers who genuinely support your mental wellness and communication goals.',
    skillFocus: 'Active listening, emotional safety & peer trust',
    ctaLabel: 'Register for Mixer',
    ctaHref: OUTBOUND_LINKS.connectCirclePartnerForm,
    isExternal: true,
  },
  {
    id: 'casing-challenge',
    badge: 'Teams of 3 · 400+ Solved',
    status: 'Ongoing Challenge',
    title: 'Collaborative Soft Skills Casing Challenge',
    description:
      'Solve practical business and social problems in friendly teams of 3 — ideal for building structured thinking and team leadership.',
    skillFocus: 'Structured casing, collaborative persuasion & synthesis',
    ctaLabel: 'Join Casing Cohort',
    ctaHref: OUTBOUND_LINKS.whatsappCommunity,
    isExternal: true,
  },
]

export const STARTUP_GUIDELINES = [
  {
    step: '01',
    title: 'MVP Testing',
    detail: 'Put early prototypes in front of candid, zero-ego student builders across 45+ institutions for real feedback.',
  },
  {
    step: '02',
    title: 'Co-Founder Matchmaking',
    detail: 'Connect technical, product, operations, and storytelling builders looking for long-term co-founders.',
  },
  {
    step: '03',
    title: 'Venture Pitching',
    detail: 'Practice crisp pitch narratives, sharpen investor Q&A composure, and build confidence on the stage.',
  },
] as const

export const MIND_NUTRIENTS_STEPS = [
  {
    step: '6–7',
    label: 'Builders per room',
    detail: 'Intentionally small, invite-only rooms so every single person participates — never passive webinars.',
  },
  {
    step: '10m',
    label: 'Each person teaches',
    detail: 'Every builder teaches one sharp topic they deeply care about in 10 focused minutes.',
  },
  {
    step: '100%',
    label: 'High-signal curiosity',
    detail: 'Walk out having taught one idea clearly and absorbed 5–6 diverse mental models in a single session.',
  },
] as const
