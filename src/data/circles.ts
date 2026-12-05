import { OUTBOUND_LINKS } from './site'

export interface CircleOption {
  id: string
  label: string
  hint: string
}

export interface CircleQuestion {
  id: 'profile' | 'priority' | 'commitment'
  step: string
  question: string
  subtitle: string
  options: CircleOption[]
}

export const CIRCLE_QUESTIONS: CircleQuestion[] = [
  {
    id: 'profile',
    step: '01 / 03',
    question: 'What is your current profile?',
    subtitle: 'InteractUp is zero-ego and cross-disciplinary — this helps tune your peer cohort.',
    options: [
      { id: 'undergrad', label: 'College / University Student', hint: 'Undergrad, debating, campus clubs & placements' },
      { id: 'mba-finance', label: 'MBA Student, CA, or Finance Professional', hint: 'Casing, executive presence & peer mentorship' },
      { id: 'founder', label: 'Early Stage Founder or Entrepreneur', hint: 'Pitching, MVP testing & co-founder rooms' },
      { id: 'corporate', label: 'Working Professional', hint: 'Articulate communication & authentic circles' },
      { id: 'creative', label: 'Creative Writer, Actor, or Artist', hint: 'Storytelling, theatre & expressive confidence' },
    ],
  },
  {
    id: 'priority',
    step: '02 / 03',
    question: 'What is your #1 priority right now?',
    subtitle: 'Pick the shift you want most in the next 30 days.',
    options: [
      { id: 'speaking', label: 'Impromptu Speaking, Stage Fear & Fluency', hint: 'Beat jitters and think clearly under a mic' },
      { id: 'wellness', label: 'Mental Wellness, Support & True Friends', hint: 'Zero-ego bonds where strangers become family' },
      { id: 'casing', label: 'Corporate Casing & Problem Solving', hint: 'Solve structured business cases in teams of 3' },
      { id: 'branding', label: 'Personal Branding & LinkedIn Proof', hint: 'Streak certificates and authentic storytelling' },
      { id: 'startup', label: 'Pitching Startups & High-Signal Ideas', hint: 'Co-founder matching and 10-minute peer talks' },
    ],
  },
  {
    id: 'commitment',
    step: '03 / 03',
    question: 'What weekly rhythm fits your schedule?',
    subtitle: 'Every circle is 100% free — choose a pace you can genuinely enjoy.',
    options: [
      { id: 'weekly', label: 'Highly Consistent · Active Weekly Sessions', hint: 'Small-group fluency chapters & weekly debates' },
      { id: 'biweekly', label: 'Flexible · Bi-Weekly Workshops & Panels', hint: 'Casing cohorts, leader talks & mixers' },
      { id: 'weekend', label: 'Casual · Weekend Showcases & Open Community', hint: 'Drop-in debates, speaker booth & city meetups' },
    ],
  },
]

export interface CircleRecommendation {
  id: string
  name: string
  tag: string
  matchReason: string
  format: string
  actionLabel: string
  actionHref: string
  isExternal: boolean
  secondaryTo?: string
}

