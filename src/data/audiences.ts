export type AudienceId = 'student' | 'college' | 'brand' | 'founder' | 'curious'

export interface AudienceProfile {
  id: AudienceId
  label: string
  shortLabel: string
  eyebrow: string
  heroLead: string
  primaryCta: { label: string; to: string }
  secondaryCta: { label: string; to: string; external?: boolean }
  spotlightNote: string
  sectionOrder: Array<'booth' | 'circles' | 'streak' | 'immersion' | 'impact' | 'launchpad' | 'competitions' | 'announcements'>
  featuredCards: Array<{
    badge: string
    title: string
    description: string
    to: string
    cta: string
  }>
}

export const AUDIENCES: AudienceProfile[] = [
  {
    id: 'student',
    label: "I'm a Student",
    shortLabel: 'Student',
    eyebrow: 'STUDENT TRACK · 100% FREE ECOSYSTEM',
    heroLead:
      'Beat stage fear in 30 seconds, match into a zero-ego peer circle, earn LinkedIn-verifiable streak certificates, and make friends who genuinely root for you.',
    primaryCta: { label: 'Step Into 30s Speak Booth', to: '/speak' },
    secondaryCta: { label: 'Find Your Circle', to: '/circles' },
    spotlightNote: 'Tailored for students: Speak Booth & Circle Matcher surfaced first.',
    sectionOrder: ['booth', 'circles', 'streak', 'competitions', 'announcements', 'launchpad', 'immersion', 'impact'],
    featuredCards: [
      {
        badge: 'Flagship Live Tool',
        title: '30-Second Speaker Booth',
        description:
          'Get a random topic, watch your live audio waveform, see instant WPM & filler diagnostics, and export a shareable scorecard. Audio stays 100% on your device.',
        to: '/speak',
        cta: 'Take the 30s Mic',
      },
      {
        badge: '3-Question Matcher',
        title: 'Find Your Circle',
        description:
          'Tell us your profile, top priority, and weekly bandwidth — get matched to Fluency Chapters, Connect Circles, Casing, or Weekend Showcases.',
        to: '/circles',
        cta: 'Start 30s Matcher',
      },
      {
        badge: 'Proof of Growth',
        title: 'Streak Ladder & LinkedIn Builder',
        description:
          'Test how a tough round pauses rather than resets your streak, then turn any milestone into a sharp LinkedIn post in seconds.',
        to: '/streak',
        cta: 'Open Streak Arena',
      },
    ],
  },
  {
    id: 'college',
    label: 'College / Faculty',
    shortLabel: 'College',
    eyebrow: 'CAMPUS & INSTITUTIONAL TRACK · 45+ INSTITUTIONS',
    heroLead:
      'Bring structured public speaking, campus chapters, and our New Delhi University Immersion Program to your cohort — combining live market challenges, strategic mind games, and soft-skill development.',
    primaryCta: { label: 'Explore University Immersion', to: '/immersion' },
    secondaryCta: { label: 'Request Campus Chapter', to: '/join?intent=college' },
    spotlightNote: 'Tailored for colleges: University Immersion, Campus Chapters & National Footprint first.',
    sectionOrder: ['immersion', 'impact', 'competitions', 'booth', 'announcements', 'circles', 'streak', 'launchpad'],
    featuredCards: [
      {
        badge: 'New Delhi Edition',
        title: 'University Immersion Program',
        description:
          'Customizable 2–7 day experiential immersion in New Delhi featuring live Delhi market challenges, 10 strategic mind games, workshops, and cohort debriefs.',
        to: '/immersion',
        cta: 'View Immersion Curriculum',
      },
      {
        badge: 'Campus Network',
        title: 'Start a Campus Chapter',
        description:
          'Connect your placement cell, debating society, or student council with InteractUp’s 45+ institution network — 100% free for students.',
        to: '/join?intent=college',
        cta: 'Request Campus Chapter',
      },
      {
        badge: 'National Footprint',
        title: 'Impact & Institutional Outcomes',
        description:
          '5,000+ student builders, 400+ casing outlines solved, and 300+ students supported past stage anxiety.',
        to: '/impact',
        cta: 'Inspect Reach & Formats',
      },
    ],
  },
  {
    id: 'brand',
    label: 'Brand / Partner',
    shortLabel: 'Brand',
    eyebrow: 'BRAND & PARTNERSHIP TRACK · PAN-INDIA YOUTH MOVEMENT',
    heroLead:
      'Engage 5,000+ articulate, ambitious student builders across 45+ institutions through high-trust debates, casing challenges, workshops, and campus showcases.',
    primaryCta: { label: 'Explore Impact & Formats', to: '/impact' },
    secondaryCta: { label: 'Start Partnership Conversation', to: '/impact#partner-request' },
    spotlightNote: 'Tailored for brands: Reach metrics, collaboration formats & gallery proof first.',
    sectionOrder: ['impact', 'competitions', 'announcements', 'immersion', 'booth', 'launchpad', 'circles', 'streak'],
    featuredCards: [
      {
        badge: 'Verified Reach',
        title: 'National Impact & Audience',
        description:
          '5,000+ active members across 45+ institutions and 14+ active initiatives spanning MBAs, undergrads, CAs, engineers, and early founders.',
        to: '/impact',
        cta: 'View Collaboration Formats',
      },
      {
        badge: 'Live Activations',
        title: 'Co-Host Competitions & Casing',
        description:
          'Sponsor problem statements for Collaborative Casing Challenges (400+ outlines solved) or flagship impromptu debate showcases.',
        to: '/launchpad',
        cta: 'See Active Competitions',
      },
      {
        badge: 'Community Archive',
        title: 'Live Experience Gallery',
        description:
          'Browse Leader Talks, Debates & Battles, Reels & Clips, and Workshops & Meetups across the movement.',
        to: '/gallery',
        cta: 'Explore Gallery',
      },
    ],
  },
  {
    id: 'founder',
    label: 'Founder / Builder',
    shortLabel: 'Founder',
    eyebrow: 'BUILDERS & FOUNDERS TRACK · ZERO-EGO ROOMS',
    heroLead:
      'Test your MVP with sharp peers, find committed co-founders at Startup Launchpad, and sharpen your thinking in invite-only 6–7 person Mind Nutrients rooms.',
    primaryCta: { label: 'Enter Startup Launchpad', to: '/launchpad' },
    secondaryCta: { label: 'Apply to Mind Nutrients', to: '/launchpad#mind-nutrients' },
    spotlightNote: 'Tailored for founders: Startup Launchpad & Mind Nutrients surfaced first.',
    sectionOrder: ['launchpad', 'booth', 'competitions', 'circles', 'impact', 'announcements', 'streak', 'immersion'],
    featuredCards: [
      {
        badge: 'Co-Founder Matching',
        title: 'Startup Launchpad',
        description:
          'MVP testing, co-founder matchmaking, and founder pitch check-ins inside a high-trust student & early-builder network.',
        to: '/launchpad',
        cta: 'Open Startup Launchpad',
      },
      {
        badge: 'Invite-Only · 6–7 Builders',
        title: 'Mind Nutrients',
        description:
          'Intimate intellectual rooms where 6–7 curious builders each teach one high-signal topic in 10 crisp minutes.',
        to: '/launchpad#mind-nutrients',
        cta: 'Apply for Invite',
      },
      {
        badge: 'Pitch Rehearsal',
        title: '30-Second Elevator Booth',
        description:
          'Sharpen your 30-second pitch clarity, eliminate filler words, and measure speaking pace right in your browser.',
        to: '/speak',
        cta: 'Rehearse Your Pitch',
      },
    ],
  },
  {
    id: 'curious',
    label: 'Just curious',
    shortLabel: 'Just curious',
    eyebrow: 'WELCOME TO THE STAGE · REGISTERED NATIONAL NGO',
    heroLead:
      'Scroll the six-chapter story of how nervous talkers become national leaders, test our 30-second mic with zero sign-up, and see why 5,000+ students call this home.',
    primaryCta: { label: 'Walk The Stage Below', to: '#stage-story' },
    secondaryCta: { label: 'Try the 30s Mic (No Sign-Up)', to: '/speak' },
    spotlightNote: 'Full story view: Scroll-driven chapters, pillars & interactive highlights.',
    sectionOrder: ['booth', 'circles', 'streak', 'competitions', 'announcements', 'launchpad', 'immersion', 'impact'],
    featuredCards: [
      {
        badge: 'Zero Sign-Up Demo',
        title: 'Try the 30-Second Speaker Booth',
        description:
          'Experience InteractUp immediately: spin a spontaneous prompt, speak for 30 seconds, and see your fluency diagnostic card.',
        to: '/speak',
        cta: 'Try the Mic',
      },
      {
        badge: '14+ Programs',
        title: 'Explore All Initiatives',
        description:
          'From Mrs. Shweta Shukla’s 4-seat Fluency Chapters to Bangalore Connect Circle and Mind Nutrients.',
        to: '/initiatives',
        cta: 'Browse Initiatives',
      },
      {
        badge: 'Student Leadership',
        title: 'National Core Committee',
        description:
          'Explore the 3D orbital stage of the student leaders running InteractUp and the transparent Benefits Vault.',
        to: '/committee',
        cta: 'Meet the Committee',
      },
    ],
  },
]
