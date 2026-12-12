import { useEffect, useRef } from 'react'

// 首页唯一高光：收在 stage 窗口里的低亮流光。
// 单色（紫白），低透明度，30fps，页面隐藏时暂停。静态时也有底色。
export default function HeroEffect() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf = 0
    let last = 0
    let t = 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = canvas.clientWidth * dpr
      canvas.height = canvas.clientHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const bands = [
      { y: 0.50, amp: 0.045, freq: 1.1, speed: 0.00016, a: 0.30 },
      { y: 0.40, amp: 0.032, freq: 1.6, speed: 0.00022, a: 0.18 },
      { y: 0.60, amp: 0.055, freq: 0.8, speed: 0.00011, a: 0.12 },
    ]

    const draw = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx.clearRect(0, 0, w, h)

      const base = ctx.createLinearGradient(0, 0, 0, h)
      base.addColorStop(0, '#0c0910')
      base.addColorStop(1, '#151020')
      ctx.fillStyle = base
      ctx.fillRect(0, 0, w, h)

      bands.forEach((b, i) => {
        ctx.beginPath()
        const phase = t * b.speed
        for (let x = 0; x <= w; x += 8) {
          const nx = x / w
          const y =
            (b.y + Math.sin(nx * Math.PI * 2 * b.freq + phase) * b.amp) * h
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.lineTo(w, h)
        ctx.lineTo(0, h)
        ctx.closePath()
        const g = ctx.createLinearGradient(0, 0, w, h)
        g.addColorStop(0, `rgba(185, 166, 255, ${b.a})`)
        g.addColorStop(0.6, `rgba(120, 96, 220, ${b.a * 0.55})`)
        g.addColorStop(1, 'rgba(12, 9, 16, 0)')
        ctx.fillStyle = g
        ctx.fill()
      })
    }

    const loop = (ts) => {
      raf = requestAnimationFrame(loop)
      if (ts - last < 33) return
      last = ts
      t = ts
      draw()
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    if (!reduce) {
      raf = requestAnimationFrame(loop)
      const onVis = () => {
        if (document.hidden) cancelAnimationFrame(raf)
        else raf = requestAnimationFrame(loop)
      }
      document.addEventListener('visibilitychange', onVis)
      return () => {
        cancelAnimationFrame(raf)
        window.removeEventListener('resize', resize)
        document.removeEventListener('visibilitychange', onVis)
      }
    }
    return () => window.removeEventListener('resize', resize)
  }, [])

  return <canvas ref={canvasRef} className="stage-canvas" aria-hidden="true" />
}