export function matchCircles(answers: {
  profile: string
  priority: string
  commitment: string
}): CircleRecommendation[] {
  const results: CircleRecommendation[] = []

  // Primary recommendation based on priority
  if (answers.priority === 'speaking') {
    results.push({
      id: 'fluency-chapters',
      name: "Mrs. Shweta Shukla's Fluency Chapters",
      tag: 'Top Match · Batches Capped at 4',
      matchReason: 'Intimate 4-person fluency rooms built specifically to eliminate stage anxiety with direct feedback.',
      format: 'Mon / Wed small-group sessions · 100% Free',
      actionLabel: 'Register for Fluency Slot',
      actionHref: OUTBOUND_LINKS.fluencyRegisterForm,
      isExternal: true,
      secondaryTo: '/speak',
    })
  } else if (answers.priority === 'wellness') {
    results.push({
      id: 'connect-circle',
      name: 'Connect Circle & Wellness Mixers',
      tag: 'Top Match · Authentic Bonds',
      matchReason: 'Curated, zero-ego wellness circles and city meetups (including Bangalore Connect Circle) built for genuine friendships.',
      format: 'Curated wellness socials & city chapters · 100% Free',
      actionLabel: 'Join Connect Circle',
      actionHref: OUTBOUND_LINKS.connectCirclePartnerForm,
      isExternal: true,
    })
  } else if (answers.priority === 'casing') {
    results.push({
      id: 'casing-cohort',
      name: 'Collaborative Soft Skills Casing Challenge',
      tag: 'Top Match · 400+ Outlines Solved',
      matchReason: 'Tackle real business and social cases in supportive groups of 3 while sharpening executive communication.',
      format: 'Team casing sprints & debriefs · 100% Free',
      actionLabel: 'Join Casing Community',
      actionHref: OUTBOUND_LINKS.whatsappCommunity,
      isExternal: true,
      secondaryTo: '/launchpad',
    })
  } else if (answers.priority === 'startup') {
    results.push({
      id: 'startup-launchpad',
      name: 'Startup Launchpad & Co-Founder Matching',
      tag: 'Top Match · Builders Track',
      matchReason: 'MVP feedback, co-founder matching, and pitch check-ins with ambitious student founders across 45+ campuses.',
      format: 'Pitch submissions & peer matching · 100% Free',
      actionLabel: 'Submit Co-Founder Pitch',
      actionHref: OUTBOUND_LINKS.cofounderPitchForm,
      isExternal: true,
      secondaryTo: '/launchpad',
    })
  } else {
    results.push({
      id: 'streak-linkedin',
      name: 'Certificate Streak Arena & LinkedIn Builder',
      tag: 'Top Match · Verifiable Proof',
      matchReason: 'Earn streak milestones where a tough round pauses rather than resets you, and turn every win into a sharp LinkedIn post.',
      format: 'Weekly showcases + verified certificate IDs',
      actionLabel: 'Open Streak Arena',
      actionHref: '/streak',
      isExternal: false,
    })
  }

  // Secondary recommendation based on profile
  if (answers.profile === 'creative') {
    results.push({
      id: 'theatre-arts',
      name: 'Theatre & Creative Arts Circle',
      tag: 'Profile Fit · Expressive Craft',
      matchReason: 'Channel storytelling, voice modulation, and stage presence alongside fellow writers, actors, and artists.',
      format: 'Creative showcases & vocal workshops',
      actionLabel: 'Register for Theatre Circle',
      actionHref: OUTBOUND_LINKS.theatreRegisterForm,
      isExternal: true,
    })
  } else if (answers.profile === 'founder' || answers.profile === 'mba-finance') {
    results.push({
      id: 'mind-nutrients',
      name: 'Mind Nutrients (Invite-Only)',
      tag: 'Profile Fit · 6–7 Builders',
      matchReason: 'High-signal peer learning where 6–7 builders each teach one sharp topic in 10 focused minutes.',
      format: 'Invite-only intimate rooms · 10-min peer talks',
      actionLabel: 'Apply for Invite Allocation',
      actionHref: OUTBOUND_LINKS.mindNutrientsForm,
      isExternal: true,
    })
  } else {
    results.push({
      id: 'impromptu-battles',
      name: 'Weekend Impromptu Debates & Showcases',
      tag: 'Profile Fit · Live Stage',
      matchReason: 'Friendly 2-minute surprise-topic clashes that build stage reflexes and unlock Streak Ladder tiers.',
      format: 'Weekend live clashes · Certified winner badges',
      actionLabel: 'Join Official WhatsApp',
      actionHref: OUTBOUND_LINKS.whatsappCommunity,
      isExternal: true,
      secondaryTo: '/speak',
    })
  }

  // Third recommendation tuned to commitment
  if (answers.commitment === 'weekly') {
    results.push({
      id: 'core-volunteer',
      name: 'National Core Committee Volunteer Path',
      tag: 'High Consistency · Leadership',
      matchReason: 'Your consistent weekly rhythm makes you a strong fit to help host chapters, moderate debates, and lead initiatives.',
      format: 'Leadership tenure · Verified charter benefits',
      actionLabel: 'Explore Benefits Vault',
      actionHref: '/committee/benefits',
      isExternal: false,
    })
  } else {
    results.push({
      id: 'speaker-booth',
      name: '30-Second Speaker Booth (On-Demand)',
      tag: 'Flexible Rhythm · Anytime Practice',
      matchReason: 'Build speaking stamina on your own schedule in 30-second on-device sprints whenever you have 2 minutes.',
      format: 'Browser-native · Zero sign-up required',
      actionLabel: 'Launch 30s Booth',
      actionHref: '/speak',
      isExternal: false,
    })
  }

  return results
}
