import { Crest } from './CelebrationThemes.jsx'
import { circleCrest, outlined } from './CelebrationThemes3.jsx'
import { Stack, FULL, abs } from './CelebrationThemes5.jsx'

// Brands and shows for the points celebration (see Celebration.jsx). Each scene
// uses the real name, colours and catchphrases, built from props: no drawings
// of the characters themselves.
//   hotwheels    - an orange loop with a car racing round it
//   barbie       - hot pink, the wordmark and a rhinestone ring
//   ninjaturtles - a sewer, a pizza with the crest, four bandana masks
//   godzilla     - a night city and a giant clawed foot stomping down
//   powerrangers - five coloured bolts round a gold power coin
//   captainplanet- the Earth with five ring colours orbiting it
//   heman        - a sword raised with lightning crackling off it
//   messi        - the number 10 shirt and a ball
//   nike         - the swoosh: JUST DO IT
//   bluey        - a backyard and a balloon kept up
//   onepiece     - the open sea, a straw hat and a WANTED poster with the crest
//   pickle       - a jar of pickles with the crest on the label, a pickle pops out
//   showme       - a picture the family supplied (public/celebrations/showme.png,
//                  kept only on the wall, never committed) star-wipes in

export const THEME7_STYLES = ['hotwheels', 'barbie', 'ninjaturtles', 'godzilla', 'powerrangers', 'captainplanet', 'heman', 'messi', 'nike', 'bluey', 'onepiece', 'showme', 'pickle']

export const THEME7_WORDS = {
  hotwheels: ['ZOOM!', 'LOOP THE LOOP!', 'TRACK STAR!', 'FULL THROTTLE!', 'SPEED DEMON!', 'NITRO BOOST!', 'VROOOM!', 'HOT LAP!', 'DIE-CAST CHAMPION!', 'FINISH LINE FIRST!', 'ORANGE TRACK HERO!'],
  barbie: ['PINK PERFECTION!', 'YOU CAN BE ANYTHING!', 'DREAM BIG!', 'FABULOUS!', 'DREAMHOUSE DONE!', 'PRETTY IN PINK!', 'SPARKLE ON!', 'ICONIC!', 'HI, BARBIE!', 'GLAM SLAM!', 'ALL THE PINK!'],
  ninjaturtles: ['COWABUNGA!', 'TURTLE POWER!', 'PIZZA TIME!', 'SHELL YEAH!', 'RADICAL!', 'TOTALLY TUBULAR!', 'BOOYAKASHA!', 'PIZZA PARTY!', 'SEWER SURFIN’!', 'MUTANT STRONG!', 'NINJA SKILLS!'],
  godzilla: ['ROAAAR!', 'KING OF THE MONSTERS!', 'STOMPED IT!', 'MONSTER MOVE!', 'CITY CRUSHER!', 'ATOMIC!', 'KAIJU-SIZED!', 'TOWERING WIN!', 'GIANT LEAP!', 'RUN, IT’S HUGE!', 'MONSTROUS!'],
  powerrangers: ['IT’S MORPHIN’ TIME!', 'MIGHTY MORPHIN’!', 'POWER UP!', 'RANGER READY!', 'MEGAZORD MODE!', 'TEAM POWER!', 'MORPH COMPLETE!', 'ZORD-TASTIC!', 'MAX POWER!', 'TEAM UP!', 'MORPHENOMENAL!'],
  captainplanet: ['THE POWER IS YOURS!', 'BY YOUR POWERS COMBINED!', 'EARTH! FIRE! WIND!', 'WATER! HEART!', 'GO PLANET!', 'PLANETEER POWER!', 'ECO HERO!', 'SAVE THE PLANET!', 'GREEN TEAM!', 'PLANET PROTECTOR!', 'RING POWER!'],
  heman: ['I HAVE THE POWER!', 'BY THE POWER OF GRAYSKULL!', 'MASTER OF THE UNIVERSE!', 'MOST POWERFUL!', 'ETERNIA’S FINEST!', 'SWORD OF POWER!', 'HEROIC!', 'MIGHTY!', 'POWER SURGE!', 'CASTLE CLEARED!', 'UNSTOPPABLE!'],
  messi: ['GOLAZO!', 'GOAT!', 'GOOOOAL!', 'PURE MAGIC!', 'NUMBER 10!', 'DRIBBLE KING!', 'LEFT FOOT LEGEND!', 'VAMOS!', 'WORLD CHAMPION!', 'LA PULGA!', 'MESSI MAGIC!'],
  nike: ['JUST DID IT!', 'JUST DO IT!', 'SWOOSH!', 'VICTORY!', 'AIR TIME!', 'NO FINISH LINE!', 'BUILT TO WIN!', 'GAME ON!', 'FIRST PLACE FEET!', 'WINNING STREAK!', 'GOLD STANDARD!'],
  onepiece: ['KING OF THE PIRATES!', 'SET SAIL!', 'NAKAMA!', 'GRAND LINE GLORY!', 'BOUNTY RAISED!', 'STRAW HAT CREW!', 'TREASURE HUNTER!', 'NEW WORLD READY!', 'ONE PIECE FOUND!', 'FULL SAIL!', 'MOST WANTED!'],
  pickle: ['BIG DILL!', 'KIND OF A BIG DILL!', 'DILL-IGHTFUL!', 'PICKLE POWER!', 'YOU RELISH-ED IT!', 'NO PICKLE TOO BIG!', 'BRINE TIME!', 'CRUNCH TIME!', 'DILL WITH IT!', 'PICKLED PERFECTION!', 'OUT OF A PICKLE!'],
  showme: ['SHOW ME WHAT YOU GOT!', 'I LIKE WHAT YOU GOT!', 'GOOD JOB!', 'DISQUALIFIED? NOPE!', 'GET SCHWIFTY!', 'WUBBA LUBBA DUB DUB!', 'YOU GOT IT!', 'NAILED IT!'],
  bluey: ['FOR REAL LIFE!', 'KEEPY UPPY!', 'HOOROO!', 'WACKADOO!', 'BONZA!', 'LET’S PLAY!', 'DANCE MODE!', 'MAGIC CLAW!', 'BEST GAME EVER!', 'HOORAY!', 'BIG WIN, MATE!'],
}

