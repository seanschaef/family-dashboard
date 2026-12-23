import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useChoreLogs } from '../lib/chores.js'
import { useMembers } from '../lib/members.jsx'
import { todayISO } from '../lib/db.js'
import { buriedBy } from './snowDump.js'

// Christmas dress-up for the wall in December: a garland of lights along the
// top, a wreath hanging in the gap by the clock, small wreaths in the top
// corners, gentle snow over everything, and snow that piles up until someone
// shovels it. It sits on top of the normal layout; only the snow that has piled
// up and the shovel catch touches.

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
// Snow builds up along the bottom of the wall (until it buries the tabs) and
// on top of every window. A finger only pushes it around: sideways into heaps,
// or off the end of a window, where it drops onto the drift below. Getting rid
// of it takes the shovel, which stays wherever it was last put down.
// Both kinds are rows of column heights, saved with the time they last grew.
const HOUR = 3600000
const COL = 12 // px per column of the drift along the bottom
const COLS = Math.ceil(W / COL) + 1
const BASE = 26 // the thin drift it starts with
const SLOPE = 22 // steepest step between columns before a pushed heap slides
const RATE = 36 // px an hour, on average
const KEY = 'wall-snow-pile'

const CAP_COL = 10 // px per column on a window
const CAP_RATE = 10 // px an hour
const CAP_SLOPE = 9 // steepest step between columns before snow slides
// Snow can't stand tall right at the end of a window: it slopes down to it.
const capRoom = (i, n) => CAP_SLOPE * (Math.min(i, n - 1 - i) + 1)
const CAP_KEY = 'wall-snow-caps-2'

const FINGER = 26 // half the width a finger pushes
const lumpy = (i) => 0.78 + 0.16 * Math.sin(i * 0.19) + 0.1 * Math.sin(i * 0.067 + 1.3) + 0.04 * Math.sin(i * 0.43)
const param = (name) => new URLSearchParams(window.location.search).get(name) || ''
const read = (key) => { try { return JSON.parse(localStorage.getItem(key) || 'null') } catch { return null } }

// Let it snow since the last update (this also catches up after a restart).
// There is no depth limit, short of the top of the screen for the drift.
function growPile(p, now) {
  const hours = Math.max(0, Math.min(24, (now - p.at) / HOUR))
  return { h: p.h.map((v, i) => Math.max(v, Math.min(H, v + RATE * hours * lumpy(i)))), at: now }
}
function growCap(c, now) {
  const more = Math.max(0, (now - c.at) / HOUR) * CAP_RATE
  return { h: c.h.map((v, i) => Math.max(v, Math.min(capRoom(i, c.h.length), v + more))), at: now }
}

// ?snowclear=caps|pile|all clears snow and ?snowhours=6 adds some, on loading.
function loadSnow() {
  const now = Date.now()
  const clear = param('snowclear')
  const saved = read(KEY)
  let pile = saved?.h?.length === COLS && !['pile', 'all'].includes(clear) ? saved : { h: Array(COLS).fill(BASE), at: now }
  const caps = ['caps', 'all'].includes(clear) ? { __all: now } : read(CAP_KEY) || {}
  Object.values(caps).forEach((c) => { if (c.h) c.h = c.h.map((v, i) => Math.min(v, capRoom(i, c.h.length))) })
  const extra = Number(param('snowhours')) || 0
  if (extra > 0) pile = { ...pile, at: pile.at - extra * HOUR }
  return { pile: growPile(pile, now), caps }
}
function saveSnow({ pile, caps }) {
  const round = (x) => ({ h: x.h.map((v) => Math.round(v * 10) / 10), at: x.at })
  const out = Object.fromEntries(Object.entries(caps).map(([k, c]) => [k, c.h ? round(c) : c]))
  try {
    localStorage.setItem(KEY, JSON.stringify(round(pile)))
    localStorage.setItem(CAP_KEY, JSON.stringify(out))
  } catch { /* full */ }
}

// One window's snow now. A window not seen before starts with up to four
// hours of snow (less if every window was cleared more recently than that).
function capNow(caps, key, w, now) {
  const c = caps[key]
  if (c?.h) return growCap(c, now)
  const hours = Math.min(4, (now - (caps.__all || 0)) / HOUR)
  const n = Math.max(2, Math.round(w / CAP_COL) + 1)
  return { h: Array.from({ length: n }, (_, i) => Math.min(capRoom(i, n), hours * CAP_RATE)), at: now }
}

