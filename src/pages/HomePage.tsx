import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Compass,
  Flame,
  Mic,
  MicOff,
  Sparkles,
  Users,
  Volume2,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { dataService } from '../services/dataService'
import { AudienceSwitcher } from '../components/stage/AudienceSwitcher'
import { StageScrollStory } from '../components/stage/StageScrollStory'
import { VoiceFieldWrapper } from '../components/stage/VoiceFieldWrapper'
import { MagneticButton } from '../components/ui/MagneticButton'
import { StatCounter } from '../components/ui/StatCounter'
import { usePageMeta } from '../hooks/usePageMeta'

export default function HomePage() {
  const { audience, t } = useApp()
  const profile = dataService.getAudienceById(audience)
  const stats = dataService.getVerifiedStats()
  const pillars = dataService.getCorePillars()
  const competitions = dataService.getActiveCompetitions()
  const announcements = dataService.getAnnouncements()
  const marqueeItems = dataService.getMarqueeItems()
  const links = dataService.getOutboundLinks()

  usePageMeta(
    'InteractUp — Official Student Leadership & Public Speaking Community',
    'Official website of InteractUp. India’s student-led leadership & public speaking movement. 5,000+ members across 45+ institutions, 100% free.',
  )

  // Optional opt-in hero microphone amplitude reactivity
  const [micReactive, setMicReactive] = useState(false)
  const [micNotice, setMicNotice] = useState<string | null>(null)
  const [liveAmp, setLiveAmp] = useState(0)
  const amplitudeRef = useRef(0)
  const audioCleanupRef = useRef<(() => void) | null>(null)

  const stopHeroMic = () => {
    audioCleanupRef.current?.()
    audioCleanupRef.current = null
    amplitudeRef.current = 0
    setLiveAmp(0)
    setMicReactive(false)
  }

  const toggleHeroMic = async () => {
    if (micReactive) {
      stopHeroMic()
      return
    }
    setMicNotice(null)
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        setMicNotice('Microphone API unavailable in this browser — field still responds to your pointer.')
        return
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const ctx = new AudioContext()
      const source = ctx.createMediaStreamSource(stream)
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 128
      source.connect(analyser)
      const data = new Uint8Array(analyser.frequencyBinCount)
      let rafId = 0

      const sample = () => {
        analyser.getByteFrequencyData(data)
        let sum = 0
        for (let i = 0; i < data.length; i++) sum += data[i]
        const norm = Math.min(1, sum / (data.length * 110))
        amplitudeRef.current = norm
        setLiveAmp(norm)
        rafId = requestAnimationFrame(sample)
      }
      rafId = requestAnimationFrame(sample)

      audioCleanupRef.current = () => {
        cancelAnimationFrame(rafId)
        stream.getTracks().forEach((tr) => tr.stop())
        void ctx.close()
      }
      setMicReactive(true)
    } catch {
      setMicNotice('Mic permission declined — voice field stays interactive with your pointer.')
    }
  }

  useEffect(() => {
    return () => {
      audioCleanupRef.current?.()
    }
  }, [])

  return (
    <div>
      {/* HERO: THE STAGE */}
      <section className="relative overflow-hidden pt-6 pb-16 sm:pt-10 sm:pb-24 min-h-[82vh] flex flex-col justify-center">
        <VoiceFieldWrapper amplitudeRef={amplitudeRef} liveAmplitude={liveAmp} />

        <div className="stage-container relative z-10 space-y-8">
          {/* Top Audience Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <AudienceSwitcher />

            <button
              type="button"
              onClick={toggleHeroMic}
              className={`self-start lg:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                micReactive
                  ? 'bg-[var(--accent-live-soft)] border-[var(--accent-live)] text-[var(--accent-live)]'
                  : 'bg-[var(--bg-glass)] border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
              }`}
              title="Opt in to let the background particle field pulse with your voice (processed locally only)"
            >
              {micReactive ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 animate-pulse" aria-hidden="true" />
                  <span>Voice Field Live · Stop Mic</span>
                </>
              ) : (
                <>
                  <MicOff className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>React to My Voice (Opt-In)</span>
                </>
              )}
            </button>
          </div>

          {micNotice && (
            <p role="status" className="text-xs font-mono-tech text-[var(--accent-gold)]">
              {micNotice}
            </p>
          )}

          {/* Hero Core Typography */}
          <div className="max-w-4xl space-y-6 pt-2">
            <div className="inline-flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-stage-soft)] border border-[var(--border-accent)] font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-stage)]">
                <span className="w-2 h-2 rounded-full bg-[var(--accent-stage)] animate-pulse-live" />
                {profile.eyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] border border-[var(--border-gold)] font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
                {t.hero.tagline}
              </span>
            </div>

            <motion.h1
              key={audience}
              initial={{ opacity: 0.92, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-display font-extrabold leading-[1.03] tracking-tight"
              style={{ fontSize: 'var(--text-hero)' }}
            >
              {t.hero.heroLine}
            </motion.h1>

            <p
              className="text-[var(--text-secondary)] max-w-2xl leading-relaxed"
              style={{ fontSize: 'var(--text-lead)' }}
            >
              {profile.heroLead}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton to={profile.primaryCta.to} variant="primary" size="lg">
                <Mic className="w-4 h-4" aria-hidden="true" />
                <span>{profile.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton to={profile.secondaryCta.to} variant="outline" size="lg">
                <span>{profile.secondaryCta.label}</span>
              </MagneticButton>

              <MagneticButton
                href={links.whatsappCommunity}
                external
                variant="ghost"
                size="lg"
              >
                <span>Join Official WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          {/* Audience-Tailored Bento Cards */}
          <div className="pt-4">
            <div className="flex items-center justify-between gap-4 mb-3">
              <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {profile.spotlightNote}
              </p>
              <Link
                to="/initiatives"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-stage)] hover:underline"
              >
                Explore all 14+ initiatives <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {profile.featuredCards.map((card, i) => (
                <Link
                  key={card.title}
                  to={card.to}
                  className="stage-card stage-card-interactive p-5 sm:p-6 flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-2.5">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full font-mono-tech text-[11px] uppercase tracking-[0.1em] ${
                        i === 0
                          ? 'bg-[var(--accent-stage-soft)] text-[var(--accent-stage)]'
                          : i === 1
                            ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                            : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {card.badge}
                    </span>
                    <h2 className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)] group-hover:text-[var(--accent-stage)] transition-colors">
                      {card.title}
                    </h2>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent-stage)]">
                    {card.cta}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE OF INITIATIVES */}
      <div
        aria-label="InteractUp movement highlights"
        className="border-y border-[var(--border-hairline)] bg-[var(--bg-elevated)] py-3.5 overflow-hidden"
      >
        <div className="animate-stage-marquee gap-8 items-center">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-3 text-xs sm:text-sm font-mono-tech uppercase tracking-[0.12em] text-[var(--text-secondary)] whitespace-nowrap px-3"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)]" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* VERIFIED IMPACT COUNTERS */}
      <section aria-labelledby="stats-heading" className="stage-section">
        <div className="stage-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                Verified National Footprint
              </span>
              <h2
                id="stats-heading"
                className="font-display font-extrabold"
                style={{ fontSize: 'var(--text-h2)' }}
              >
                Real voices. Real courage. Zero paywalls.
              </h2>
            </div>
            <MagneticButton to="/impact" variant="outline" size="sm">
              <span>Inspect Impact &amp; Partners</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.id} className="stage-card p-6 flex flex-col justify-between gap-3">
                <StatCounter value={stat.value} suffix={stat.suffix} accent={stat.accent} />
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)]">
                    {stat.label}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">{stat.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PINNED 6-CHAPTER SCROLL STORY */}
      <StageScrollStory />

      {/* THREE CORE PILLARS */}
      <section aria-labelledby="pillars-heading" className="stage-section">
        <div className="stage-container">
          <div className="max-w-2xl space-y-2 mb-10">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-stage)]">
              Why 5,000+ Students Stay
            </span>
            <h2
              id="pillars-heading"
              className="font-display font-extrabold"
              style={{ fontSize: 'var(--text-h2)' }}
            >
              Three pillars built for development and genuine happiness.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pillars.map((pillar) => (
              <div key={pillar.id} className="stage-card p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs text-[var(--accent-gold)]">
                      PILLAR {pillar.index}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-subtle)] font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
                      {pillar.stageCue}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl">{pillar.title}</h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-stage)]">
                    {pillar.subtitle}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVE COMPETITIONS & ANNOUNCEMENTS BENTO */}
      <section
        aria-labelledby="live-pulse-heading"
        className="stage-section border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)]/40"
      >
        <div className="stage-container space-y-12">
          {/* Competitions */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-live)]">
                  <Flame className="w-3.5 h-3.5" aria-hidden="true" /> Active Competitions Board
                </span>
                <h2
                  id="live-pulse-heading"
                  className="font-display font-extrabold mt-1"
                  style={{ fontSize: 'var(--text-h2)' }}
                >
                  Don&apos;t just watch. Jump in.
                </h2>
              </div>
              <MagneticButton to="/launchpad" variant="outline" size="sm">
                <span>Launchpad &amp; All Challenges</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </MagneticButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {competitions.map((comp) => (
                <div key={comp.id} className="stage-card stage-card-interactive p-6 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-[var(--accent-stage-soft)] text-[var(--accent-stage)] text-[11px] font-semibold">
                        {comp.status}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                        {comp.badge}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg">{comp.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {comp.description}
                    </p>
                  </div>

                  <MagneticButton
                    href={comp.isExternal ? comp.ctaHref : undefined}
                    to={!comp.isExternal ? comp.ctaHref : undefined}
                    external={comp.isExternal}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    <span>{comp.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </MagneticButton>
                </div>
              ))}
            </div>
          </div>

          {/* Latest Announcements Strip */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-5">
              <h3 className="font-display font-bold text-xl flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[var(--accent-gold)]" aria-hidden="true" />
                Latest Announcements
              </h3>
              <Link to="/announcements" className="text-sm font-semibold text-[var(--accent-stage)] hover:underline">
                View full feed →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {announcements.map((item) => (
                <div key={item.id} className="stage-card p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
                      {item.tag}
                    </span>
                    <h4 className="font-display font-bold text-base leading-snug">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-3">
                      {item.summary}
                    </p>
                  </div>
                  {item.isExternal ? (
                    <a
                      href={item.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-stage)] hover:underline"
                    >
                      {item.ctaLabel} <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      to={item.ctaHref}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-stage)] hover:underline"
                    >
                      {item.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL SPOTLIGHT JOIN CTA */}
      <section className="stage-section">
        <div className="stage-container">
          <div className="stage-card stage-beam-gold p-8 sm:p-12 text-center relative overflow-hidden border-[var(--border-gold)]">
            <div className="max-w-2xl mx-auto space-y-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-mono-tech text-xs uppercase tracking-[0.14em]">
                <Award className="w-3.5 h-3.5" aria-hidden="true" />
                Your Turn On The Mic
              </div>
              <h2
                className="font-display font-extrabold"
                style={{ fontSize: 'var(--text-h2)' }}
              >
                Ready to start before you feel ready?
              </h2>
              <p className="text-[var(--text-secondary)] text-sm sm:text-base">
                Try the 30-second Speaker Booth right now, match into a circle in three questions,
                or step straight into the 5,000+ member WhatsApp community — 100% free.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <MagneticButton to="/speak" variant="primary" size="lg">
                  <Mic className="w-4 h-4" />
                  <span>Open 30s Speaker Booth</span>
                </MagneticButton>
                <MagneticButton to="/circles" variant="gold" size="lg">
                  <Compass className="w-4 h-4" />
                  <span>Find Your Circle</span>
                </MagneticButton>
                <MagneticButton to="/join" variant="outline" size="lg">
                  <Users className="w-4 h-4" />
                  <span>All Join Flows</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
