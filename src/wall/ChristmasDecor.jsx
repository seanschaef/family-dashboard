import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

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

// ---------- snow that piles up ----------
// The bottom of the wall slowly fills with snow (faster in some spots, so it
// drifts), until it buries the tabs. Rub or swipe it with a finger to clear it.
// Only the snow itself catches touches: above its surface, taps go through.
const COL = 12 // px per column of snow
const COLS = Math.ceil(W / COL) + 1
const BASE = 26 // the thin drift that's always there
const MAX = 380 // never deeper than this
const RATE = 30 // px an hour, on average
const KEY = 'wall-snow-pile'
const lumpy = (i) => 0.78 + 0.16 * Math.sin(i * 0.19) + 0.1 * Math.sin(i * 0.067 + 1.3) + 0.04 * Math.sin(i * 0.43)

function loadPile() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (saved && Array.isArray(saved.h) && saved.h.length === COLS) return saved
  } catch { /* start fresh */ }
  return { h: Array.from({ length: COLS }, () => BASE), at: Date.now() }
}
const savePile = (p) => { try { localStorage.setItem(KEY, JSON.stringify(p)) } catch { /* full */ } }

// Let it snow for some hours since the last update (also catches up after a restart).
function grow(p, now = Date.now()) {
  const hours = Math.max(0, Math.min(24, (now - p.at) / 3600000))
  return { h: p.h.map((v, i) => Math.min(MAX * (0.8 + 0.2 * lumpy(i)), v + RATE * hours * lumpy(i))), at: now }
}

// The snow's outline as a clip-path polygon (smoothed a little).
function outline(h, boxH) {
  const pts = h.map((v, i) => {
    let sum = 0
    let n = 0
    for (let j = -3; j <= 3; j++) {
      const k = Math.min(h.length - 1, Math.max(0, i + j))
      const wgt = 4 - Math.abs(j)
      sum += h[k] * wgt
      n += wgt
    }
    const y = boxH - sum / n
    return `${Math.min(W, i * COL)}px ${y.toFixed(1)}px`
  })
  return `polygon(0px ${boxH}px, ${pts.join(', ')}, ${W}px ${boxH}px)`
}

function SnowPile() {
  // (?snowhours=6 in the address adds that much snow at once, for testing.)
  const [pile, setPile] = useState(() => {
    let p = grow(loadPile())
    if (['pile', 'all'].includes(clearParam())) p = { h: Array.from({ length: COLS }, () => BASE), at: Date.now() }
    const extra = Number(new URLSearchParams(window.location.search).get('snowhours')) || 0
    return extra > 0 ? grow({ ...p, at: p.at - extra * 3600000 }, p.at) : p
  })
  const ref = useRef(null)
  const down = useRef(false)

  // Keep snowing: a little more every minute.
  useEffect(() => {
    const t = setInterval(() => setPile((p) => grow(p)), 60000)
    return () => clearInterval(t)
  }, [])
  useEffect(() => savePile(pile), [pile])

  // Brush snow away round a touch point.
  const brush = (e) => {
    const box = ref.current?.getBoundingClientRect()
    if (!box) return
    const k = box.width / W
    const x = (e.clientX - box.left) / k
    const R = 80
    setPile((p) => ({
      at: p.at,
      h: p.h.map((v, i) => {
        const d = Math.abs(i * COL - x)
        return d > R ? v : Math.max(0, v - 70 * (1 - d / R))
      }),
    }))
  }
  const boxH = MAX + 40
  return (
    <div style={{ position: 'absolute', left: 0, bottom: 0, width: W, height: boxH, filter: 'drop-shadow(0 -2px 3px rgba(110,140,170,0.55))', pointerEvents: 'none' }}>
      <div
        ref={ref}
        onPointerDown={(e) => { down.current = true; e.currentTarget.setPointerCapture?.(e.pointerId); brush(e) }}
        onPointerMove={(e) => { if (down.current) brush(e) }}
        onPointerUp={() => { down.current = false }}
        onPointerCancel={() => { down.current = false }}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'auto',
          touchAction: 'none',
          background: 'linear-gradient(180deg, #ffffff 0%, #f3f7fb 55%, #dfe8f1 100%)',
          clipPath: outline(pile.h, boxH),
        }}
      />
    </div>
  )
}


// ---------- snow on top of the windows ----------
// Each window (the white cards) collects a cap of snow that gets deeper
// through the day. Rub or tap a cap to knock it off.
const CAP_KEY = 'wall-snow-caps'
const CAP_MAX = 46
const CAP_RATE = 7 // px an hour
const capKey = (r) => `${Math.round(r.x / 20)}-${Math.round(r.y / 20)}-${Math.round(r.w / 20)}`
const clearParam = () => new URLSearchParams(window.location.search).get('snowclear') || ''
const loadCaps = () => {
  let c = {}
  try { c = JSON.parse(localStorage.getItem(CAP_KEY) || '{}') } catch { /* start fresh */ }
  // __all: when every cap was last knocked off at once.
  if (['caps', 'all'].includes(clearParam())) c = { __all: Date.now() }
  return c
}