// Push snow from x0 to x1: everything above `level` in the finger's way ends up
// ahead of it, and heaps that get too steep slide. No snow is ever lost: what
// goes over an open end is returned as { left, right }, to land somewhere else.
function push(h, col, x0, x1, level, { slope, open }) {
  const dir = Math.sign(x1 - x0)
  const off = { left: 0, right: 0 }
  if (!dir) return off
  const last = h.length - 1
  const lo = Math.max(0, Math.ceil((Math.min(x0, x1) - FINGER) / col))
  const hi = Math.min(last, Math.floor((Math.max(x0, x1) + FINGER) / col))
  let moved = 0
  for (let i = lo; i <= hi; i++) {
    const take = Math.max(0, h[i] - Math.max(0, level))
    h[i] -= take
    moved += take
  }
  if (!moved) return off
  const ahead = dir > 0 ? hi + 1 : lo - 1
  for (let n = 0; n < 5; n++) {
    const i = ahead + n * dir
    if (i >= 0 && i <= last) h[i] += moved / 5
    else if (open) off[i < 0 ? 'left' : 'right'] += moved / 5
    else h[i < 0 ? 0 : last] += moved / 5
  }
  // Slide, from just behind the finger onwards, so walls dug elsewhere stand.
  const from = dir > 0 ? Math.max(0, Math.min(ahead, last) - 25) : 0
  const to = dir > 0 ? last : Math.min(last, Math.max(ahead, 0) + 25)
  for (let pass = 0; pass < 30; pass++) {
    for (let i = from; i < to; i++) {
      const extra = Math.abs(h[i] - h[i + 1]) - slope
      if (extra <= 0) continue
      const s = Math.sign(h[i] - h[i + 1]) * (extra / 2)
      h[i] -= s
      h[i + 1] += s
    }
    if (!open) continue
    if (from === 0 && h[0] > slope) { off.left += h[0] - slope; h[0] = slope }
    if (to === last && h[last] > slope) { off.right += h[last] - slope; h[last] = slope }
  }
  return off
}

// Snow landing on the drift round column i, from the end of a window.
function land(h, i, amount) {
  for (let j = -4; j <= 4; j++) h[Math.min(h.length - 1, Math.max(0, i + j))] += amount / 9
}

// The drift's outline as a clip-path polygon (smoothed a little).
function outline(h, boxH) {
  const pts = h.map((v, i) => {
    let sum = 0
    let n = 0
    for (let j = -2; j <= 2; j++) {
      const wgt = 3 - Math.abs(j)
      sum += h[Math.min(h.length - 1, Math.max(0, i + j))] * wgt
      n += wgt
    }
    return `${Math.min(W, i * COL)}px ${(boxH - (v <= 0 ? 0 : sum / n)).toFixed(1)}px`
  })
  return `polygon(0px ${boxH}px, ${pts.join(', ')}, ${W}px ${boxH}px)`
}

// ---------- snow on top of the windows ----------
const capKey = (r) => `${Math.round(r.x / 20)}-${Math.round(r.y / 20)}-${Math.round(r.w / 20)}`
const capWidth = (r) => r.w - 30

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
    if (cs.borderTopLeftRadius !== '28px' || Math.round(parseFloat(cs.borderTopWidth)) !== 2) return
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

// The cap's outline from its column heights: a little lumpy on top, and flat on
// the window where it is bare.
function capPath(heights, w, base, seed) {
  const n = heights.length - 1
  const pts = heights.map((v, i) => {
    const x = (i / n) * w
    const lump = 0.92 + 0.06 * Math.sin(x * 0.033 + seed) + 0.02 * Math.sin(x * 0.081 + seed * 2)
    return `${x.toFixed(1)} ${(base - v * lump).toFixed(1)}`
  })
  return `M 0 ${base} L ${pts.join(' L ')} L ${w} ${base} Z`
}

