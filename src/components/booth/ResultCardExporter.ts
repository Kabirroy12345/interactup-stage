import type { BoothScorecard } from '../../data/booth'

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number,
) {
  const words = text.split(' ')
  let line = ''
  let currY = y
  let count = 0

  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i]
    if (ctx.measureText(test).width > maxWidth && line) {
      count++
      if (count >= maxLines) {
        ctx.fillText(`${line.slice(0, Math.max(0, line.length - 1))}…`, x, currY)
        return
      }
      ctx.fillText(line, x, currY)
      line = words[i]
      currY += lineHeight
    } else {
      line = test
    }
  }
  if (line) ctx.fillText(line, x, currY)
}

export function renderScorecardPng(scorecard: BoothScorecard): string {
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1080
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  // Deep Midnight Neon background
  ctx.fillStyle = '#060911'
  ctx.fillRect(0, 0, 1080, 1080)

  // Conical stage spotlight
  const grad = ctx.createRadialGradient(540, 80, 30, 540, 160, 660)
  grad.addColorStop(0, 'rgba(0, 229, 255, 0.24)')
  grad.addColorStop(0.55, 'rgba(245, 183, 59, 0.08)')
  grad.addColorStop(1, 'rgba(6, 9, 17, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 1080, 1080)

  // Outer card frame
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.35)'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.roundRect(48, 48, 984, 984, 36)
  ctx.stroke()

  // Header brand
  ctx.fillStyle = '#00E5FF'
  ctx.font = '700 26px system-ui, -apple-system, sans-serif'
  ctx.fillText('INTERACTUP  ·  30-SECOND SPEAKER BOOTH', 92, 126)

  ctx.fillStyle = '#8496B4'
  ctx.font = '500 22px system-ui, -apple-system, sans-serif'
  ctx.fillText('ON-DEVICE FLUENCY SCORECARD  ·  INTERACTUP.IN', 92, 164)

  // Main Fluency Score Ring
  const cx = 240
  const cy = 365
  const radius = 122
  ctx.strokeStyle = 'rgba(182, 196, 220, 0.16)'
  ctx.lineWidth = 18
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.stroke()

  const pct = Math.max(0.05, Math.min(1, scorecard.fluencyScore / 100))
  ctx.strokeStyle = scorecard.fluencyScore >= 80 ? '#F5B73B' : '#00E5FF'
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct)
  ctx.stroke()

  ctx.fillStyle = '#F4F7FB'
  ctx.font = '800 84px system-ui, -apple-system, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(String(scorecard.fluencyScore), cx, cy + 20)
  ctx.fillStyle = '#8496B4'
  ctx.font = '600 22px system-ui, -apple-system, sans-serif'
  ctx.fillText('FLUENCY / 100', cx, cy + 58)
  ctx.textAlign = 'left'

  // Topic & Verdict on right
  ctx.fillStyle = '#F5B73B'
  ctx.font = '700 22px system-ui, -apple-system, sans-serif'
  ctx.fillText(`PROMPT · ${scorecard.topic.category.toUpperCase()}`, 418, 286)

  ctx.fillStyle = '#F4F7FB'
  ctx.font = '700 34px system-ui, -apple-system, sans-serif'
  wrapText(ctx, `“${scorecard.topic.prompt}”`, 418, 336, 560, 46, 3)

  ctx.fillStyle = '#B6C4DC'
  ctx.font = '500 24px system-ui, -apple-system, sans-serif'
  wrapText(ctx, scorecard.verdict, 418, 492, 560, 34, 2)

  // 4 Metric Tiles
  const tiles = [
    { label: 'PACE', value: `${scorecard.wpm} WPM`, sub: scorecard.paceBand, color: '#00E5FF' },
    { label: 'FILLER WORDS', value: String(scorecard.fillerCount), sub: `${scorecard.fillerCleanlinessScore}% clean`, color: scorecard.fillerCount <= 2 ? '#22D3A6' : '#FF3B6B' },
    { label: 'TOPIC RELEVANCE', value: `${scorecard.relevanceScore}%`, sub: `${scorecard.matchedKeywords.length} key links`, color: '#F5B73B' },
    { label: 'DURATION', value: `${scorecard.elapsedSeconds}s`, sub: `${scorecard.wordCount} words`, color: '#F4F7FB' },
  ]

  tiles.forEach((tile, idx) => {
    const col = idx % 2
    const row = Math.floor(idx / 2)
    const tx = 92 + col * 462
    const ty = 580 + row * 158

    ctx.fillStyle = '#0D1322'
    ctx.strokeStyle = 'rgba(182, 196, 220, 0.16)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(tx, ty, 434, 134, 22)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#8496B4'
    ctx.font = '700 20px system-ui, -apple-system, sans-serif'
    ctx.fillText(tile.label, tx + 28, ty + 42)

    ctx.fillStyle = tile.color
    ctx.font = '800 44px system-ui, -apple-system, sans-serif'
    ctx.fillText(tile.value, tx + 28, ty + 96)

    ctx.fillStyle = '#B6C4DC'
    ctx.font = '500 20px system-ui, -apple-system, sans-serif'
    ctx.textAlign = 'right'
    ctx.fillText(tile.sub, tx + 406, ty + 94)
    ctx.textAlign = 'left'
  })

  // Footer bar
  ctx.fillStyle = '#F5B73B'
  ctx.font = '700 24px system-ui, -apple-system, sans-serif'
  ctx.fillText('Where Nervous Talkers Become National Leaders', 92, 956)
  ctx.fillStyle = '#8496B4'
  ctx.font = '500 20px system-ui, -apple-system, sans-serif'
  ctx.fillText('Audio processed 100% locally · Zero uploads · 100% Free NGO', 92, 992)

  return canvas.toDataURL('image/png')
}
