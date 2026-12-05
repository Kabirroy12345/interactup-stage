import { useEffect, useRef } from 'react'

interface WaveformCanvasProps {
  analyser: AnalyserNode | null
  isRecording: boolean
  isLight: boolean
}

export function WaveformCanvas({ analyser, isRecording, isLight }: WaveformCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    const freqData = analyser ? new Uint8Array(analyser.frequencyBinCount) : null

    const render = (time: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr)
        canvas.height = Math.round(height * dpr)
      }

      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, width, height)

      // Subtle center studio baseline
      ctx.strokeStyle = isLight ? 'rgba(11,16,27,0.12)' : 'rgba(182,196,220,0.14)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, height / 2)
      ctx.lineTo(width, height / 2)
      ctx.stroke()

      const bars = 44
      const gap = width / bars
      const barW = Math.max(3, gap * 0.52)

      if (analyser && freqData && isRecording) {
        analyser.getByteFrequencyData(freqData)
      }

      for (let i = 0; i < bars; i++) {
        let norm = 0.08 + Math.sin(time * 0.003 + i * 0.35) * 0.04
        if (isRecording && freqData) {
          const bin = Math.floor((i / bars) * (freqData.length * 0.65))
          norm = Math.max(0.08, freqData[bin] / 255)
        } else if (isRecording) {
          // Typed mode gentle active pulse
          norm = 0.14 + Math.abs(Math.sin(time * 0.005 + i * 0.45)) * 0.25
        }

        const barH = Math.max(6, norm * (height * 0.84))
        const x = i * gap + (gap - barW) / 2
        const y = (height - barH) / 2

        const isPeak = norm > 0.62
        if (isRecording) {
          ctx.fillStyle = isPeak
            ? isLight
              ? '#A65E00'
              : '#F5B73B'
            : isLight
              ? '#0277B5'
              : '#00E5FF'
        } else {
          ctx.fillStyle = isLight ? 'rgba(2,119,181,0.35)' : 'rgba(0,229,255,0.32)'
        }

        ctx.beginPath()
        ctx.roundRect(x, y, barW, barH, barW / 2)
        ctx.fill()
      }

      ctx.restore()
      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(rafId)
  }, [analyser, isRecording, isLight])

  return (
    <canvas
      ref={canvasRef}
      aria-label={isRecording ? 'Live audio waveform responding to your voice' : 'Audio waveform ready'}
      className="w-full h-28 sm:h-36 block"
    />
  )
}