// ---------- the shovel ----------
const SHOVEL_W = 110
const SHOVEL_H = 270
const GRIP = 160 // where on the shovel the finger holds it (px from its top)
const BLADE = 52 // half the blade's width
const SHOVEL_KEY = 'wall-snow-shovel'
const RESTING = 0.5 // its size when put down, so it covers less
// Where it was put down: anywhere, but always wholly on the screen.
const onScreen = ({ x, y }) => ({
  x: Math.min(W - 27, Math.max(27, x)),
  y: Math.min(H - (SHOVEL_H - GRIP) * RESTING, Math.max(GRIP * RESTING, y)),
})
const loadShovel = () => {
  const p = read(SHOVEL_KEY)
  return Number.isFinite(p?.x) && Number.isFinite(p?.y) ? onScreen(p) : { x: W - 27, y: 1330 }
}

// ---------- the daily snow dump ----------
const DUMP_KEY = 'wall-snow-dump' // { date, keys: buried today, sign: names on the sign now }
const DUMP_H = H * 0.8
const DUG_OUT = H * 0.4 // the sign comes down once the drift averages less than this
const DUMP_MS = 2200
const dumpTop = (i) => DUMP_H + 40 * Math.sin(i * 0.21) + 25 * Math.sin(i * 0.083 + 1)
const depth = (h) => h.reduce((a, b) => a + b, 0) / h.length
const saveDump = (d) => { try { localStorage.setItem(DUMP_KEY, JSON.stringify(d)) } catch { /* full */ } }

function DigOutSign({ names }) {
  return (
    <div style={{ position: 'absolute', left: 140, top: 860, width: 800, boxSizing: 'border-box', zIndex: 2, pointerEvents: 'none', padding: '40px 36px 44px', borderRadius: 36, background: '#b71c1c', border: '10px solid #ffffff', color: '#ffffff', textAlign: 'center', boxShadow: '0 10px 30px rgba(40,60,90,0.45)' }}>
      <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.1 }}>{names ? `${names}, shovel out!` : 'Shovel out!'}</div>
      <div style={{ fontSize: 31, fontWeight: 600, marginTop: 18 }}>First chore of the day. Grab the shovel and dig!</div>
    </div>
  )
}

