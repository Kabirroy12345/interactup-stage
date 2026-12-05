import { useEffect, useRef, useState } from 'react'
import Matter from 'matter-js'
import { RotateCcw, Sparkles } from 'lucide-react'
import { soundEngine } from '../../utils/soundEngine'

const STICKERS = [
  { text: '30s Speaker Booth', bg: '#00E5FF', fg: '#060911' },
  { text: '5,000+ Builders', bg: '#F5B73B', fg: '#060911' },
  { text: '45+ Institutions', bg: '#131C31', fg: '#F4F7FB' },
  { text: 'Fluency Max 4', bg: '#00E5FF', fg: '#060911' },
  { text: 'Zero Ego', bg: '#22D3A6', fg: '#060911' },
  { text: '100% Free NGO', bg: '#F5B73B', fg: '#060911' },
  { text: 'Pause-Safe Streak', bg: '#131C31', fg: '#00E5FF' },
  { text: 'Mind Nutrients', bg: '#131C31', fg: '#F5B73B' },
  { text: '400+ Cases Solved', bg: '#FF3B6B', fg: '#FFFFFF' },
  { text: 'New Delhi Immersion', bg: '#131C31', fg: '#F4F7FB' },
  { text: 'Brave > Perfect', bg: '#00E5FF', fg: '#060911' },
]

export default function PhysicsFooterPlayground() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [dropKey, setDropKey] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const width = Math.max(300, container.clientWidth)
    const height = 220
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = width * dpr
    canvas.height = height * dpr
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const engine = Matter.Engine.create({ gravity: { x: 0, y: 1.05, scale: 0.001 } })
    const world = engine.world

    // Invisible walls
    const walls = [
      Matter.Bodies.rectangle(width / 2, height + 24, width + 100, 48, { isStatic: true }),
      Matter.Bodies.rectangle(-24, height / 2, 48, height * 2, { isStatic: true }),
      Matter.Bodies.rectangle(width + 24, height / 2, 48, height * 2, { isStatic: true }),
    ]
    Matter.Composite.add(world, walls)

    const bodies = STICKERS.map((s, idx) => {
      const pillW = Math.min(182, Math.max(106, s.text.length * 8.6 + 26))
      const pillH = 36
      const x = 70 + ((idx * 117) % Math.max(140, width - 140))
      const y = -20 - (idx % 4) * 44
      return {
        sticker: s,
        w: pillW,
        h: pillH,
        body: Matter.Bodies.rectangle(x, y, pillW, pillH, {
          chamfer: { radius: 17 },
          restitution: 0.58,
          friction: 0.25,
          angle: ((idx % 5) - 2) * 0.08,
        }),
      }
    })

    Matter.Composite.add(
      world,
      bodies.map((b) => b.body),
    )

    const mouse = Matter.Mouse.create(canvas)
    mouse.pixelRatio = dpr
    const mc = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.22, render: { visible: false } },
    })
    Matter.Composite.add(world, mc)

    // Allow page wheel scrolling smoothly over the playground
    const wheelListener = (mouse as unknown as { mousewheel?: EventListener }).mousewheel
    if (wheelListener) {
      canvas.removeEventListener('wheel', wheelListener)
    }

    let rafId = 0
    const render = () => {
      Matter.Engine.update(engine, 1000 / 60)

      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, width, height)

      for (const item of bodies) {
        const { position, angle } = item.body
        ctx.save()
        ctx.translate(position.x, position.y)
        ctx.rotate(angle)

        ctx.fillStyle = item.sticker.bg
        ctx.strokeStyle = 'rgba(255,255,255,0.18)'
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.roundRect(-item.w / 2, -item.h / 2, item.w, item.h, 18)
        ctx.fill()
        ctx.stroke()

        ctx.fillStyle = item.sticker.fg
        ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(item.sticker.text, 0, 0.5)
        ctx.restore()
      }

      ctx.restore()
      rafId = requestAnimationFrame(render)
    }
    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      Matter.World.clear(world, false)
      Matter.Engine.clear(engine)
    }
  }, [dropKey])

  return (
    <div className="stage-card p-4 sm:p-5 space-y-3 bg-[var(--bg-canvas)]/70">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-stage)]">
          <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
          Backstage Physics Playground · Drag &amp; Fling the Tags
        </span>
        <button
          type="button"
          onClick={() => {
            soundEngine.playPop()
            setDropKey((k) => k + 1)
          }}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-hairline)] hover:border-[var(--border-accent)] text-[11px] font-semibold text-[var(--text-primary)] cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          Drop Again
        </button>
      </div>

      <div
        ref={containerRef}
        data-cursor="FLING"
        className="w-full h-[220px] rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)]/40 overflow-hidden cursor-grab active:cursor-grabbing"
      >
        <canvas ref={canvasRef} aria-label="Interactive physics playground of InteractUp initiative stickers" />
      </div>
    </div>
  )
}
