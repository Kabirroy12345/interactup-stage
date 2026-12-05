export interface CommitteeMember {
  id: string
  name: string
  role: string
  traits: string
  initials: string
  accentHue: 'stage' | 'gold'
  photoPlaceholderNote?: string
}

export interface CommitteeTenure {
  id: string
  label: string
  status: 'active' | 'curation'
  curationNote?: string
  members: CommitteeMember[]
}

export const COMMITTEE_TENURES: CommitteeTenure[] = [
  {
    id: '2026-2027',
    label: 'Tenure 2026 – 2027',
    status: 'active',
    members: [
      { id: 'megha', name: 'Megha', role: 'President', traits: 'Energetic · People-oriented · Cultivated mind', initials: 'MG', accentHue: 'gold' },
      { id: 'farahan', name: 'Farahan', role: 'Core Member', traits: 'Curious Initiator · Vocal Visionary', initials: 'FR', accentHue: 'stage' },
      { id: 'nishita', name: 'Nishita', role: 'Core Member', traits: 'Driven Dreamer · Articulate Organizer', initials: 'NS', accentHue: 'stage' },
      { id: 'indhuja', name: 'Indhuja', role: 'Core Member', traits: 'Dynamic Explorer · Tech Catalyst', initials: 'IN', accentHue: 'stage' },
      { id: 'deven', name: 'Deven', role: 'Core Member', traits: 'Resourceful Strategist · Inspiring Collaborator', initials: 'DV', accentHue: 'stage' },
      { id: 'sai', name: 'Sai', role: 'Core Member', traits: 'Meticulous Planner · Operational Anchor', initials: 'SA', accentHue: 'stage' },
      { id: 'ananya', name: 'Ananya', role: 'Core Member', traits: 'Eloquent Communicator · Community Builder', initials: 'AN', accentHue: 'gold' },
      { id: 'somyaditya', name: 'Somyaditya', role: 'Core Member', traits: 'Proactive Networker · Growth Catalyst', initials: 'SM', accentHue: 'stage' },
      { id: 'vedika', name: 'Vedika', role: 'Core Member', traits: 'Empathetic Mentor · Creative Thinker', initials: 'VD', accentHue: 'gold' },
      { id: 'ankur', name: 'Ankur', role: 'Core Member', traits: 'Dedicated Student Leader · Empowering Peers', initials: 'AK', accentHue: 'stage' },
    ],
  },
  {
    id: '2025-2026',
    label: 'Tenure 2025 – 2026',
    status: 'curation',
    curationNote:
      'Founding & prior tenure roster is currently under curation for our public archive. Verified alumni records will appear here once finalized.',
    members: [],
  },
  {
    id: '2027-2028',
    label: 'Upcoming 2027 – 2028',
    status: 'curation',
    curationNote:
      'Roster under curation — Round 1 volunteer selection is open for student builders ready to lead chapters, debates, and initiatives.',
    members: [],
  },
]

export interface CommitteeBenefit {
  id: string
  code: string
  title: string
  summary: string
  category: 'Credential' | 'Network' | 'Governance'
}

export const COMMITTEE_BENEFITS: CommitteeBenefit[] = [
  {
    id: 'offer-letter',
    code: 'VAULT-01',
    title: 'Official Offer Letter',
    summary: 'Formal National Core Committee appointment letter documenting your mandate and leadership portfolio within the registered NGO.',
    category: 'Credential',
  },
  {
    id: 'tenure-cert',
    code: 'VAULT-02',
    title: 'Certificate of Tenure',
    summary: 'Verified completion certificate recognizing your active leadership term across InteractUp initiatives and chapters.',
    category: 'Credential',
  },
  {
    id: 'lor',
    code: 'VAULT-03',
    title: 'Letter of Recommendation (LOR)',
    summary: 'Personalized recommendation supporting higher-education applications, fellowships, and career transitions based on contribution.',
    category: 'Credential',
  },
  {
    id: 'alum-guild',
    code: 'VAULT-04',
    title: 'Executive Alum Guild',
    summary: 'Lifelong membership in the InteractUp Executive Alum Guild — staying connected with former leaders across campuses and industries.',
    category: 'Network',
  },
  {
    id: 'board-endowment',
    code: 'VAULT-05',
    title: 'Board Share & Endowment Charter',
    summary: 'Long-term stewardship participation aligned with InteractUp’s official Core Committee charter terms (governed strictly by NGO bylaws).',
    category: 'Governance',
  },
  {
    id: 'community-fund',
    code: 'VAULT-06',
    title: 'Community Fund Access',
    summary: 'Eligibility to propose and direct support from the InteractUp Community Fund toward student-led initiatives and local chapters.',
    category: 'Governance',
  },
  {
    id: 'more-privileges',
    code: 'VAULT-07',
    title: 'Additional Core Privileges',
    summary: 'Priority access to flagship summits, University Immersion leadership roles, national hosting opportunities, and direct mentorship.',
    category: 'Network',
  },
]
