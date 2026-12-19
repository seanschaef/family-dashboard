import { useEffect, useRef, useState } from 'react'

// Christmas dress-up for the wall in December: a garland of lights along the
// top, a wreath hanging in the gap by the clock, small wreaths in the top
// corners, gentle snow over everything and a snowdrift along the bottom.
// It sits on top of the normal layout and lets every tap through.

const W = 1080
const H = 1920
const SWAGS = 6
const SWAG_W = W / SWAGS
const DIP = 44
const BULBS = ['#e53935', '#fdd835', '#1e88e5', '#43a047', '#fb8c00', '#f5f5f5']

const isDecember = () => new Date().getMonth() === 11

// A point along one swag (a quadratic curve from its left top to right top).
function swagPoint(i, t) {
  const x0 = i * SWAG_W
  const x1 = x0 + SWAG_W
  const cx = x0 + SWAG_W / 2
  const cy = DIP * 2 - 4
  const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1
  const y = (1 - t) * (1 - t) * 4 + 2 * (1 - t) * t * cy + t * t * 4
  return [x, y]
}

function Garland() {
  const swag = (i) => `M ${i * SWAG_W} 4 Q ${i * SWAG_W + SWAG_W / 2} ${DIP * 2 - 4} ${(i + 1) * SWAG_W} 4`
  const bulbs = []
  for (let i = 0; i < SWAGS; i++) {
    ;[0.2, 0.4, 0.6, 0.8].forEach((t, j) => {
      const [x, y] = swagPoint(i, t)
      bulbs.push({ x, y, c: BULBS[(i * 4 + j) % BULBS.length], d: ((i * 4 + j) * 0.37) % 2.4 })
    })
  }
  return (
    <svg viewBox={`0 0 ${W} 110`} width={W} height={110} aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      {Array.from({ length: SWAGS }, (_, i) => (
        <g key={i}>
          <path d={swag(i)} fill="none" stroke="#1b4d2b" strokeWidth="24" strokeLinecap="round" />
          <path d={swag(i)} fill="none" stroke="#2e7d32" strokeWidth="18" strokeLinecap="round" strokeDasharray="3 5" />
          <path d={swag(i)} fill="none" stroke="#66bb6a" strokeWidth="10" strokeLinecap="round" strokeDasharray="2 9" opacity="0.8" />
        </g>
      ))}
      {bulbs.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y + 8})`}>
          <rect x="-4" y="-4" width="8" height="7" rx="1.5" fill="#9e9e9e" />
          <ellipse cx="0" cy="11" rx="7" ry="11" fill={b.c} style={{ animation: `xm-twinkle 2.4s ${b.d}s ease-in-out infinite` }} />
          <ellipse cx="-2.5" cy="7" rx="2" ry="4" fill="#FFFFFF" opacity="0.55" />
        </g>
      ))}
      {/* a red bow where each pair of swags meets */}
      {Array.from({ length: SWAGS + 1 }, (_, i) => (
        <g key={`b${i}`} transform={`translate(${i * SWAG_W} 12)`}>
          <path d="M0 0 L-20 -11 L-20 11 Z" fill="#c62828" />
          <path d="M0 0 L20 -11 L20 11 Z" fill="#c62828" />
          <path d="M0 2 L-10 26 L-4 26 L0 10 L4 26 L10 26 Z" fill="#b71c1c" />
          <circle r="6" fill="#e53935" />
        </g>
      ))}
    </svg>
  )
}

function Wreath({ size = 130, bow = true }) {
  const berries = [[50, 18], [80, 20], [96, 44], [96, 74], [22, 44], [20, 76], [34, 98], [86, 98]]
  return (
    <svg viewBox="0 0 120 130" width={size} height={size * 130 / 120} aria-hidden="true" style={{ overflow: 'visible' }}>
      <circle cx="60" cy="60" r="40" fill="none" stroke="#1b4d2b" strokeWidth="26" />
      <circle cx="60" cy="60" r="40" fill="none" stroke="#2e7d32" strokeWidth="20" strokeDasharray="3 4" />
      <circle cx="60" cy="60" r="44" fill="none" stroke="#66bb6a" strokeWidth="6" strokeDasharray="2 7" opacity="0.8" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="#43a047" strokeWidth="6" strokeDasharray="2 6" opacity="0.8" />
      {berries.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" fill="#d32f2f" stroke="#7f0000" strokeWidth="1" />)}
      {bow && (
        <g transform="translate(60 102)">
          <path d="M0 0 L-6 26 L-1 24 L0 8 L1 24 L6 26 Z" fill="#b71c1c" />
          <path d="M0 0 C-10 -14 -30 -12 -26 2 C-22 12 -8 6 0 0 Z" fill="#e53935" stroke="#b71c1c" strokeWidth="2" />
          <path d="M0 0 C10 -14 30 -12 26 2 C22 12 8 6 0 0 Z" fill="#e53935" stroke="#b71c1c" strokeWidth="2" />
          <circle r="6" fill="#c62828" />
        </g>
      )}
    </svg>
  )
}

// Light snow on a canvas, about 30 frames a second to go easy on the Pi.
function Snow({ count = 70 }) {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    if (!cv) return undefined
    const ctx = cv.getContext('2d')
    const R = (a, b) => a + Math.random() * (b - a)
    const flakes = Array.from({ length: count }, () => ({ x: R(0, W), y: R(-H, H), r: R(1.6, 4.6), vy: R(0.6, 1.6), ph: R(0, 6.28), sw: R(0.2, 0.8) }))
    let raf
    let last = 0
    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      if (now - last < 33) return
      last = now
      ctx.clearRect(0, 0, W, H)
      ctx.fillStyle = 'rgba(255,255,255,0.92)'
      ctx.strokeStyle = 'rgba(110,140,170,0.45)'
      ctx.lineWidth = 1
      for (const f of flakes) {
        f.y += f.vy * 2
        f.ph += 0.03
        f.x += Math.sin(f.ph) * f.sw
        if (f.y > H + 10) { f.y = -10; f.x = R(0, W) }
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [count])
  return <canvas ref={ref} width={W} height={H} style={{ position: 'absolute', inset: 0, width: W, height: H }} />
}

function Snowdrift() {
  return (
    <svg viewBox={`0 0 ${W} 60`} width={W} height={60} preserveAspectRatio="none" aria-hidden="true" style={{ position: 'absolute', left: 0, bottom: 0 }}>
      <path d={`M0 60 L0 34 Q 90 12 180 30 T 360 28 T 540 32 T 720 24 T 900 32 T ${W} 26 L ${W} 60 Z`} fill="#f4f8fb" />
      <path d={`M0 34 Q 90 12 180 30 T 360 28 T 540 32 T 720 24 T 900 32 T ${W} 26`} fill="none" stroke="#c9d8e6" strokeWidth="3" />
    </svg>
  )
}

export default function ChristmasDecor() {
  const [on, setOn] = useState(isDecember)
  // Check each hour, so it comes down by itself on New Year's Day.
  useEffect(() => {
    const t = setInterval(() => setOn(isDecember()), 3600000)
    return () => clearInterval(t)
  }, [])
  if (!on) return null
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <style>{'@keyframes xm-twinkle{0%,100%{opacity:1}50%{opacity:.45}}'}</style>
      <Snow />
      <Snowdrift />
      <Garland />
      {/* a wreath on a ribbon in the gap between the clock and the weather */}
      <div style={{ position: 'absolute', left: 348, top: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: 6, height: 40, background: '#c62828' }} />
        <Wreath size={124} />
      </div>
      <div style={{ position: 'absolute', left: -32, top: 30 }}><Wreath size={70} bow={false} /></div>
      <div style={{ position: 'absolute', right: -32, top: 30 }}><Wreath size={70} bow={false} /></div>
    </div>
  )
}
