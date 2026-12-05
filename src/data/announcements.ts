import { OUTBOUND_LINKS } from './site'

export interface AnnouncementItem {
  id: string
  tag: string
  status: 'Open Slots' | 'City Chapter' | 'Milestone'
  title: string
  summary: string
  highlights: string[]
  ctaLabel: string
  ctaHref: string
  isExternal: boolean
}

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'shweta-fluency-chapters',
    tag: 'Active Slots · Batches Capped at 4',
    status: 'Open Slots',
    title: "Mrs. Shweta Shukla's Fluency Chapters",
    summary:
      'Intimate fluency and stage-confidence chapters capped strictly at 4 students per batch so every participant speaks, receives personalised guidance, and overcomes hesitation safely.',
    highlights: [
      'Strictly capped at 4 learners per batch',
      'Focused on eliminating stage anxiety & filler hesitation',
      '100% free for InteractUp student members',
    ],
    ctaLabel: 'Request Fluency Slot',
    ctaHref: OUTBOUND_LINKS.fluencyRegisterForm,
    isExternal: true,
  },
  {
    id: 'bangalore-connect-circle',
    tag: 'Offline City Chapter',
    status: 'City Chapter',
    title: 'Bangalore Connect Circle Meetup',
    summary:
      'Bringing our zero-ego online community offline in Bangalore — authentic conversations, peer bonding games, and genuine friendships beyond screens and LinkedIn bios.',
    highlights: [
      'Curated wellness & authentic bonding format',
      'Open to students, MBAs, founders & creatives in Bengaluru',
      'Request your invite directly via the official community',
    ],
    ctaLabel: 'Request Meetup Invite',
    ctaHref: OUTBOUND_LINKS.whatsappCommunity,
    isExternal: true,
  },
  {
    id: 'five-thousand-milestone',
    tag: 'National Movement Milestone',
    status: 'Milestone',
    title: 'InteractUp Crosses 5,000+ Members Across 45+ Institutions',
    summary:
      'What started as a safe room for nervous speakers has grown into a registered national-level NGO empowering 5,000+ builders — with 400+ casing outlines solved and 300+ students helped past stage anxiety.',
    highlights: [
      '5,000+ active student members nationwide',
      '400+ collaborative casing outlines solved',
      '300+ students supported past stage anxiety',
    ],
    ctaLabel: 'Explore National Impact',
    ctaHref: '/impact',
    isExternal: false,
  },
]