// The windows on the page now: card-styled boxes (28px corners, 2px border),
// not inside a pop-up or the celebration, not inside another window.
function findWindows(frame) {
  const box = frame.getBoundingClientRect()
  const k = box.width / W
  const out = []
  frame.querySelectorAll('div, button').forEach((el) => {
    if (el.offsetWidth < 220 || el.offsetHeight < 90) return
    if (el.closest('[role="dialog"], [data-no-snow]')) return
    const cs = getComputedStyle(el)
    if (cs.borderTopLeftRadius !== '28px' || cs.borderTopWidth !== '2px') return
    if (out.some((o) => o.el.contains(el))) return
    const r = el.getBoundingClientRect()
    // Only windows you can actually see: a rotating window's hidden slides
    // (moved aside, faded out or hidden) don't get snow of their own.
    const hit = document.elementsFromPoint(r.left + r.width / 2, r.top + Math.min(40, r.height / 2))
    if (!hit.includes(el)) return
    out.push({ el, x: (r.left - box.left) / k, y: (r.top - box.top) / k, w: r.width / k })
  })
  return out.map(({ x, y, w }) => ({ x, y, w }))
}

function capPath(w, h, seed) {
  const n = Math.max(6, Math.round(w / 40))
  let d = `M 0 ${h}`
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * w
    const edge = Math.min(1, Math.min(i, n - i) / 1.5)
    const y = h - h * edge * (0.75 + 0.25 * Math.sin(i * 1.3 + seed))
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return `${d} L ${w} ${h} Z`
}

function SnowCaps({ frameRef, path }) {
  const [wins, setWins] = useState([])
  const [cleared, setCleared] = useState(loadCaps)
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const scan = () => {
      const frame = frameRef.current?.parentElement
      if (frame) setWins(findWindows(frame))
      setNow(Date.now())
    }
    // On a new page, drop the old page's snow at once and look again shortly.
    setWins([])
    const first = setTimeout(scan, 700)
    const t = setInterval(scan, 5000)
    return () => { clearTimeout(first); clearInterval(t) }
  }, [frameRef, path])
  useEffect(() => { try { localStorage.setItem(CAP_KEY, JSON.stringify(cleared)) } catch { /* full */ } }, [cleared])

  // A window we haven't seen before starts with a few hours of snow on it.
  const start = (key) => Math.max(cleared[key] ?? now - 4 * 3600000, cleared.__all || 0)
  const knock = (key) => setCleared((c) => ({ ...c, [key]: Date.now() }))
  return wins.map((r, i) => {
    const key = capKey(r)
    const h = Math.min(CAP_MAX, Math.max(0, (now - start(key)) / 3600000 * CAP_RATE))
    if (h < 3) return null
    const cw = r.w - 30
    return (
      // The touch area reaches well above and below the snow, so a thin cap is
      // still easy to hit; a swipe along a row of windows clears them all.
      <div key={key}
        onPointerDown={(e) => { e.currentTarget.releasePointerCapture?.(e.pointerId); knock(key) }}
        onPointerEnter={(e) => { if (e.buttons) knock(key) }}
        onPointerMove={(e) => { if (e.buttons) knock(key) }}
        style={{ position: 'absolute', left: r.x + 15, top: r.y - h - 28, width: cw, height: h + 60, pointerEvents: 'auto', touchAction: 'none' }}>
        <svg viewBox={`0 0 ${cw} ${h + 4}`} width={cw} height={h + 4}
          style={{ position: 'absolute', left: 0, top: 30, overflow: 'visible', filter: 'drop-shadow(0 -1px 2px rgba(110,140,170,0.6))' }}>
          <path d={capPath(cw, h + 4, i * 2.1)} fill="#f7fafd" />
        </svg>
      </div>
    )
  })
}

export default function ChristmasDecor() {
  const [on, setOn] = useState(isDecember)
  const rootRef = useRef(null)
  const { pathname: path } = useLocation()
  // Check each hour, so it comes down by itself on New Year's Day.
  useEffect(() => {
    const t = setInterval(() => setOn(isDecember()), 3600000)
    return () => clearInterval(t)
  }, [])
  if (!on) return null
  return (
    <div ref={rootRef} aria-hidden="true" data-no-snow style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <style>{'@keyframes xm-twinkle{0%,100%{opacity:1}50%{opacity:.45}}'}</style>
      <Snow />
      <SnowCaps frameRef={rootRef} path={path} />
      <SnowPile />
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
