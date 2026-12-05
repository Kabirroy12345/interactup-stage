export interface BoothTopic {
  id: string
  category: 'Stage & Confidence' | 'Debate Clash' | 'Founder Pitch' | 'Campus & Life'
  prompt: string
  keywords: string[]
}

export const BOOTH_TOPICS: BoothTopic[] = [
  {
    id: 'first-step',
    category: 'Stage & Confidence',
    prompt: 'Why starting imperfectly beats waiting to feel ready.',
    keywords: ['start', 'starting', 'imperfect', 'ready', 'action', 'fear', 'confidence', 'practice', 'progress', 'habit', 'begin', 'first'],
  },
  {
    id: 'ai-classrooms',
    category: 'Debate Clash',
    prompt: 'Should colleges ban AI tools in assignments or teach students to build with them?',
    keywords: ['ai', 'college', 'colleges', 'students', 'ban', 'teach', 'tools', 'learning', 'assignments', 'skills', 'future', 'critical', 'thinking'],
  },
  {
    id: 'real-networking',
    category: 'Campus & Life',
    prompt: 'What separates a real friendship from transactional networking in college?',
    keywords: ['friendship', 'friends', 'network', 'networking', 'real', 'genuine', 'trust', 'support', 'college', 'transactional', 'help', 'value', 'people'],
  },
  {
    id: 'stage-fear',
    category: 'Stage & Confidence',
    prompt: 'One moment you spoke up even when your voice was shaking — what changed?',
    keywords: ['voice', 'fear', 'nervous', 'stage', 'spoke', 'speaking', 'courage', 'brave', 'confidence', 'moment', 'change', 'audience', 'mic'],
  },
  {
    id: 'campus-startup',
    category: 'Founder Pitch',
    prompt: 'Pitch a simple student problem on your campus that deserves a real solution.',
    keywords: ['problem', 'campus', 'students', 'solution', 'build', 'product', 'startup', 'users', 'value', 'idea', 'solve', 'team', 'college'],
  },
  {
    id: 'short-form-attention',
    category: 'Debate Clash',
    prompt: 'Are 30-second reels killing deep thinking, or teaching sharper storytelling?',
    keywords: ['reels', 'attention', 'story', 'storytelling', 'short', 'deep', 'thinking', 'focus', 'content', 'communication', 'clear', 'audience'],
  },
  {
    id: 'leadership-title',
    category: 'Stage & Confidence',
    prompt: 'Can you lead a room without holding an official title?',
    keywords: ['lead', 'leader', 'leadership', 'title', 'influence', 'room', 'listen', 'action', 'responsibility', 'initiative', 'team', 'trust'],
  },
  {
    id: 'mental-wellness',
    category: 'Campus & Life',
    prompt: 'Why ambitious students need safe spaces where they do not have to perform.',
    keywords: ['wellness', 'safe', 'space', 'ambitious', 'students', 'pressure', 'burnout', 'mental', 'health', 'honest', 'support', 'community', 'circle'],
  },
  {
    id: 'case-study-skill',
    category: 'Founder Pitch',
    prompt: 'Explain a brand you admire and the single decision that made it stand out.',
    keywords: ['brand', 'decision', 'market', 'customers', 'trust', 'product', 'design', 'strategy', 'growth', 'experience', 'quality', 'stand'],
  },
  {
    id: 'ten-minute-teach',
    category: 'Campus & Life',
    prompt: 'If you had 10 minutes to teach 6 peers any skill you love, what would it be and why?',
    keywords: ['teach', 'minutes', 'skill', 'learn', 'peers', 'share', 'curiosity', 'practice', 'topic', 'useful', 'explain', 'simple'],
  },
]

export const FILLER_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: 'um', regex: /\b(um+|umm+)\b/gi },
  { label: 'uh', regex: /\b(uh+|uhh+|er+|erm+)\b/gi },
  { label: 'like', regex: /\blike\b/gi },
  { label: 'you know', regex: /\byou know\b/gi },
  { label: 'actually', regex: /\bactually\b/gi },
  { label: 'basically', regex: /\bbasically\b/gi },
  { label: 'literally', regex: /\bliterally\b/gi },
  { label: 'so yeah', regex: /\bso yeah\b/gi },
  { label: 'kind of', regex: /\b(kind of|sort of)\b/gi },
]

export interface BoothScorecard {
  fluencyScore: number
  wpm: number
  paceBand: 'Too Slow' | 'Steady' | 'Stage Ideal' | 'Fast' | 'Rushed'
  paceScore: number
  wordCount: number
  fillerCount: number
  fillerBreakdown: Record<string, number>
  fillerCleanlinessScore: number
  relevanceScore: number
  matchedKeywords: string[]
  elapsedSeconds: number
  transcript: string
  topic: BoothTopic
  verdict: string
}

const STOPWORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'this', 'from', 'have', 'your', 'about', 'what', 'when',
  'where', 'which', 'their', 'there', 'they', 'would', 'could', 'should', 'into', 'than', 'then',
  'them', 'just', 'more', 'some', 'very', 'been', 'being', 'over', 'also', 'only', 'even', 'most',
])

export function analyzeSpeech(
  transcript: string,
  topic: BoothTopic,
  elapsedSeconds: number,
): BoothScorecard {
  const cleanText = transcript.trim()
  const words = cleanText ? cleanText.split(/\s+/).filter(Boolean) : []
  const wordCount = words.length
  const safeSeconds = Math.max(elapsedSeconds, 5)
  const wpm = wordCount === 0 ? 0 : Math.round(wordCount / (safeSeconds / 60))

  // 1. Pace score (0-100): ideal speaking pace on stage is 110-160 WPM
  let paceBand: BoothScorecard['paceBand'] = 'Stage Ideal'
  let paceScore = 100
  if (wordCount < 6) {
    paceBand = 'Too Slow'
    paceScore = Math.min(40, wordCount * 7)
  } else if (wpm < 80) {
    paceBand = 'Too Slow'
    paceScore = Math.max(40, Math.round((wpm / 80) * 72))
  } else if (wpm < 110) {
    paceBand = 'Steady'
    paceScore = Math.round(75 + ((wpm - 80) / 30) * 20)
  } else if (wpm <= 160) {
    paceBand = 'Stage Ideal'
    paceScore = 100
  } else if (wpm <= 190) {
    paceBand = 'Fast'
    paceScore = Math.round(95 - ((wpm - 160) / 30) * 18)
  } else {
    paceBand = 'Rushed'
    paceScore = Math.max(52, Math.round(77 - (wpm - 190) * 0.4))
  }

  // 2. Filler count & cleanliness (0-100)
  const fillerBreakdown: Record<string, number> = {}
  let fillerCount = 0
  for (const fp of FILLER_PATTERNS) {
    const matches = cleanText.match(fp.regex)
    if (matches && matches.length > 0) {
      fillerBreakdown[fp.label] = matches.length
      fillerCount += matches.length
    }
  }
  const fillerRate = wordCount > 0 ? fillerCount / wordCount : 0
  const fillerCleanlinessScore =
    wordCount === 0 ? 0 : Math.max(20, Math.round(100 - Math.min(80, fillerRate * 420)))

  // 3. Topic relevance via keyword + stem overlap (0-100)
  const normalizedWords = new Set(
    cleanText
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOPWORDS.has(w)),
  )
  const promptWords = topic.prompt
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 3 && !STOPWORDS.has(w))
  const targetKeywords = Array.from(new Set([...topic.keywords, ...promptWords]))
  const matchedKeywords = targetKeywords.filter((kw) => {
    const stem = kw.slice(0, Math.max(4, kw.length - 2))
    for (const spoken of normalizedWords) {
      if (spoken === kw || spoken.startsWith(stem) || kw.startsWith(spoken)) return true
    }
    return false
  })

  const relevanceScore =
    wordCount === 0
      ? 0
      : Math.min(100, Math.round(35 + Math.min(6, matchedKeywords.length) * 10.8))

  // 4. Transparent weighted Fluency Score: 40% Pace + 35% Filler Cleanliness + 25% Relevance
  const fluencyScore =
    wordCount === 0
      ? 0
      : Math.round(paceScore * 0.4 + fillerCleanlinessScore * 0.35 + relevanceScore * 0.25)

  let verdict = 'You showed up and claimed the mic — now run one more round to sharpen flow.'
  if (fluencyScore >= 86) {
    verdict = 'Stage-ready command! Crisp pace, minimal fillers, and strong anchor on the topic.'
  } else if (fluencyScore >= 72) {
    verdict = 'Confident delivery with clear ideas. Trim a couple of pauses/fillers to hit 85+.'
  } else if (fluencyScore >= 55) {
    verdict = 'Solid brave take! Anchor your opening sentence directly to the prompt for an instant boost.'
  }

  return {
    fluencyScore,
    wpm,
    paceBand,
    paceScore,
    wordCount,
    fillerCount,
    fillerBreakdown,
    fillerCleanlinessScore,
    relevanceScore,
    matchedKeywords: matchedKeywords.slice(0, 8),
    elapsedSeconds: Math.round(elapsedSeconds),
    transcript: cleanText,
    topic,
    verdict,
  }
}