export const THEME7_BACKDROP = {
  hotwheels: 'linear-gradient(180deg, #002f87 0%, #0a5bd6 55%, #ff8a00 100%)',
  barbie: 'radial-gradient(circle at 50% 40%, #ffd1e8 0%, #ff77bd 55%, #e0218a 100%)',
  ninjaturtles: 'linear-gradient(180deg, #1b2a12 0%, #2f4a1c 55%, #1a2810 100%)',
  godzilla: 'linear-gradient(180deg, #0a0a1a 0%, #2b0f2b 50%, #ff4500 100%)',
  powerrangers: 'radial-gradient(circle at 50% 42%, #3a3a3a 0%, #111 70%, #000 100%)',
  captainplanet: 'radial-gradient(circle at 50% 40%, #1a2a6c 0%, #0b0f2e 70%, #000 100%)',
  heman: 'linear-gradient(180deg, #3b0a5e 0%, #8a2be2 45%, #ff9933 100%)',
  messi: 'linear-gradient(180deg, #0b1d3a 0%, #13315e 55%, #2e8b3a 55%, #1f6b2a 100%)',
  nike: 'linear-gradient(180deg, #000 0%, #1a1a1a 100%)',
  onepiece: 'linear-gradient(180deg, #4fb3ff 0%, #a8dcff 52%, #1976d2 52%, #0d47a1 100%)',
  pickle: 'radial-gradient(circle at 50% 38%, #f1f8d8 0%, #b5d96a 50%, #4c7d1f 100%)',
  showme: 'radial-gradient(circle at 50% 42%, #353b49 0%, #262b36 60%, #171a21 100%)',
  bluey: 'linear-gradient(180deg, #8fd3ff 0%, #c9ecff 62%, #b8d86a 62%, #93bf45 100%)',
}

export const THEME7_KEYFRAMES = `
@keyframes t7-loop{from{offset-distance:0%}to{offset-distance:100%}}
@keyframes t7-stomp{0%{transform:translateY(-1100px)}60%{transform:translateY(0)}68%{transform:translateY(-30px)}76%,100%{transform:translateY(0)}}
@keyframes t7-quake{0%,58%{transform:translate(0,0)}62%{transform:translate(-14px,6px)}66%{transform:translate(12px,-6px)}70%{transform:translate(-8px,4px)}74%,100%{transform:translate(0,0)}}
@keyframes t7-float{from{transform:translateY(-24px) rotate(-4deg)}to{transform:translateY(24px) rotate(4deg)}}
@keyframes t7-flash{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes t7-starwipe{0%{transform:scale(0) rotate(-540deg);opacity:0}70%{transform:scale(1.08) rotate(10deg);opacity:1}85%{transform:scale(.97) rotate(-3deg)}100%{transform:scale(1) rotate(0)}}
@keyframes t7-starclip{from{clip-path:polygon(50% 50%,50% 50%,50% 50%,50% 50%,50% 50%,50% 50%,50% 50%,50% 50%,50% 50%,50% 50%)}60%{clip-path:polygon(50% -40%,68% 22%,140% 25%,82% 65%,105% 140%,50% 95%,-5% 140%,18% 65%,-40% 25%,32% 22%)}to{clip-path:polygon(50% -200%,200% -100%,300% 50%,200% 200%,100% 300%,50% 300%,-100% 300%,-200% 50%,-200% -100%,-100% -200%)}}
@keyframes t7-popup{0%{transform:translateY(260px) rotate(0)}45%{transform:translateY(-70px) rotate(-8deg)}60%{transform:translateY(-40px) rotate(6deg)}100%{transform:translateY(-55px) rotate(0)}}
@keyframes t7-lid{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(-260px,-120px) rotate(-32deg)}}
@keyframes t7-wave{from{transform:rotate(-25deg)}to{transform:rotate(20deg)}}
@keyframes t7-swoosh{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
`

