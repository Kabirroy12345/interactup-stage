export type GalleryFilter =
  | 'All'
  | 'Leader Talks'
  | 'Debates & Battles'
  | 'Reels & Clips'
  | 'Workshops & Meetups'

export interface GalleryItem {
  id: string
  title: string
  category: Exclude<GalleryFilter, 'All'>
  format: string
  description: string
  takeaway: string
  accent: 'stage' | 'gold' | 'live'
  mediaNote: string
}

export const GALLERY_FILTERS: GalleryFilter[] = [
  'All',
  'Leader Talks',
  'Debates & Battles',
  'Reels & Clips',
  'Workshops & Meetups',
]

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'mock-press-reel',
    title: 'Mock Press: Samay Raina Simulation',
    category: 'Reels & Clips',
    format: 'Interactive Press Room Clip',
    description: 'High-energy mock press conference training quick wit, composure under rapid-fire questions, and audience command.',
    takeaway: 'Tests poise, humour, and spontaneous framing under pressure.',
    accent: 'live',
    mediaNote: 'Archive reel slot — attach official video/reel embed URL in src/data/gallery.ts.',
  },
  {
    id: 'inspire-agam',
    title: 'Inspire Talk: Agam Agarwal',
    category: 'Leader Talks',
    format: 'Community Fireside Session',
    description: 'Candid peer conversation on clarity of thought, self-belief, and taking initiative early in your career journey.',
    takeaway: 'Zero-ego Q&A connecting ambitious students with real-world builders.',
    accent: 'stage',
    mediaNote: 'Live archive item verified from interactup.in gallery.',
  },
  {
    id: 'inspire-rajeev',
    title: 'Inspire Talk: Rajeev',
    category: 'Leader Talks',
    format: 'Leadership Fireside',
    description: 'Interactive talk unpacking communication habits, resilience, and leadership lessons for students stepping onto bigger stages.',
    takeaway: 'Actionable communication frameworks shared directly with members.',
    accent: 'gold',
    mediaNote: 'Live archive item verified from interactup.in gallery.',
  },
  {
    id: 'cfa-talk',
    title: 'CFA & Finance Career Talk',
    category: 'Leader Talks',
    format: 'Domain Deep-Dive',
    description: 'Peer-led orientation for finance and MBA aspirants exploring structured preparation alongside soft-skill mastery.',
    takeaway: 'Bridges analytical depth with articulate executive delivery.',
    accent: 'stage',
    mediaNote: 'Live archive item verified from interactup.in gallery.',
  },
  {
    id: 'intense-speaking-battle',
    title: 'Intense Speaking Battle',
    category: 'Debates & Battles',
    format: 'Impromptu Stage Clash',
    description: 'Head-to-head spontaneous speaking rounds where participants defend unexpected viewpoints in front of a live supportive peer room.',
    takeaway: 'Builds instant mental structuring and vocal presence.',
    accent: 'live',
    mediaNote: 'Live archive item verified from interactup.in gallery.',
  },
  {
    id: 'orators-arena',
    title: "Orator's Arena",
    category: 'Debates & Battles',
    format: 'Certified Debate Showcase',
    description: 'Flagship speaking showcase feeding directly into InteractUp’s Certificate Streak Ladder tiers.',
    takeaway: 'Earn verifiable streak progression with every brave round.',
    accent: 'gold',
    mediaNote: 'Live archive item verified from interactup.in gallery.',
  },
  {
    id: 'hustle-market',
    title: 'Hustle & Market Masterclass',
    category: 'Workshops & Meetups',
    format: 'Applied Workshop',
    description: 'Hands-on session dissecting market thinking, problem framing, and pitching ideas clearly to diverse audiences.',
    takeaway: 'Practical frameworks used inside Casing Challenges & Immersion.',
    accent: 'stage',
    mediaNote: 'Live archive item verified from interactup.in gallery.',
  },
  {
    id: 'cv-review',
    title: 'Peer CV Review Workshop',
    category: 'Workshops & Meetups',
    format: 'Career Readiness Clinic',
    description: 'Supportive peer-and-senior review clinic helping students articulate impact, projects, and leadership stories clearly.',
    takeaway: 'Transforms vague bullet points into confident interview stories.',
    accent: 'stage',
    mediaNote: 'Live archive item verified from interactup.in gallery.',
  },
  {
    id: 'bangalore-meetup',
    title: 'Bangalore Connect Circle Meetup',
    category: 'Workshops & Meetups',
    format: 'Offline City Chapter',
    description: 'In-person wellness and authentic bonding meetup bringing InteractUp online peers together in Bangalore.',
    takeaway: 'Proof that zero-ego online circles turn into real-world friendships.',
    accent: 'gold',
    mediaNote: 'Live archive item verified from interactup.in gallery.',
  },
]