function ShovelArt() {
  return (
    <svg viewBox="0 0 110 270" width={SHOVEL_W} height={SHOVEL_H} aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
      <path d="M33 8 H77 Q83 8 80 16 L64 42 H46 L30 16 Q27 8 33 8 Z" fill="none" stroke="#c62828" strokeWidth="10" strokeLinejoin="round" />
      <rect x="49" y="38" width="12" height="150" rx="4" fill="#b9844a" stroke="#7a5228" strokeWidth="2" />
      <path d="M5 188 Q55 172 105 188 L101 252 Q55 268 9 252 Z" fill="#e53935" stroke="#8e1b1b" strokeWidth="4" strokeLinejoin="round" />
      <path d="M9 252 Q55 268 101 252 L100 262 Q55 278 10 262 Z" fill="#cfd8dc" stroke="#78909c" strokeWidth="2" />
      <path d="M32 194 L34 248 M55 191 V250 M78 194 L76 248" stroke="#b71c1c" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

function PiledSnow({ frameRef, path }) {
  const [snow] = useState(loadSnow) // changed in place; `redraw` shows it
  const [now, setNow] = useState(() => Date.now())
  const [wins, setWins] = useState([])
  const [held, setHeld] = useState(null) // the finger holding the shovel, or null
  const [rest, setRest] = useState(loadShovel) // where the shovel was put down
  const drag = useRef(null) // { cap, x, y } while a finger or the shovel is down
  const saving = useRef(0)
  const { byKey } = useMembers()
  const { rows: logs } = useChoreLogs()
  const seen = useRef(null) // chore_logs the wall already knew about
  const [dump, setDump] = useState(() => read(DUMP_KEY) || { date: '', keys: [], sign: [] })
  const falling = useRef({ wait: 0, raf: 0 })

  const redraw = () => {
    setNow(Date.now())
    clearTimeout(saving.current)
    saving.current = setTimeout(() => saveSnow(snow), 400)
  }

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

  useEffect(() => {
    const t = setInterval(() => { snow.pile = growPile(snow.pile, Date.now()); saveSnow(snow) }, 60000)
    return () => clearInterval(t)
  }, [snow])

  // Someone's first chore of the day: once its celebration is over, snow falls
  // until it covers 80% of the wall, and a sign tells them to shovel out.
  useEffect(() => {
    if (!logs.length && seen.current === null) return
    const first = seen.current === null
    const fresh = first ? [] : logs.filter((l) => !seen.current.has(l.id))
    seen.current = new Set([...(seen.current || []), ...logs.map((l) => l.id)])
    const today = todayISO()
    const done = read(DUMP_KEY)
    const who = buriedBy(logs, fresh, done, today)
    if (!who.length) return
    const next = { date: today, keys: [...(done?.date === today ? done.keys : []), ...who], sign: [...new Set([...(done?.sign || []), ...who])] }
    saveDump(next)
    const f = falling.current
    clearInterval(f.wait)
    const asked = Date.now()
    f.wait = setInterval(() => {
      if (Date.now() - asked < 800 || document.querySelector('[data-celebration]')) return
      clearInterval(f.wait)
      setDump(next)
      const from = [...snow.pile.h]
      const start = performance.now()
      const step = (t) => {
        const k = Math.min(1, Math.max(0, (t - start) / DUMP_MS))
        const ease = 1 - (1 - k) * (1 - k)
        snow.pile.h = snow.pile.h.map((v, i) => Math.max(v, from[i] + (dumpTop(i) - from[i]) * ease))
        setNow(Date.now())
        if (k < 1) f.raf = requestAnimationFrame(step)
        else saveSnow(snow)
      }
      cancelAnimationFrame(f.raf)
      f.raf = requestAnimationFrame(step)
    }, 250)
  }, [logs, snow])
  useEffect(() => {
    const f = falling.current
    return () => { clearInterval(f.wait); cancelAnimationFrame(f.raf) }
  }, [])

  // A touch in the wall's own 1080x1920 pixels.
  const at = (e) => {
    const box = frameRef.current.getBoundingClientRect()
    const k = box.width / W
    return { x: (e.clientX - box.left) / k, y: (e.clientY - box.top) / k }
  }

  // ---- finger: push it around ----
  const startPush = (e, cap = null) => {
    e.currentTarget.setPointerCapture?.(e.pointerId)
    drag.current = { cap, ...at(e) }
  }
  const movePush = (e) => {
    const d = drag.current
    if (!d || held) return
    const p = at(e)
    const t = Date.now()
    if (d.cap) {
      const cap = capNow(snow.caps, d.cap.key, d.cap.w, t)
      const col = d.cap.w / (cap.h.length - 1)
      const off = push(cap.h, col, d.x - d.cap.x, p.x - d.cap.x, d.cap.y - p.y - FINGER - 28, { slope: CAP_SLOPE, open: true })
      snow.caps[d.cap.key] = cap
      // Over the end of the window: it lands on the drift below.
      const drop = (x, amount) => land(snow.pile.h, Math.round(x / COL), (amount * col) / COL)
      if (off.left) drop(d.cap.x - 20, off.left)
      if (off.right) drop(d.cap.x + d.cap.w + 20, off.right)
    } else {
      // Only the snow above the finger moves, so you can skim the top.
      push(snow.pile.h, COL, d.x, p.x, H - p.y - FINGER, { slope: SLOPE, open: false })
    }
    drag.current = { ...d, ...p }
    redraw()
  }
  const endPush = () => { drag.current = null }

  // ---- shovel: take it away ----
  const dig = (x, y) => {
    const t = Date.now()
    const top = y + 25
    const bottom = y + SHOVEL_H - GRIP
    for (let i = Math.max(0, Math.ceil((x - BLADE) / COL)); i <= Math.min(COLS - 1, (x + BLADE) / COL); i++) {
      snow.pile.h[i] = Math.min(snow.pile.h[i], Math.max(0, H - bottom))
    }
    wins.forEach((r) => {
      const w = capWidth(r)
      const left = r.x + 15
      if (top > r.y + 10 || x + BLADE < left || x - BLADE > left + w) return
      const key = capKey(r)
      const cap = capNow(snow.caps, key, w, t)
      const col = w / (cap.h.length - 1)
      cap.h = cap.h.map((v, i) => (Math.abs(left + i * col - x) <= BLADE ? Math.min(v, Math.max(0, r.y - bottom)) : v))
      snow.caps[key] = cap
    })
  }
  const grab = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId)
    const p = at(e)
    drag.current = p
    setHeld({ ...p, from: p })
  }
  const shovel = (e) => {
    const d = drag.current
    if (!held || !d) return
    const p = at(e)
    // Every step along the way, so a quick sweep leaves no gaps.
    const n = Math.max(1, Math.ceil(Math.hypot(p.x - d.x, p.y - d.y) / 20))
    for (let i = 1; i <= n; i++) dig(d.x + ((p.x - d.x) * i) / n, d.y + ((p.y - d.y) * i) / n)
    drag.current = p
    setHeld((was) => was && { ...was, ...p })
    if (dump.sign.length && depth(snow.pile.h) < DUG_OUT) {
      const next = { ...dump, sign: [] }
      saveDump(next)
      setDump(next)
    }
    redraw()
  }
  const putDown = (e) => {
    if (!held) return
    // A tap that doesn't carry it anywhere leaves it where it was.
    if (Math.hypot(held.x - held.from.x, held.y - held.from.y) > 8) {
      const p = onScreen(held)
      setRest(p)
      try { localStorage.setItem(SHOVEL_KEY, JSON.stringify(p)) } catch { /* full */ }
    }
    drag.current = null
    setHeld(null)
    e.currentTarget.releasePointerCapture?.(e.pointerId)
  }

  const boxH = H
  const spot = held ? { ...held, scale: 1 } : { ...rest, scale: RESTING }
  const pushing = { onPointerMove: movePush, onPointerUp: endPush, onPointerCancel: endPush }
  return (
    <>
      {wins.map((r, i) => {
        const key = capKey(r)
        const w = capWidth(r)
        const heights = capNow(snow.caps, key, w, now).h
        const h = Math.max(...heights)
        if (h < 3) return null
        const d = capPath(heights, w, h + 4, i * 2.1)
        return (
          <svg key={key} viewBox={`0 0 ${w} ${h + 4}`} width={w} height={h + 4}
            style={{ position: 'absolute', left: r.x + 15, top: r.y - h + 2, overflow: 'visible', pointerEvents: 'none' }}>
            <path d={d} fill="#f7fafd" style={{ filter: 'drop-shadow(0 -1px 2px rgba(110,140,170,0.6))' }} />
            {/* what a finger can grab: the snow and a bit around it, so a thin
                layer is still easy to get hold of */}
            <path d={d} fill="transparent" stroke="transparent" strokeWidth="56" strokeLinejoin="round"
              onPointerDown={(e) => startPush(e, { key, w, x: r.x + 15, y: r.y })} {...pushing}
              style={{ pointerEvents: 'all', touchAction: 'none' }} />
          </svg>
        )
      })}
      {/* the drift: only the snow itself catches touches, not the space above */}
      <div style={{ position: 'absolute', left: 0, bottom: 0, width: W, height: boxH, filter: 'drop-shadow(0 -2px 3px rgba(110,140,170,0.55))', pointerEvents: 'none' }}>
        <div onPointerDown={(e) => startPush(e)} {...pushing}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'auto', touchAction: 'none', background: 'linear-gradient(180deg, #ffffff 0%, #f3f7fb 55%, #dfe8f1 100%)', clipPath: outline(snow.pile.h, boxH) }} />
      </div>
      {dump.sign.length > 0 && <DigOutSign names={dump.sign.map((k) => byKey(k)?.name).filter(Boolean).join(' & ')} />}
      <div data-shovel onPointerDown={grab} onPointerMove={shovel} onPointerUp={putDown} onPointerCancel={putDown}
        style={{ position: 'absolute', left: spot.x - SHOVEL_W / 2, top: spot.y - GRIP, width: SHOVEL_W, height: SHOVEL_H, zIndex: 3, pointerEvents: 'auto', touchAction: 'none', cursor: 'grab', transformOrigin: `50% ${GRIP}px`, transform: `scale(${spot.scale})`, transition: held ? 'transform 150ms ease-out' : 'left 200ms ease, top 200ms ease, transform 200ms ease', filter: 'drop-shadow(0 4px 5px rgba(0,0,0,0.45))' }}>
        <ShovelArt />
      </div>
    </>
  )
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
      <Garland />
      {/* a wreath between the clock and the weather, below the greeting (which
          can run the full width of that gap) */}
      <div style={{ position: 'absolute', left: 396, top: 94 }}><Wreath size={108} /></div>
      <div style={{ position: 'absolute', left: -32, top: 30 }}><Wreath size={70} bow={false} /></div>
      <div style={{ position: 'absolute', right: -32, top: 30 }}><Wreath size={70} bow={false} /></div>
      <PiledSnow frameRef={rootRef} path={path} />
    </div>
  )
}