// ---------- Hot Wheels ----------
const LOOP = 'M 280 30 A 250 250 0 1 1 279.9 30'
export function HotWheels({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Russo One', sans-serif", fontStyle: 'italic' }
  return (
    <div style={FULL}>
      <div style={abs({ left: -100, right: -100, top: 1560, height: 60, background: '#ff7f00', transform: 'rotate(-6deg)', boxShadow: '0 10px 0 #c25e00' })} />
      <Stack word={word} big={big} line={line} who={who} font={font} pad={130} wordSize={110} c={{ word: '#ffd200', big: '#FFFFFF', line: '#FFFFFF', who: '#fff3e0', wordExtra: outlined('#c8102e', 12), bigExtra: outlined('#c8102e', 12) }}>
        {/* the flame badge logo */}
        <div style={{ padding: '14px 60px', background: 'linear-gradient(180deg, #ff2a2a 0%, #c8102e 100%)', border: '8px solid #ffd200', borderRadius: '60px 140px 60px 140px', transform: 'skewX(-12deg) rotate(-4deg)', fontFamily: "'Russo One', sans-serif", fontStyle: 'italic', fontSize: 80, color: '#FFFFFF', ...outlined('#7a0010', 6), animation: 'hp-slam 600ms 200ms both' }}>Hot Wheels</div>
        {/* the orange loop, a car racing round it, the crest in the middle */}
        <div style={{ position: 'relative', width: 560, height: 560, animation: 'hp-pop 700ms 300ms both' }}>
          <div style={abs({ inset: 0, borderRadius: '50%', border: '50px solid #ff7f00', boxSizing: 'border-box', boxShadow: 'inset 0 0 0 6px #c25e00, 0 0 0 6px #c25e00' })} />
          <div style={abs({ inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' })}>{circleCrest(crest, t, 330, '12px solid #ffd200')}</div>
          <div style={{ ...abs({ left: 0, top: 0, width: 110, height: 50 }), offsetPath: `path('${LOOP}')`, offsetRotate: 'auto', animation: 't7-loop 1.4s linear infinite' }}>
            <svg viewBox="0 0 110 50" width="110" height="50" aria-hidden="true"><path d="M5 35 L15 18 Q25 8 45 8 L75 8 Q92 10 100 24 L106 34 L106 40 L5 40 Z" fill="#1565c0" stroke="#0a2a5c" strokeWidth="3" /><circle cx="28" cy="42" r="8" fill="#111" /><circle cx="84" cy="42" r="8" fill="#111" /></svg>
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- Barbie ----------
export function Barbie({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Pacifico', cursive" }
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={140} wordSize={96} gap={34} c={{ word: '#FFFFFF', big: '#FFFFFF', line: '#7a0a45', who: '#7a0a45', wordExtra: { textShadow: '5px 5px 0 #c2185b' }, bigExtra: { fontFamily: "'Bowlby One SC', sans-serif", ...outlined('#c2185b', 12) }, lineExtra: { fontFamily: "'Outfit', sans-serif", fontWeight: 800 } }}>
        <div style={{ fontFamily: "'Pacifico', cursive", fontSize: 180, lineHeight: 1.25, color: '#e0218a', ...outlined('#FFFFFF', 14), animation: 'hp-pop 600ms 200ms both' }}>Barbie</div>
        {/* the crest in a rhinestone ring */}
        <div style={{ animation: 'hp-pop 700ms 400ms both, t5-tilt 1.6s ease-in-out 1100ms infinite alternate' }}>
          {circleCrest(crest, t, 440, '18px dashed #FFFFFF', { boxShadow: '0 0 0 16px #e0218a, 0 0 60px 20px rgba(255,255,255,0.6)' })}
        </div>
      </Stack>
    </div>
  )
}

// ---------- Ninja Turtles ----------
function Mask({ color }) {
  return (
    <svg viewBox="0 0 160 60" width="170" height="64" aria-hidden="true">
      <path d="M4 24 Q80 4 156 24 L156 40 Q80 56 4 40 Z" fill={color} stroke="#111" strokeWidth="4" />
      <ellipse cx="54" cy="31" rx="18" ry="10" fill="#FFFFFF" stroke="#111" strokeWidth="3" />
      <ellipse cx="106" cy="31" rx="18" ry="10" fill="#FFFFFF" stroke="#111" strokeWidth="3" />
    </svg>
  )
}
export function NinjaTurtles({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bangers', 'Anton', sans-serif", letterSpacing: 3 }
  return (
    <div style={FULL}>
      {/* sewer bricks and green ooze dripping from the top */}
      <div style={abs({ inset: 0, opacity: 0.18, background: 'repeating-linear-gradient(0deg, #000 0 4px, transparent 4px 80px), repeating-linear-gradient(90deg, #000 0 4px, transparent 4px 160px)' })} />
      <div style={abs({ left: 0, right: 0, top: 0, height: 120, background: 'radial-gradient(circle at 60px 0, #7cff3a 60px, transparent 62px) 0 0 / 120px 120px repeat-x' })} />
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} wordSize={130} c={{ word: '#7cff3a', big: '#7cff3a', line: '#FFFFFF', who: '#d0f0c0', wordExtra: outlined('#111', 12), bigExtra: outlined('#111', 12) }}>
        <div style={{ fontFamily: "'Bangers', sans-serif", fontSize: 72, letterSpacing: 4, color: '#ffd200', ...outlined('#c8102e', 8), animation: 'hp-pop 600ms 200ms both' }}>NINJA TURTLES</div>
        {/* crossed katana and nunchucks, a pizza bursting out of a manhole, the crest in the middle */}
        <div style={{ position: 'relative', width: 560, height: 560, animation: 'hp-pop 700ms 300ms both' }}>
          <svg viewBox="0 0 400 400" width="900" height="900" aria-hidden="true" style={abs({ left: -170, top: -170 })}>
            <g transform="rotate(-40 200 200)"><rect x="192" y="10" width="16" height="280" rx="6" fill="#e0e0e0" stroke="#757575" strokeWidth="3" /><rect x="176" y="286" width="48" height="10" rx="4" fill="#ffd23f" /><rect x="192" y="296" width="16" height="80" rx="4" fill="#212121" /></g>
            <g transform="rotate(40 200 200)"><rect x="190" y="20" width="20" height="120" rx="8" fill="#8d5524" stroke="#3e2410" strokeWidth="3" /><path d="M200 140 Q215 170 200 200 Q185 230 200 260" fill="none" stroke="#9e9e9e" strokeWidth="6" strokeDasharray="8 4" /><rect x="190" y="260" width="20" height="120" rx="8" fill="#8d5524" stroke="#3e2410" strokeWidth="3" /></g>
          </svg>
          <div style={abs({ left: -60, top: 380, width: 680, height: 200, borderRadius: '50%', background: 'repeating-linear-gradient(90deg, #424242 0 26px, #333 26px 34px)', border: '14px solid #212121', boxSizing: 'border-box' })} />
          <div style={abs({ left: -100, top: 470, width: 760, height: 140, background: 'radial-gradient(circle at 60px 30px, #7cff3a 50px, transparent 52px) 0 0 / 130px 140px repeat-x', animation: 'hp-fade-up 500ms 600ms both' })} />
          <div style={abs({ inset: 0, borderRadius: '50%', background: '#e0a050', boxShadow: '0 16px 30px rgba(0,0,0,0.4)' })} />
          <div style={abs({ inset: 30, borderRadius: '50%', background: 'radial-gradient(circle, #ffe082 0%, #ffd54f 70%, #f9a825 100%)' })} />
          {[[90, 120], [380, 100], [70, 340], [400, 360], [230, 440], [240, 40]].map(([x, y], i) => <div key={i} style={abs({ left: x, top: y, width: 80, height: 80, borderRadius: '50%', background: '#c62828', boxShadow: 'inset -6px -6px 0 #8e0000' })} />)}
          <div style={abs({ inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' })}>{circleCrest(crest, t, 290, '12px solid #e0a050')}</div>
        </div>
        <div style={{ display: 'flex', gap: 14, animation: 'hp-fade-up 600ms 700ms both' }}>
          {['#1e6fd9', '#d32f2f', '#ff8f00', '#8e24aa'].map((c, i) => <div key={c} style={{ animation: `t5-bob 900ms ease-in-out ${i * 150}ms infinite alternate` }}><Mask color={c} /></div>)}
        </div>
      </Stack>
    </div>
  )
}

// ---------- Godzilla ----------
export function Godzilla({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Saira Stencil One', 'Anton', sans-serif" }
  const towers = [[0, 260], [110, 380], [230, 300], [330, 460], [470, 340], [580, 420], [700, 280], [800, 400], [930, 320]]
  return (
    <div style={{ ...FULL, animation: 't7-quake 1.6s ease-out both' }}>
      {/* the city skyline with lit windows */}
      {towers.map(([x, h], i) => (
        <div key={i} style={abs({ left: x, bottom: 0, width: 130, height: h, background: '#14142a', backgroundImage: 'radial-gradient(#ffd54f 3px, transparent 4px)', backgroundSize: '30px 40px' })} />
      ))}
      {/* a giant clawed foot stomping down, a tail sweeping in */}
      <div style={{ ...abs({ left: 60, top: 1300, width: 360, height: 330 }), animation: 't7-stomp 1.4s cubic-bezier(.5,0,.6,1) both' }}>
        <div style={abs({ left: 40, top: -900, width: 280, height: 1000, background: 'linear-gradient(90deg, #1f3d1a, #2f5a27, #1f3d1a)' })} />
        <div style={abs({ left: 0, top: 80, width: 360, height: 200, borderRadius: '120px 120px 30px 30px', background: '#2f5a27', border: '8px solid #14290f', boxSizing: 'border-box' })} />
        {[10, 130, 250].map((x) => <div key={x} style={abs({ left: x, top: 250, width: 0, height: 0, borderLeft: '40px solid transparent', borderRight: '40px solid transparent', borderTop: '70px solid #f5f5dc' })} />)}
      </div>
      <div style={abs({ right: -160, top: 1250, width: 600, height: 160, borderRadius: '160px 0 0 160px', background: 'linear-gradient(180deg, #2f5a27, #1f3d1a)', transform: 'rotate(-14deg)', clipPath: 'polygon(0 30%, 100% 0, 100% 100%, 0 70%)' })} />
      <Stack word={word} big={big} line={line} who={who} font={font} pad={140} wordSize={120} c={{ word: '#ff3b1f', big: '#ffd200', line: '#FFFFFF', who: '#ffd9c7', wordExtra: { textShadow: '0 0 30px #ff3b1f, 6px 6px 0 #000' }, bigExtra: { textShadow: '6px 6px 0 #000' } }}>
        <div style={{ fontFamily: "'Saira Stencil One', sans-serif", fontSize: 110, letterSpacing: 10, color: '#FFFFFF', textShadow: '0 0 30px #4fc3f7, 0 0 60px #4fc3f7', animation: 'hp-pop 600ms 900ms both' }}>GODZILLA</div>
        <div style={{ animation: 'hp-pop 700ms 1000ms both' }}>
          {circleCrest(crest, t, 420, '18px solid #ff3b1f', { boxShadow: '0 0 60px 20px rgba(79,195,247,0.6)' })}
        </div>
      </Stack>
    </div>
  )
}

// ---------- Power Rangers ----------
// One original hero: a rounded helmet with a wide visor, a star on the chest,
// white belt, gloves and boots. pose 0 = fist up, 1 = arms crossed high, 2 = victory V.
function Hero({ color, pose }) {
  const trim = color === '#212121' ? '#9e9e9e' : '#FFFFFF'
  const arms = [
    ['M40 92 L22 120 L18 150', 'M90 92 L112 64 L116 30'],
    ['M40 92 L70 60 L96 40', 'M90 92 L60 60 L34 40'],
    ['M40 92 L18 62 L8 32', 'M90 92 L112 62 L122 32'],
  ][pose]
  const fists = [[[18, 150], [116, 30]], [[96, 40], [34, 40]], [[8, 32], [122, 32]]][pose]
  return (
    <svg viewBox="0 0 130 250" width="140" height="270" aria-hidden="true">
      {arms.map((d) => <path key={d} d={d} fill="none" stroke={color} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />)}
      {fists.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="11" fill={trim} />)}
      <path d="M44 160 L38 228 L58 228 L65 180 L72 228 L92 228 L86 160 Z" fill={color} />
      <rect x="34" y="224" width="28" height="18" rx="5" fill={trim} />
      <rect x="68" y="224" width="28" height="18" rx="5" fill={trim} />
      <rect x="38" y="84" width="54" height="80" rx="14" fill={color} />
      <rect x="38" y="150" width="54" height="12" fill={trim} />
      <path d="M65 102 L70 115 L84 115 L73 123 L77 137 L65 129 L53 137 L57 123 L46 115 L60 115 Z" fill="#ffd600" stroke={trim} strokeWidth="2" />
      <circle cx="65" cy="50" r="36" fill={color} stroke={trim} strokeWidth="4" />
      <rect x="35" y="42" width="60" height="22" rx="11" fill="#111" />
      <rect x="40" y="46" width="22" height="6" rx="3" fill="#FFFFFF" opacity="0.5" />
      <rect x="61" y="8" width="8" height="18" rx="4" fill={trim} />
    </svg>
  )
}
const BOLT = 'M60 0 L20 90 L50 90 L30 180 L90 70 L58 70 L80 0 Z'
export function PowerRangers({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Russo One', sans-serif" }
  const colors = ['#d50000', '#1565c0', '#ffd600', '#ff4fa3', '#212121', '#00c853']
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} wordSize={110} c={{ word: '#FFFFFF', big: '#ffd600', line: '#FFFFFF', who: '#e0e0e0', wordExtra: { textShadow: '0 0 20px #ffd600, 6px 6px 0 #d50000' }, bigExtra: { textShadow: '6px 6px 0 #d50000' } }}>
        <div style={{ fontFamily: "'Russo One', sans-serif", fontSize: 76, letterSpacing: 4, color: '#d50000', ...outlined('#FFFFFF', 8), animation: 'hp-pop 600ms 200ms both' }}>POWER RANGERS</div>
        {/* the gold power coin with the crest */}
        <div style={{ animation: 'hp-zoom-in 700ms 300ms both' }}>
          <div style={{ width: 340, height: 340, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #fff3b0 0%, #ffd23f 45%, #c79100 100%)', border: '14px solid #cfd8dc', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 60px rgba(255,214,0,0.6)' }}>
            {circleCrest(crest, t, 230, '10px solid #c79100')}
          </div>
        </div>
        {/* an original team of six colour-coded heroes, striking poses */}
        <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end' }}>
          {colors.map((c, i) => (
            <div key={c} style={{ animation: `hp-fade-up 500ms ${500 + i * 120}ms both` }}>
              <div style={{ animation: `t5-bob 900ms ease-in-out ${i * 150}ms infinite alternate` }}><Hero color={c} pose={i % 3} /></div>
            </div>
          ))}
        </div>
      </Stack>
    </div>
  )
}

// ---------- Captain Planet ----------
export function CaptainPlanet({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  const rings = [['EARTH', '#43a047'], ['FIRE', '#e53935'], ['WIND', '#eceff1'], ['WATER', '#1e88e5'], ['HEART', '#ff4fa3']]
  return (
    <div style={FULL}>
      <div style={abs({ inset: 0, backgroundImage: 'radial-gradient(#FFFFFF 1.5px, transparent 2px)', backgroundSize: '90px 110px', opacity: 0.6 })} />
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} wordSize={104} c={{ word: '#7CFC00', big: '#FFFFFF', line: '#FFFFFF', who: '#cfe8ff', wordExtra: { textShadow: '6px 6px 0 #c62828' }, bigExtra: { textShadow: '6px 6px 0 #1e88e5' } }}>
        <div style={{ fontFamily: "'Bowlby One SC', sans-serif", fontSize: 72, color: '#e53935', ...outlined('#FFD23F', 8), animation: 'hp-pop 600ms 200ms both' }}>CAPTAIN PLANET</div>
        {/* the Earth with the crest, five ring colours orbiting */}
        <div style={{ position: 'relative', width: 700, height: 700, animation: 'hp-pop 700ms 300ms both' }}>
          <div style={abs({ left: 120, top: 120, width: 460, height: 460, borderRadius: '50%', overflow: 'hidden', background: '#1e88e5', boxShadow: '0 0 60px rgba(79,195,247,0.7)' })}>
            {[[40, 60, 180, 120], [260, 30, 160, 200], [60, 260, 200, 150], [280, 300, 140, 110]].map(([x, y, w, h], i) => <div key={i} style={abs({ left: x, top: y, width: w, height: h, borderRadius: '45% 55% 50% 40%', background: '#43a047' })} />)}
          </div>
          <div style={abs({ left: 200, top: 200, width: 300, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' })}>{circleCrest(crest, t, 280, '12px solid #FFFFFF')}</div>
          <div style={{ ...abs({ inset: 0 }), animation: 't5-spin 8s linear infinite' }}>
            {rings.map(([name, c], i) => {
              const a = (i / rings.length) * Math.PI * 2
              return <div key={name} title={name} style={abs({ left: 350 + Math.cos(a) * 310 - 45, top: 350 + Math.sin(a) * 310 - 45, width: 90, height: 90, borderRadius: '50%', background: '#ffd23f', border: `22px solid ${c}`, boxSizing: 'border-box', boxShadow: `0 0 30px ${c}` })} />
            })}
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- He-Man ----------
export function HeMan({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Metal Mania', 'Cinzel', serif" }
  return (
    <div style={FULL}>
      {/* a castle on a crag at the bottom */}
      <div style={abs({ left: 0, right: 0, bottom: 0, height: 300, background: '#2a1640', clipPath: 'polygon(0 100%, 0 50%, 15% 40%, 25% 55%, 35% 20%, 40% 20%, 40% 0, 46% 0, 46% 12%, 54% 12%, 54% 0, 60% 0, 60% 20%, 65% 20%, 75% 50%, 88% 35%, 100% 50%, 100% 100%)' })} />
      <Stack word={word} big={big} line={line} who={who} font={font} pad={140} wordSize={104} c={{ word: '#ffd23f', big: '#ffd23f', line: '#FFFFFF', who: '#f3e5ff', wordExtra: { textShadow: '6px 6px 0 #3b0a5e' }, bigExtra: { textShadow: '7px 7px 0 #3b0a5e' } }}>
        {/* the sword raised high, lightning off the tip, the crest at the guard */}
        <div style={{ position: 'relative', width: 600, height: 760, animation: 'hp-zoom-in 700ms 200ms both' }}>
          {[[-60, -20], [60, -20], [-110, 40], [110, 40]].map(([dx, r], i) => (
            <svg key={i} viewBox="0 0 100 180" width="90" height="160" aria-hidden="true" style={{ ...abs({ left: 255 + dx, top: -40 }), transform: `rotate(${dx > 0 ? 30 + r : -30 - r}deg)`, animation: `t7-flash 600ms ${i * 120}ms infinite` }}>
              <path d={BOLT} fill="#fff59d" stroke="#ffd23f" strokeWidth="4" />
            </svg>
          ))}
          <div style={abs({ left: 260, top: 40, width: 80, height: 440, background: 'linear-gradient(90deg, #b0bec5 0%, #FFFFFF 50%, #90a4ae 100%)', clipPath: 'polygon(50% 0, 100% 10%, 100% 100%, 0 100%, 0 10%)', boxShadow: '0 0 40px #FFFFFF' })} />
          <div style={abs({ left: 60, top: 470, width: 480, height: 60, borderRadius: 30, background: 'linear-gradient(180deg, #ffe082, #c79100)', border: '6px solid #7a5600', boxSizing: 'border-box' })} />
          <div style={abs({ left: 265, top: 530, width: 70, height: 200, background: 'repeating-linear-gradient(0deg, #5d4037 0 20px, #8d6e63 20px 40px)' })} />
          <div style={abs({ left: 170, top: 370, width: 260, height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center' })}>{circleCrest(crest, t, 250, '12px solid #c79100')}</div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- Messi ----------
export function Messi({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={140} wordSize={120} c={{ word: '#FFFFFF', big: '#75aadb', line: '#FFFFFF', who: '#e3f2fd', wordExtra: { textShadow: '6px 6px 0 #75aadb' }, bigExtra: outlined('#FFFFFF', 10) }}>
        {/* the number 10 shirt from behind, the crest on a ball */}
        <div style={{ position: 'relative', width: 700, height: 720, animation: 'hp-pop 700ms 200ms both' }}>
          <div style={abs({ left: 50, top: 0, width: 600, height: 680, background: 'repeating-linear-gradient(90deg, #75aadb 0 75px, #FFFFFF 75px 150px)', clipPath: 'polygon(28% 0, 72% 0, 100% 14%, 92% 34%, 80% 30%, 80% 100%, 20% 100%, 20% 30%, 8% 34%, 0 14%)', filter: 'drop-shadow(0 16px 20px rgba(0,0,0,0.3))' })} />
          <div style={abs({ left: 50, top: 110, width: 600, textAlign: 'center', fontFamily: "'Graduate', 'Anton', sans-serif", fontSize: 84, letterSpacing: 6, color: '#0b1d3a' })}>MESSI</div>
          <div style={abs({ left: 50, top: 190, width: 600, textAlign: 'center', fontFamily: "'Graduate', 'Anton', sans-serif", fontSize: 300, lineHeight: 1, color: '#0b1d3a', ...outlined('#ffd23f', 8) })}>10</div>
          <div style={{ ...abs({ left: 470, top: 470 }), animation: 't5-bob 1.4s ease-in-out 900ms infinite alternate' }}>
            {circleCrest(crest, t, 240, '12px dashed #111')}
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- Nike ----------
const SWOOSH = 'M8 78 C 30 100 70 92 196 22 C 92 74 52 86 36 72 C 26 62 30 46 46 28 C 18 44 -4 62 8 78 Z'
export function Nike({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Anton', sans-serif", fontStyle: 'italic', letterSpacing: 1 }
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={160} wordSize={140} c={{ word: '#FFFFFF', big: '#d4ff00', line: '#FFFFFF', who: '#bdbdbd' }}>
        {/* the swoosh drawing itself, the crest riding on it */}
        <div style={{ position: 'relative', width: 900, height: 600 }}>
          <svg viewBox="0 0 200 100" width="900" height="450" aria-hidden="true" style={{ ...abs({ left: 0, top: 120 }), animation: 't7-swoosh 700ms 200ms cubic-bezier(.3,0,.2,1) both' }}>
            <path d={SWOOSH} fill="#FFFFFF" />
          </svg>
          <div style={{ ...abs({ left: 120, top: 0 }), animation: 'hp-pop 600ms 800ms both' }}>
            {circleCrest(crest, t, 300, '12px solid #d4ff00')}
          </div>
          <div style={{ ...abs({ left: 450, top: 40 }), fontFamily: "'Anton', sans-serif", fontStyle: 'italic', fontSize: 86, lineHeight: 0.95, color: '#d4ff00', animation: 'hp-fade-up 500ms 1000ms both' }}>JUST<br />DO IT.</div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- Bluey ----------
// An original pup: golden, round, floppy brown ears, wagging tail, looking up.
function Pup() {
  return (
    <svg viewBox="0 0 220 220" width="320" height="320" aria-hidden="true">
      <g style={{ transformOrigin: '170px 150px', animation: 't6-sway 300ms ease-in-out infinite alternate' }}><path d="M170 150 Q205 120 200 90" fill="none" stroke="#e0a040" strokeWidth="16" strokeLinecap="round" /></g>
      <ellipse cx="120" cy="160" rx="62" ry="44" fill="#f2c15c" />
      <ellipse cx="120" cy="176" rx="36" ry="22" fill="#fff3d6" />
      <rect x="80" y="180" width="22" height="34" rx="10" fill="#f2c15c" /><rect x="138" y="180" width="22" height="34" rx="10" fill="#f2c15c" />
      <ellipse cx="91" cy="214" rx="15" ry="7" fill="#fff3d6" /><ellipse cx="149" cy="214" rx="15" ry="7" fill="#fff3d6" />
      <circle cx="82" cy="92" r="50" fill="#f2c15c" />
      <path d="M40 70 Q20 110 36 140 Q52 130 56 88 Z" fill="#8d5a2b" />
      <path d="M124 70 Q144 110 128 140 Q112 130 108 88 Z" fill="#8d5a2b" />
      <ellipse cx="82" cy="112" rx="28" ry="20" fill="#fff3d6" />
      <circle cx="66" cy="84" r="8" fill="#2b1a0e" /><circle cx="98" cy="84" r="8" fill="#2b1a0e" />
      <circle cx="68" cy="81" r="3" fill="#FFFFFF" /><circle cx="100" cy="81" r="3" fill="#FFFFFF" />
      <ellipse cx="82" cy="104" rx="9" ry="6" fill="#2b1a0e" />
      <path d="M72 116 Q82 124 92 116" fill="none" stroke="#2b1a0e" strokeWidth="3" strokeLinecap="round" />
      <path d="M78 120 Q82 134 86 120 Z" fill="#ff6f8f" />
    </svg>
  )
}
export function Bluey({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  return (
    <div style={FULL}>
      {/* a backyard: a fence and a big shady tree */}
      <div style={abs({ left: 0, right: 0, top: 1060, height: 130, background: 'repeating-linear-gradient(90deg, #f3e3c3 0 70px, #d9c39a 70px 76px)' })} />
      <div style={abs({ left: 760, top: 900, width: 60, height: 360, background: '#8d6e63' })} />
      <div style={abs({ left: 620, top: 700, width: 360, height: 280, borderRadius: '50%', background: '#7cb342' })} />
      {/* the pup bounding along the grass after the balloon */}
      <div style={{ ...abs({ left: 40, top: 1560 }), animation: 'hp-fade-up 500ms 600ms both' }}>
        <div style={{ animation: 't5-bob 450ms ease-in-out infinite alternate' }}><Pup /></div>
      </div>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} wordSize={110} c={{ word: '#FFFFFF', big: '#2b4fa0', line: '#1d3570', who: '#1d3570', wordExtra: outlined('#2b4fa0', 12), bigExtra: outlined('#FFFFFF', 10) }}>
        <div style={{ fontFamily: "'Bowlby One SC', sans-serif", fontSize: 130, color: '#88cafc', ...outlined('#1d3570', 12), animation: 'hp-pop 600ms 200ms both' }}>Bluey</div>
        {/* keepy uppy: a balloon with the crest, floating */}
        <div style={{ position: 'relative', width: 480, height: 620, animation: 'hp-pop 700ms 300ms both' }}>
          <div style={{ ...abs({ inset: 0 }), animation: 't7-float 1.6s ease-in-out 1s infinite alternate' }}>
            <div style={abs({ left: 238, top: 440, width: 4, height: 180, background: '#555' })} />
            <div style={abs({ left: 20, top: 0, width: 440, height: 480, borderRadius: '50% 50% 48% 48%', background: 'radial-gradient(circle at 35% 30%, #ff8a80 0%, #e53935 60%, #b71c1c 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
              {circleCrest(crest, t, 280, '12px solid #FFFFFF')}
            </div>
            <div style={abs({ left: 222, top: 470, width: 36, height: 26, background: '#b71c1c', clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' })} />
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- One Piece ----------
export function OnePiece({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bangers', 'Anton', sans-serif", letterSpacing: 3 }
  return (
    <div style={FULL}>
      {/* waves and a little ship on the horizon */}
      <div style={abs({ left: 0, right: 0, top: 980, height: 60, background: 'radial-gradient(circle at 40px 60px, #1976d2 40px, transparent 42px) 0 0 / 80px 60px repeat-x' })} />
      <svg viewBox="0 0 200 160" width="240" height="192" aria-hidden="true" style={{ ...abs({ left: 40, top: 850 }), animation: 't5-tilt 2s ease-in-out infinite alternate' }}>
        <path d="M20 110 L180 110 L160 150 L40 150 Z" fill="#8d5524" stroke="#3e2410" strokeWidth="5" />
        <rect x="96" y="10" width="8" height="100" fill="#5d3a1a" />
        <path d="M104 20 Q160 50 104 100 Z" fill="#FFFFFF" stroke="#999" strokeWidth="3" />
        <path d="M96 20 Q40 50 96 100 Z" fill="#FFFFFF" stroke="#999" strokeWidth="3" />
      </svg>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={140} wordSize={120} c={{ word: '#FFFFFF', big: '#ffd23f', line: '#FFFFFF', who: '#e3f2fd', wordExtra: outlined('#c62828', 12), bigExtra: outlined('#3e2410', 12) }}>
        <div style={{ fontFamily: "'Bangers', sans-serif", fontSize: 120, letterSpacing: 8, color: '#ffd23f', ...outlined('#3e2410', 12), animation: 'hp-slam 600ms 200ms both' }}>ONE PIECE</div>
        {/* a WANTED poster with the crest, a straw hat hung on its corner */}
        <div style={{ position: 'relative', width: 560, height: 720, animation: 'hp-pop 700ms 400ms both, t5-tilt 2s ease-in-out 1100ms infinite alternate' }}>
          <div style={abs({ left: 40, top: 40, width: 480, height: 660, background: 'linear-gradient(160deg, #f5e6c4 0%, #e8d3a2 100%)', boxShadow: '0 20px 40px rgba(0,0,0,0.35)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 30, boxSizing: 'border-box' })}>
            <div style={{ fontFamily: "'Rye', serif", fontSize: 96, color: '#3e2410', lineHeight: 1 }}>WANTED</div>
            <div style={{ marginTop: 20, width: 380, height: 360, background: '#FFFFFF', border: '8px solid #3e2410', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Crest src={crest} house={t} size={280} />
            </div>
            <div style={{ marginTop: 14, fontFamily: "'Rye', serif", fontSize: 40, color: '#3e2410' }}>{t.name.toUpperCase()}</div>
            <div style={{ fontFamily: "'Rye', serif", fontSize: 48, color: '#3e2410' }}>฿ 1,000,000,000</div>
          </div>
          <svg viewBox="0 0 200 110" width="300" height="165" aria-hidden="true" style={{ ...abs({ left: 340, top: -40 }), transform: 'rotate(18deg)' }}>
            <ellipse cx="100" cy="80" rx="96" ry="24" fill="#f2c94c" stroke="#b8860b" strokeWidth="4" />
            <path d="M40 80 Q40 10 100 10 Q160 10 160 80 Z" fill="#f2c94c" stroke="#b8860b" strokeWidth="4" />
            <path d="M42 66 Q100 54 158 66 L159 80 Q100 70 41 80 Z" fill="#d32f2f" />
          </svg>
        </div>
      </Stack>
    </div>
  )
}

// ---------- Show me what you got (the family's own picture) ----------
export function ShowMe({ big, line, who, word }) {
  const font = { fontFamily: "'Anton', 'Bebas Neue', sans-serif", letterSpacing: 2 }
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={110} wordSize={110} c={{ word: '#FFFFFF', big: '#2f7fd6', line: '#FFFFFF', who: '#cfd8e3', wordExtra: outlined('#1a4f9c', 8), bigExtra: outlined('#FFFFFF', 6) }}>
        {/* star wipe: the picture spins and grows out of a star */}
        <div style={{ position: 'relative', width: 1000, height: 1000, animation: 't7-starclip 1100ms 200ms ease-out both' }}>
          {/* fallback lettering under the picture, seen only if the file is missing */}
          <div style={{ ...abs({ inset: 0 }), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: "'Anton', sans-serif", fontSize: 190, lineHeight: 1, color: '#2f7fd6' }}>SHOW ME WHAT YOU GOT</div>
          <img src="/celebrations/showme.png" alt="" onError={(e) => { e.currentTarget.style.visibility = 'hidden' }} style={{ position: 'relative', width: 1000, height: 1000, objectFit: 'contain', display: 'block', animation: 't7-starwipe 1100ms 200ms cubic-bezier(.2,1.2,.4,1) both, t5-bob 900ms ease-in-out 1500ms infinite alternate' }} />
        </div>
      </Stack>
    </div>
  )
}

// ---------- Pickle ----------
// An original pickle: bumpy and green, with a grin and waving arms.
function PickleGuy({ w = 200 }) {
  const bumps = [[46, 70], [112, 92], [58, 150], [120, 190], [50, 236], [104, 272], [80, 120], [86, 222]]
  return (
    <svg viewBox="0 0 200 360" width={w} height={w * 1.8} aria-hidden="true" style={{ overflow: 'visible' }}>
      <g style={{ transformOrigin: '30px 170px', animation: 't7-wave 500ms ease-in-out infinite alternate' }}>
        <path d="M30 170 Q-10 130 -20 90" fill="none" stroke="#2e5d1b" strokeWidth="9" strokeLinecap="round" />
        <circle cx="-20" cy="86" r="13" fill="#7cb342" stroke="#2e5d1b" strokeWidth="5" />
      </g>
      <g style={{ transformOrigin: '170px 170px', animation: 't7-wave 500ms ease-in-out 250ms infinite alternate-reverse' }}>
        <path d="M170 170 Q210 130 220 90" fill="none" stroke="#2e5d1b" strokeWidth="9" strokeLinecap="round" />
        <circle cx="220" cy="86" r="13" fill="#7cb342" stroke="#2e5d1b" strokeWidth="5" />
      </g>
      <rect x="22" y="10" width="156" height="340" rx="78" fill="#6aa84f" stroke="#2e5d1b" strokeWidth="8" />
      <rect x="44" y="34" width="28" height="120" rx="14" fill="#a5d66f" opacity="0.6" />
      {bumps.map(([x, y], i) => <circle key={i} cx={x + 10} cy={y} r="7" fill="#4f8a35" />)}
      <circle cx="74" cy="120" r="22" fill="#FFFFFF" stroke="#2e5d1b" strokeWidth="5" />
      <circle cx="126" cy="120" r="22" fill="#FFFFFF" stroke="#2e5d1b" strokeWidth="5" />
      <circle cx="78" cy="124" r="10" fill="#1b1b1b" />
      <circle cx="122" cy="124" r="10" fill="#1b1b1b" />
      <circle cx="81" cy="120" r="3.5" fill="#FFFFFF" />
      <circle cx="125" cy="120" r="3.5" fill="#FFFFFF" />
      <ellipse cx="56" cy="160" rx="12" ry="7" fill="#ff8a80" opacity="0.7" />
      <ellipse cx="144" cy="160" rx="12" ry="7" fill="#ff8a80" opacity="0.7" />
      <path d="M68 166 Q100 206 132 166 Z" fill="#7a1f1f" stroke="#2e5d1b" strokeWidth="5" strokeLinejoin="round" />
      <path d="M86 186 Q100 196 114 186" fill="#ff6f8f" />
    </svg>
  )
}

export function Pickle({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  return (
    <div style={FULL}>
      {/* deli checkerboard along the bottom */}
      <div style={abs({ left: 0, right: 0, bottom: 0, height: 240, background: 'repeating-conic-gradient(#2e5d1b 0 25%, #f1f8d8 0 50%) 0 0 / 80px 80px', opacity: 0.35 })} />
      <Stack word={word} big={big} line={line} who={who} font={font} pad={130} wordSize={112} c={{ word: '#FFFFFF', big: '#2e5d1b', line: '#1f3f12', who: '#1f3f12', wordExtra: outlined('#2e5d1b', 12), bigExtra: outlined('#FFFFFF', 10) }}>
        <div style={{ position: 'relative', width: 640, height: 900, animation: 'hp-pop 700ms 200ms both' }}>
          {/* the pickle pops out of the jar and waves */}
          <div style={{ ...abs({ left: 220, top: 40 }), animation: 't7-popup 900ms 700ms cubic-bezier(.3,1.4,.5,1) both' }}>
            <div style={{ animation: 't5-bob 700ms ease-in-out 1600ms infinite alternate' }}><PickleGuy w={200} /></div>
          </div>
          {/* the jar: glass, brine, pickles inside, the crest on the label */}
          <div style={abs({ left: 70, top: 300, width: 500, height: 580, borderRadius: '70px 70px 90px 90px', background: 'linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(214,230,120,0.85) 18%, rgba(170,200,70,0.9) 100%)', border: '12px solid rgba(255,255,255,0.85)', boxSizing: 'border-box', overflow: 'hidden', boxShadow: '0 24px 40px rgba(0,0,0,0.25)' })}>
            {[[40, 120, -12], [330, 110, 14], [60, 380, 8], [340, 380, -10], [190, 430, 4]].map(([x, y, r], i) => (
              <div key={i} style={abs({ left: x, top: y, width: 90, height: 170, borderRadius: 45, background: '#5c9a3c', border: '5px solid #2e5d1b', transform: `rotate(${r}deg)` })} />
            ))}
            {[[120, 60], [380, 220], [90, 300], [300, 480]].map(([x, y], i) => (
              <div key={`d${i}`} style={abs({ left: x, top: y, width: 50, height: 8, background: '#2e5d1b', borderRadius: 4, transform: `rotate(${i * 40}deg)`, opacity: 0.7 })} />
            ))}
            <div style={abs({ left: 0, right: 0, top: 150, height: 290, background: '#fff8e1', borderTop: '8px solid #c62828', borderBottom: '8px solid #c62828', display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
              {circleCrest(crest, t, 250, '10px solid #2e5d1b')}
            </div>
            <div style={abs({ left: 28, top: 20, width: 34, height: 520, borderRadius: 17, background: 'rgba(255,255,255,0.35)' })} />
          </div>
          {/* the lid, flipped off */}
          <div style={{ ...abs({ left: 90, top: 250, width: 460, height: 80, borderRadius: 16, background: 'repeating-linear-gradient(90deg, #d4a017 0 18px, #b8860b 18px 24px)', border: '6px solid #7a5a05', boxSizing: 'border-box' }), animation: 't7-lid 500ms 600ms cubic-bezier(.3,1.3,.5,1) both' }} />
        </div>
      </Stack>
    </div>
  )
}

export const THEME7_VIEWS = { pickle: Pickle, showme: ShowMe, onepiece: OnePiece, hotwheels: HotWheels, barbie: Barbie, ninjaturtles: NinjaTurtles, godzilla: Godzilla, powerrangers: PowerRangers, captainplanet: CaptainPlanet, heman: HeMan, messi: Messi, nike: Nike, bluey: Bluey }

const stars = (rain, colors, delay = 150) => rain(40, 'star5', colors, { vy: 1.5, vyr: 2, r: 10, rr: 8, sw: 0.8, spread: 1.4, spin: 0.08, delay })

// ---------- effect setups ----------
export const THEME7_FX = {
  hotwheels({ rain }) {
    rain(60, 'c', ['#ff7f00', '#ffd200', '#c8102e'], { vy: 2, vyr: 3, r: 14, rr: 10, sw: 1, spread: 1.5 })
    stars(rain, ['#ffd200', '#FFFFFF'])
  },
  barbie({ rain, rise }) {
    rise(80, 'heart', ['#FFFFFF', '#ff4fa3', '#ffd1e8', '#e0218a'], { vy: 1.6, vyr: 2.4, r: 12, rr: 14, sw: 1.2, delay: 150 })
    stars(rain, ['#FFFFFF', '#ffd1e8'])
  },
  ninjaturtles({ rain }) {
    rain(100, 'c', ['#1e6fd9', '#d32f2f', '#ff8f00', '#8e24aa', '#7cff3a'], { vy: 2.4, vyr: 3, r: 8, rr: 6, sw: 1.4, spread: 1.6 })
  },
  godzilla({ w, h, parts, R }) {
    for (let i = 0; i < 30; i++) parts.push({ kind: 'puff', x: R(0, w * 0.5), y: h * 0.82 + R(-40, 40), vx: R(-1.5, 1.5), vy: R(-1.4, -0.3), r: R(40, 90), c: '#9e9e9e', life: 160, max: 160, delay: 80 + Math.floor(R(0, 30)) })
    for (let i = 0; i < 80; i++) parts.push({ kind: 'c', x: w * 0.22 + R(-120, 120), y: h * 0.84, vx: R(-10, 10), vy: R(-18, -6), r: R(5, 11), c: ['#424242', '#616161', '#ffd54f'][i % 3], rot: R(0, 6), g: 0.5, life: 200, delay: 80 })
  },
  powerrangers({ rain }) {
    rain(100, 'star5', ['#d50000', '#1565c0', '#ffd600', '#ff4fa3', '#00c853', '#FFFFFF'], { vy: 2, vyr: 3, r: 12, rr: 10, sw: 1, spread: 1.5, spin: 0.06 })
  },
  captainplanet({ rain }) {
    rain(100, 'c', ['#43a047', '#e53935', '#eceff1', '#1e88e5', '#ff4fa3'], { vy: 2, vyr: 3, r: 8, rr: 6, sw: 1.2, spread: 1.6 })
    stars(rain, ['#FFFFFF', '#ffd23f'])
  },
  heman({ rain }) {
    rain(60, 'star5', ['#fff59d', '#ffd23f', '#FFFFFF'], { vy: 2, vyr: 3, r: 14, rr: 10, sw: 1, spread: 1.5, spin: 0.06 })
    stars(rain, ['#ffd23f', '#e1bee7'])
  },
  messi({ rain }) {
    rain(120, 'c', ['#75aadb', '#FFFFFF', '#ffd23f'], { vy: 2.2, vyr: 3, r: 8, rr: 6, sw: 1.4, spread: 1.6 })
    stars(rain, ['#ffd23f'])
  },
  nike({ rain }) {
    rain(80, 'c', ['#FFFFFF', '#d4ff00', '#ff6a00'], { vy: 2.4, vyr: 3, r: 7, rr: 6, sw: 1.2, spread: 1.5, delay: 60 })
  },
  onepiece({ w, h, parts, R, rain }) {
    for (let i = 0; i < 70; i++) parts.push({ kind: 'coin', x: w / 2 + R(-200, 200), y: h * 0.45, vx: R(-10, 10), vy: R(-24, -10), r: R(13, 20), c: '#FFD23F', rot: R(0, 6), spin: 0.18, g: 0.5, life: 300, delay: 60 + Math.floor(R(0, 3)) * 50 })
    rain(60, 'c', ['#d32f2f', '#f2c94c', '#FFFFFF'], { vy: 2, vyr: 3, r: 8, rr: 6, sw: 1.2, spread: 1.5, delay: 100 })
  },
  pickle({ rain, rise }) {
    rise(60, 'bubble', ['#FFFFFF', '#f1f8d8'], { vy: 1.4, vyr: 2.2, r: 8, rr: 14, sw: 1.2, delay: 200 })
    rain(70, 'leaf', ['#2e5d1b', '#7cb342', '#c5e1a5'], { vy: 1.4, vyr: 2, r: 14, rr: 8, sw: 1.6, spread: 1.5, spin: 0.08 })
    rain(60, 'c', ['#6aa84f', '#d4a017', '#c62828', '#FFFFFF'], { vy: 2, vyr: 3, r: 8, rr: 6, sw: 1.2, spread: 1.5, delay: 120 })
  },
  showme({ rain }) {
    rain(110, 'c', ['#2f7fd6', '#1a4f9c', '#f2d16b', '#FFFFFF'], { vy: 2.2, vyr: 3, r: 9, rr: 7, sw: 1.3, spread: 1.6, delay: 250 })
    stars(rain, ['#f2d16b', '#FFFFFF'], 400)
  },
  bluey({ rain }) {
    rain(80, 'leaf', ['#7cb342', '#9ccc65', '#c5e1a5'], { vy: 1.4, vyr: 2, r: 14, rr: 8, sw: 1.6, spread: 1.5, spin: 0.08 })
    rain(60, 'c', ['#88cafc', '#2b4fa0', '#e53935', '#ffd23f'], { vy: 2, vyr: 3, r: 8, rr: 6, sw: 1.2, spread: 1.5, delay: 100 })
  },
}
