/**
 * Data Access Layer (Swap-Ready for Firebase Firestore / Headless CMS)
 *
 * All UI views consume data through this clean adapter rather than coupling directly
 * to any database client. To plug in Firebase Firestore or Sanity/Strapi later,
 * replace the static module returns below with async fetches + cache hydration.
 */

import { ANNOUNCEMENTS, type AnnouncementItem } from '../data/announcements'
import { AUDIENCES, type AudienceId, type AudienceProfile } from '../data/audiences'
import { BOOTH_TOPICS, type BoothTopic } from '../data/booth'
import { CIRCLE_QUESTIONS, matchCircles, type CircleQuestion, type CircleRecommendation } from '../data/circles'
import {
  COMMITTEE_BENEFITS,
  COMMITTEE_TENURES,
  type CommitteeBenefit,
  type CommitteeTenure,
} from '../data/committee'
import { GALLERY_FILTERS, GALLERY_ITEMS, type GalleryFilter, type GalleryItem } from '../data/gallery'
import { COLLABORATION_FORMATS, IMPACT_PRINCIPLES, type CollaborationFormat } from '../data/impact'
import {
  DELHI_LANDMARKS_FEATURED,
  DELHI_LANDMARKS_MORE,
  IMMERSION_COMPETENCIES,
  IMMERSION_METRICS,
  IMMERSION_WORKSHOPS,
  ITINERARY_TABS,
  MIND_GAMES,
  PEDAGOGY_STAGES,
} from '../data/immersion'
import { INITIATIVES, type InitiativeItem } from '../data/initiatives'
import {
  ACTIVE_COMPETITIONS,
  MIND_NUTRIENTS_STEPS,
  STARTUP_GUIDELINES,
  type ActiveCompetition,
} from '../data/launchpad'
import {
  CORE_PILLARS,
  MARQUEE_ITEMS,
  OUTBOUND_LINKS,
  SITE_META,
  STAGE_CHAPTERS,
  VERIFIED_STATS,
  VOLUNTEER_MESSAGE,
  VOLUNTEER_WHATSAPP_URL,
  type Pillar,
  type ScrollChapter,
  type VerifiedStat,
} from '../data/site'
import { LINKEDIN_ACCOMPLISHMENTS, STREAK_TIERS, type LinkedInAccomplishment, type StreakTier } from '../data/streak'

export interface InteractUpRepository {
  getSiteMeta(): typeof SITE_META
  getOutboundLinks(): typeof OUTBOUND_LINKS
  getVolunteerFlow(): { message: string; whatsappUrl: string }
  getVerifiedStats(): VerifiedStat[]
  getCorePillars(): Pillar[]
  getStageChapters(): ScrollChapter[]
  getMarqueeItems(): string[]
  getAudiences(): AudienceProfile[]
  getAudienceById(id: AudienceId): AudienceProfile
  getBoothTopics(): BoothTopic[]
  getCircleQuestions(): CircleQuestion[]
  computeCircleMatches(answers: { profile: string; priority: string; commitment: string }): CircleRecommendation[]
  getStreakTiers(): StreakTier[]
  getLinkedInAccomplishments(): LinkedInAccomplishment[]
  getCommitteeTenures(): CommitteeTenure[]
  getCommitteeBenefits(): CommitteeBenefit[]
  getCollaborationFormats(): CollaborationFormat[]
  getImpactPrinciples(): typeof IMPACT_PRINCIPLES
  getInitiatives(): InitiativeItem[]
  getGallery(): { filters: GalleryFilter[]; items: GalleryItem[] }
  getAnnouncements(): AnnouncementItem[]
  getActiveCompetitions(): ActiveCompetition[]
  getLaunchpadContent(): {
    guidelines: typeof STARTUP_GUIDELINES
    mindNutrientsSteps: typeof MIND_NUTRIENTS_STEPS
  }
  getImmersionData(): {
    metrics: typeof IMMERSION_METRICS
    pedagogy: typeof PEDAGOGY_STAGES
    competencies: typeof IMMERSION_COMPETENCIES
    workshops: typeof IMMERSION_WORKSHOPS
    mindGames: typeof MIND_GAMES
    landmarksFeatured: typeof DELHI_LANDMARKS_FEATURED
    landmarksMore: typeof DELHI_LANDMARKS_MORE
    itinerary: typeof ITINERARY_TABS
  }
}

export const dataService: InteractUpRepository = {
  getSiteMeta: () => SITE_META,
  getOutboundLinks: () => OUTBOUND_LINKS,
  getVolunteerFlow: () => ({ message: VOLUNTEER_MESSAGE, whatsappUrl: VOLUNTEER_WHATSAPP_URL }),
  getVerifiedStats: () => VERIFIED_STATS,
  getCorePillars: () => CORE_PILLARS,
  getStageChapters: () => STAGE_CHAPTERS,
  getMarqueeItems: () => MARQUEE_ITEMS,
  getAudiences: () => AUDIENCES,
  getAudienceById: (id) => AUDIENCES.find((a) => a.id === id) ?? AUDIENCES[0],
  getBoothTopics: () => BOOTH_TOPICS,
  getCircleQuestions: () => CIRCLE_QUESTIONS,
  computeCircleMatches: (answers) => matchCircles(answers),
  getStreakTiers: () => STREAK_TIERS,
  getLinkedInAccomplishments: () => LINKEDIN_ACCOMPLISHMENTS,
  getCommitteeTenures: () => COMMITTEE_TENURES,
  getCommitteeBenefits: () => COMMITTEE_BENEFITS,
  getCollaborationFormats: () => COLLABORATION_FORMATS,
  getImpactPrinciples: () => IMPACT_PRINCIPLES,
  getInitiatives: () => INITIATIVES,
  getGallery: () => ({ filters: GALLERY_FILTERS, items: GALLERY_ITEMS }),
  getAnnouncements: () => ANNOUNCEMENTS,
  getActiveCompetitions: () => ACTIVE_COMPETITIONS,
  getLaunchpadContent: () => ({
    guidelines: STARTUP_GUIDELINES,
    mindNutrientsSteps: MIND_NUTRIENTS_STEPS,
  }),
  getImmersionData: () => ({
    metrics: IMMERSION_METRICS,
    pedagogy: PEDAGOGY_STAGES,
    competencies: IMMERSION_COMPETENCIES,
    workshops: IMMERSION_WORKSHOPS,
    mindGames: MIND_GAMES,
    landmarksFeatured: DELHI_LANDMARKS_FEATURED,
    landmarksMore: DELHI_LANDMARKS_MORE,
    itinerary: ITINERARY_TABS,
  }),
}
