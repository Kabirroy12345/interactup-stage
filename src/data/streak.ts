export interface StreakTier {
  level: number
  id: string
  name: string
  winsRequired: number
  metal: 'starter' | 'bronze' | 'silver' | 'gold'
  color: string
  unlockNote: string
}

export const STREAK_TIERS: StreakTier[] = [
  {
    level: 0,
    id: 'newcomer',
    name: 'Newcomer',
    winsRequired: 0,
    metal: 'starter',
    color: '#8496B4',
    unlockNote: 'Step onto your first InteractUp stage to ignite your streak.',
  },
  {
    level: 1,
    id: 'bronze-2',
    name: 'Bronze II',
    winsRequired: 1,
    metal: 'bronze',
    color: '#CD7F32',
    unlockNote: 'First verified speaking win logged. Streak shield armed.',
  },
  {
    level: 2,
    id: 'bronze-1',
    name: 'Bronze I',
    winsRequired: 2,
    metal: 'bronze',
    color: '#E09A52',
    unlockNote: 'Consistent impromptu presence unlocked.',
  },
  {
    level: 3,
    id: 'silver-2',
    name: 'Silver II',
    winsRequired: 3,
    metal: 'silver',
    color: '#CBD5E1',
    unlockNote: 'LinkedIn-verifiable Silver tier credential unlocked.',
  },
  {
    level: 4,
    id: 'silver-1',
    name: 'Silver I',
    winsRequired: 4,
    metal: 'silver',
    color: '#E2E8F0',
    unlockNote: 'Recognised across pan-India debate cohorts.',
  },
  {
    level: 5,
    id: 'gold-2',
    name: 'Gold II',
    winsRequired: 5,
    metal: 'gold',
    color: '#F5B73B',
    unlockNote: 'Elite national orator status & featured spotlight.',
  },
  {
    level: 6,
    id: 'gold-1',
    name: 'Gold I (Max)',
    winsRequired: 6,
    metal: 'gold',
    color: '#FFD166',
    unlockNote: 'Summit tier achieved — verified National Stage Leader certificate.',
  },
]

export interface LinkedInAccomplishment {
  id: string
  label: string
  hashtag: string
}

export const LINKEDIN_ACCOMPLISHMENTS: LinkedInAccomplishment[] = [
  {
    id: 'fluency',
    label: 'Completed a Fluency Chapter speaking session',
    hashtag: '#PublicSpeaking',
  },
  {
    id: 'streak',
    label: 'Unlocked a verified Streak Rewards Certificate',
    hashtag: '#StageConfidence',
  },
  {
    id: 'casing',
    label: 'Solved a collaborative business casing challenge',
    hashtag: '#CaseCompetitions',
  },
  {
    id: 'wellness',
    label: 'Shared an authentic milestone in Connect Circle',
    hashtag: '#StudentCommunity',
  },
  {
    id: 'startup',
    label: 'Pitched a venture idea at Startup Launchpad',
    hashtag: '#StudentFounders',
  },
]

export type PostTone = 'reflective' | 'punchy' | 'builder'

export function generateLinkedInPost(
  accomplishmentId: string,
  oneSentenceWin: string,
  tone: PostTone,
): string {
  const item =
    LINKEDIN_ACCOMPLISHMENTS.find((a) => a.id === accomplishmentId) ?? LINKEDIN_ACCOMPLISHMENTS[0]
  const win =
    oneSentenceWin.trim() ||
    'I stepped up to speak on a surprise topic without overthinking every word.'

  if (tone === 'punchy') {
    return [
      `You don't have to be great to start — you have to start to be great.`,
      ``,
      `This week with InteractUp, I ${item.label.toLowerCase()}.`,
      `My real win: ${win}`,
      ``,
      `No stiff networking. No fear of slipping up (even InteractUp's streak system pauses on a tough round instead of resetting you to zero). Just real reps with ambitious peers across 45+ institutions.`,
      ``,
      `On to the next mic.`,
      ``,
      `#InteractUp ${item.hashtag} #StudentLeadership #CommunicationSkills #GrowthMindset`,
    ].join('\n')
  }

  if (tone === 'builder') {
    return [
      `Shipping confidence like a skill, one rep at a time.`,
      ``,
      `Milestone logged at InteractUp: ${item.label}.`,
      `What actually happened: ${win}`,
      ``,
      `What makes this 100% free, student-led NGO different is the room itself — supportive peers, structured feedback, and zero card-swapping ego.`,
      ``,
      `Grateful to everyone in the cohort who pushed me to take the stage.`,
      ``,
      `#InteractUp ${item.hashtag} #Leadership #PeerLearning #YouthMovement`,
    ].join('\n')
  }

  return [
    `A few weeks ago, speaking in front of a new room felt intimidating.`,
    ``,
    `Today, I ${item.label.toLowerCase()} with InteractUp — and here is the moment that stayed with me:`,
    `"${win}"`,
    ``,
    `Confidence doesn't show up before you start. It grows in rooms where people genuinely want you to find your voice. Proud to be learning alongside 5,000+ student builders across India.`,
    ``,
    `#InteractUp ${item.hashtag} #ConquerStageFear #StudentLeadership #AuthenticNetworking`,
  ].join('\n')
}
