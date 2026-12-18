'use client'

import { useEffect, useRef } from 'react'

/** Floating light particles for the hero. Pauses off-screen and when reduced motion is on. */
export function Dust() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = cv.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let W = 0, H = 0, run = true, raf = 0
    const P = Array.from({ length: 46 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + 0.4,
      s: Math.random() * 0.00025 + 0.00008, a: Math.random() * 0.5 + 0.15, p: Math.random() * 6.28,
    }))
    const size = () => {
      W = cv.clientWidth; H = cv.clientHeight
      cv.width = W * dpr; cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const draw = (t: number) => {
      if (!run) return
      ctx.clearRect(0, 0, W, H)
      for (const q of P) {
        q.y -= q.s
        q.x += Math.sin(t / 4000 + q.p) * 0.00015
        if (q.y < -0.02) { q.y = 1.02; q.x = Math.random() }
        ctx.globalAlpha = q.a * (0.6 + 0.4 * Math.sin(t / 900 + q.p))
        ctx.fillStyle = '#9DB0FF'
        ctx.beginPath(); ctx.arc(q.x * W, q.y * H, q.r, 0, 6.283); ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    size()
    window.addEventListener('resize', size)
    const io = new IntersectionObserver((es) => {
      run = es[0].isIntersecting
      if (run) raf = requestAnimationFrame(draw)
    })
    io.observe(cv)
    return () => { run = false; cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', size) }
  }, [])

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 z-[2] h-full w-full" aria-hidden="true" />
}
