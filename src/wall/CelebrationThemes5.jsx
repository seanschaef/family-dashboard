import { Crest } from './CelebrationThemes.jsx'
import { whoStyle, circleCrest, outlined } from './CelebrationThemes3.jsx'

// Nineteen more looks for the points celebration (see Celebration.jsx). They
// share one layout (headline, a centrepiece holding the house crest, the big
// points number, the line and who did it) via Stack below. Canvas effects are
// set up in THEME5_FX using shapes that already exist.
//   teatime  - a teacup with steam;        coffee   - a latte with the crest in the foam
//   eggs     - the crest as a fried egg's yolk; chickens - a hen and the crest in an egg
//   bears    - a honey pot;                cows     - a cowbell on a spotty field
//   chefs    - a cloche lifts off a plate; mobboss  - pinstripes, a fedora, a gold ring
//   goats    - a goat on a cliff;          foxes    - autumn woods and a moon
//   hikers   - a trail and a compass;      airplane - a plane window, a plane flying past
//   diving   - a diver off the high board; bed      - a pillow and floating Zzz
//   rugby    - posts and a rugby ball;     cricket  - stumps and flying bails
//   baseball - a ball and a swinging bat;  candles  - a candlelit row
//   waterpolo- pool lanes, a goal and a ball

export const THEME5_STYLES = ['teatime', 'coffee', 'eggs', 'chickens', 'bears', 'cows', 'chefs', 'mobboss', 'goats', 'foxes', 'hikers', 'airplane', 'diving', 'bed', 'rugby', 'cricket', 'baseball', 'candles', 'waterpolo']

export const THEME5_WORDS = {
  teatime: ['TEA-RIFIC!', 'PINKIES UP!', 'JOLLY GOOD!', 'SPOT OF BRILLIANCE!', 'STEEPED IN GLORY!', 'TEA-TOTALLY AWESOME!', 'BISCUIT EARNED!', 'CUPPA CHAMPION!', 'BREWED TO PERFECTION!', 'SIMPLY SPLENDID!', 'RIGHT POSH!'],
  coffee: ['FRESHLY BREWED!', 'ESPRESSO YOURSELF!', 'BEAN THERE, DONE THAT!', 'LATTE LOVE!', 'DOUBLE SHOT!', 'FULL OF BEANS!', 'BREW-TIFUL!', 'GRIND TIME!', 'MOCHA MAGIC!', 'WIDE AWAKE!', 'CUP OF CHAMPIONS!'],
  eggs: ['EGG-CELLENT!', 'SUNNY SIDE UP!', 'CRACKED IT!', 'EGG-STRAORDINARY!', 'OVER EASY!', 'NO YOLK!', 'HARD-BOILED HERO!', 'EGG-SACTLY RIGHT!', 'EGG-CEPTIONAL!', 'SCRAMBLED TO WIN!', 'SHELL YEAH!'],
  chickens: ['WINNER WINNER!', 'CLUCKING BRILLIANT!', 'RULE THE ROOST!', 'COCK-A-DOODLE-DOO!', 'HEN-TASTIC!', 'EGG-STATIC!', 'TOP OF THE PECKING ORDER!', 'BAWK BAWK!', 'NO CHICKENING OUT!', 'POULTRY IN MOTION!', 'FREE RANGE FUN!'],
  bears: ['BEARY GOOD!', 'UN-BEAR-LIEVABLE!', 'BEAR HUG!', 'GRRRREAT!', 'HONEY OF A JOB!', 'PAWSOME!', 'ROAR-SOME!', 'GRIZZLY GOOD!', 'MAMA BEAR APPROVED!', 'HIBERNATION EARNED!', 'BEAR-Y IMPRESSIVE!'],
  cows: ['MOO-VELOUS!', 'UDDERLY AMAZING!', 'HOLY COW!', 'MOO-TASTIC!', 'CREAM OF THE CROP!', 'DAIRY GOOD!', 'MOOOOO!', 'BEST IN THE HERD!', 'MILKED IT!', 'COW-ABUNGA!', 'HOW NOW, WOW!'],
  chefs: ['CHEF’S KISS!', 'ORDER UP!', 'YES, CHEF!', 'BON APPÉTIT!', 'FIVE STARS!', 'NAILED THE RECIPE!', 'SOUS-PERB!', 'WHISK-TASTIC!', 'HOT FROM THE OVEN!', 'SPICE IT UP!', 'COOKING WITH GAS!'],
  mobboss: ['THE BOSS APPROVES!', 'YOU’RE MADE!', 'FAMILY BUSINESS!', 'CAPO OF CHORES!', 'RESPECT!', 'NICE WORK, KID!', 'FUGGEDABOUTIT!', 'BIG CHEESE!', 'MADE THE FAMILY PROUD!', 'THE DON IS PLEASED!', 'A JOB DONE RIGHT!'],
  goats: ['G.O.A.T.!', 'GREATEST OF ALL TIME!', 'BAAAA-RILLIANT!', 'KID-TASTIC!', 'GOAT-ALLY AWESOME!', 'PEAK PERFORMANCE!', 'NO KIDDING!', 'BLEAT-ASTIC!', 'STUBBORNLY GREAT!', 'HEAD OF THE HERD!', 'CLIFFHANGER!'],
  foxes: ['FOXY!', 'OUTFOXED!', 'CLEVER AS A FOX!', 'FOX-TASTIC!', 'SLY MOVE!', 'TAIL OF GLORY!', 'BUSHY-TAILED!', 'SMART COOKIE!', 'FURRY FANTASTIC!', 'FOXTROT!', 'CUNNING PLAN!'],
  hikers: ['TRAIL BLAZER!', 'HAPPY TRAILS!', 'WORTH THE CLIMB!', 'BOOTS ON!', 'TAKE A HIKE!', 'GREAT OUTDOORS!', 'MILES OF SMILES!', 'TRAIL MIX MASTER!', 'ONE STEP AT A TIME!', 'SCENIC ROUTE!', 'ON THE RIGHT PATH!'],
  airplane: ['CLEARED FOR TAKEOFF!', 'SKY HIGH!', 'FIRST CLASS!', 'SMOOTH LANDING!', 'ABOVE THE CLOUDS!', 'WHEELS UP!', 'FLYING COLOURS!', 'NOW BOARDING: AWESOME!', 'JET SET!', 'UPGRADED!', 'ON TIME ARRIVAL!'],
  diving: ['PERFECT 10!', 'NO SPLASH!', 'TRIPLE TWIST!', 'NAILED THE ENTRY!', 'HIGH DIVE HERO!', 'MAKE A SPLASH!', 'DIVE RIGHT IN!', 'CANNONBALL!', 'DEEP END DONE!', 'POOLSIDE PERFECT!', 'BELLY FLOP FREE!'],
  bed: ['SWEET DREAMS!', 'SLEEP TIGHT!', 'BED MADE!', 'TUCKED IN!', 'DREAM TEAM!', 'PILLOW CHAMPION!', 'BEDTIME BONUS!', 'LIGHTS OUT, LEGEND!', 'ZZZ-TASTIC!', 'COMFY AND COZY!', 'NIGHT NIGHT!'],
  rugby: ['TRY!', 'CONVERTED!', 'OVER THE LINE!', 'RUCK AND ROLL!', 'SCRUM-DIDDLY!', 'GRAND SLAM!', 'PLAYER OF THE MATCH!', 'LINEOUT LEGEND!', 'DROP GOAL!', 'FULL TIME WIN!', 'GAINLINE GLORY!'],
  cricket: ['HOWZAT!', 'SIX!', 'CENTURY!', 'BOWLED OVER!', 'HAT-TRICK!', 'STUMPED!', 'GOOD INNINGS!', 'LOVELY STUFF!', 'BOUNDARY!', 'NOT OUT!', 'CLEAN BOWLED!'],
  baseball: ['HOME RUN!', 'GRAND SLAM!', 'OUT OF THE PARK!', 'STEE-RIKE!', 'SAFE!', 'BATTER UP!', 'HEAVY HITTER!', 'MVP!', 'WALK-OFF WIN!', 'CURVEBALL!', 'DOUBLE PLAY!'],
  candles: ['LIGHT IT UP!', 'GLOWING!', 'WICK-ED GOOD!', 'SHINE BRIGHT!', 'BURNING BRIGHT!', 'MAKE A WISH!', 'ALL AGLOW!', 'LIT!', 'RADIANT!', 'YOU’RE ON FIRE!', 'BRILLIANT!'],
  waterpolo: ['GOAL!', 'SPLASH AND DASH!', 'MAKE WAVES!', 'NET RESULT!', 'POOL SHARK!', 'SKIP SHOT!', 'IN THE NET!', 'WET AND WILD!', 'POOL PARTY!', 'EGGBEATER ELITE!', 'BACK OF THE CAGE!'],
}

export const THEME5_BACKDROP = {
  teatime: 'radial-gradient(circle at 50% 40%, #fff6ee 0%, #f6dcd0 70%, #e9bfae 100%)',
  coffee: 'linear-gradient(180deg, #4a2c1d 0%, #2b170e 100%)',
  eggs: 'radial-gradient(circle at 50% 45%, #fff3c4 0%, #ffd54f 70%, #f9a825 100%)',
  chickens: 'linear-gradient(180deg, #8fd3ff 0%, #c7ecff 55%, #7cc36a 55%, #4f9a3e 100%)',
  bears: 'linear-gradient(180deg, #2f5d3a 0%, #1d3d25 100%)',
  cows: 'linear-gradient(180deg, #9ad7ff 0%, #d4f0ff 45%, #86cf5e 45%, #5aa23a 100%)',
  chefs: 'repeating-linear-gradient(0deg, #f7f7f2 0 118px, #d9d9d0 118px 120px), #f7f7f2',
  mobboss: 'repeating-linear-gradient(90deg, #1b1b22 0 58px, #3a3a46 58px 60px)',
  goats: 'linear-gradient(180deg, #7ec8f0 0%, #cbe9f8 60%, #eef7fb 100%)',
  foxes: 'linear-gradient(180deg, #2a1640 0%, #6b2c3e 45%, #c4572a 100%)',
  hikers: 'linear-gradient(180deg, #ffd8a8 0%, #ffe8c8 40%, #9ccf86 70%, #5e9a4a 100%)',
  airplane: 'linear-gradient(180deg, #3d8fe0 0%, #8cc6f5 60%, #d9eefc 100%)',
  diving: 'linear-gradient(180deg, #bfe8ff 0%, #bfe8ff 46%, #23a6d9 46%, #0b6fa4 100%)',
  bed: 'linear-gradient(180deg, #13183a 0%, #262c63 100%)',
  rugby: 'repeating-linear-gradient(0deg, #2f8a3a 0 150px, #287b33 150px 300px)',
  cricket: 'radial-gradient(ellipse at 50% 60%, #8fd46a 0%, #4f9a3e 70%, #3c7c2e 100%)',
  baseball: 'linear-gradient(180deg, #13306b 0%, #1d4a9a 50%, #3f8a3a 50%, #2f6e2c 100%)',
  candles: 'radial-gradient(ellipse at 50% 45%, #5a2d0c 0%, #2a1406 55%, #0e0702 100%)',
  waterpolo: 'repeating-linear-gradient(90deg, #1aa3d8 0 200px, #1696c9 200px 400px)',
}

export const THEME5_KEYFRAMES = `
@keyframes t5-steam{0%{transform:translateY(0) scaleX(1);opacity:0}25%{opacity:.85}100%{transform:translateY(-240px) scaleX(1.7);opacity:0}}
@keyframes t5-bob{from{transform:translateY(-14px)}to{transform:translateY(14px)}}
@keyframes t5-tilt{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
@keyframes t5-sizzle{0%,100%{transform:scale(1,1)}50%{transform:scale(1.03,.97)}}
@keyframes t5-peck{0%,60%,100%{transform:rotate(0)}75%{transform:rotate(28deg)}}
@keyframes t5-lift{0%,25%{transform:translateY(0) rotate(0);opacity:1}70%{opacity:1}100%{transform:translateY(-520px) rotate(-18deg);opacity:0}}
@keyframes t5-ring{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}
@keyframes t5-fly{0%{transform:translateX(-700px)}100%{transform:translateX(1500px)}}
@keyframes t5-dive{0%{transform:translate(0,0) rotate(0);opacity:1}85%{opacity:1}100%{transform:translate(180px,560px) rotate(200deg);opacity:0}}
@keyframes t5-splash{0%{transform:scale(.2);opacity:0}30%{opacity:1}100%{transform:scale(1.6);opacity:0}}
@keyframes t5-zzz{0%{transform:translate(0,0) scale(.6);opacity:0}20%{opacity:1}100%{transform:translate(140px,-420px) scale(1.5);opacity:0}}
@keyframes t5-swing{0%{transform:rotate(-80deg)}55%{transform:rotate(50deg)}100%{transform:rotate(40deg)}}
@keyframes t5-bail-l{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(-260px,-520px) rotate(-720deg);opacity:0}}
@keyframes t5-bail-r{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(260px,-560px) rotate(720deg);opacity:0}}
@keyframes t5-flame{0%,100%{transform:scaleY(1) skewX(0)}50%{transform:scaleY(1.18) skewX(5deg)}}
@keyframes t5-wag{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
@keyframes t5-spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@keyframes t5-kick{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(0,-520px) rotate(720deg) scale(.5)}}
`

export const FULL = { position: 'absolute', inset: 0, overflow: 'hidden' }
const COLUMN = { position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }
export const abs = (s) => ({ position: 'absolute', ...s })

// The shared layout. `c` = { word, big, line, who } colours/shadows.
export function Stack({ word, big, line, who, font, pad = 150, gap = 20, wordSize = 120, c, wordAnim = 'hp-pop 600ms cubic-bezier(.2,1.3,.4,1) both', children }) {
  return (
    <div style={{ ...COLUMN, gap, paddingTop: pad }}>
      <div style={{ ...font, fontSize: wordSize, lineHeight: 1.05, maxWidth: 1000, color: c.word, ...(c.wordExtra || {}), animation: wordAnim }}>{word}</div>
      {children}
      <div style={{ ...font, fontSize: 180, lineHeight: 1, color: c.big, ...(c.bigExtra || {}) }}>{big}</div>
      <div style={{ ...font, fontSize: 50, lineHeight: 1.15, color: c.line, maxWidth: 960, ...(c.lineExtra || {}) }}>{line}</div>
      <div style={whoStyle(c.who, c.whoShadow ?? 'none')}>{who}</div>
    </div>
  )
}

// ---------- tea time ----------
export function TeaTime({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontWeight: 900 }
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={170} c={{ word: '#8a2b4a', big: '#8a2b4a', line: '#5d3a2e', who: '#5d3a2e', wordExtra: { textShadow: '3px 3px 0 #FFFFFF' } }}>
        <div style={{ position: 'relative', width: 720, height: 600, animation: 'hp-pop 700ms 200ms both' }}>
          {[0, 1, 2].map((i) => <div key={i} style={abs({ left: 250 + i * 90, top: 40, width: 40, height: 140, borderRadius: 30, background: 'rgba(255,255,255,0.9)', filter: 'blur(6px)', animation: `t5-steam 2.4s ${i * 0.7}s ease-out infinite` })} />)}
          <div style={abs({ left: 30, top: 470, width: 660, height: 110, borderRadius: '50%', background: '#FFFFFF', border: '10px solid #e7a6b8', boxSizing: 'border-box' })} />
          <div style={abs({ left: 560, top: 230, width: 150, height: 170, borderRadius: '50%', border: '30px solid #FFFFFF', boxSizing: 'border-box', boxShadow: '0 0 0 6px #e7a6b8' })} />
          <div style={abs({ left: 110, top: 160, width: 500, height: 360, borderRadius: '0 0 250px 250px / 0 0 300px 300px', background: 'linear-gradient(180deg, #FFFFFF 0%, #fdf1f4 100%)', border: '8px solid #e7a6b8', boxSizing: 'border-box', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 30 })}>
            {circleCrest(crest, t, 250, '8px solid #e7a6b8')}
          </div>
          <div style={abs({ left: 110, top: 150, width: 500, height: 40, borderRadius: '50%', background: '#a0522d', border: '8px solid #e7a6b8', boxSizing: 'border-box' })} />
        </div>
      </Stack>
    </div>
  )
}

// ---------- coffee time ----------
export function Coffee({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bungee', 'Anton', sans-serif" }
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={170} wordSize={110} c={{ word: '#ffe0b2', big: '#ffcc80', line: '#ffe0b2', who: '#ffe0b2', wordExtra: { textShadow: '6px 6px 0 #1a0d06' }, bigExtra: { textShadow: '7px 7px 0 #1a0d06' } }}>
        <div style={{ position: 'relative', width: 720, height: 620, animation: 'hp-pop 700ms 200ms both' }}>
          {[0, 1, 2].map((i) => <div key={i} style={abs({ left: 230 + i * 100, top: 0, width: 46, height: 150, borderRadius: 30, background: 'rgba(255,255,255,0.55)', filter: 'blur(8px)', animation: `t5-steam 2.2s ${i * 0.6}s ease-out infinite` })} />)}
          <div style={abs({ left: 545, top: 230, width: 170, height: 200, borderRadius: '50%', border: '36px solid #d84315', boxSizing: 'border-box' })} />
          <div style={abs({ left: 100, top: 130, width: 480, height: 470, borderRadius: '30px 30px 120px 120px', background: 'linear-gradient(90deg, #bf360c 0%, #e64a19 50%, #bf360c 100%)' })} />
          <div style={abs({ left: 100, top: 110, width: 480, height: 120, borderRadius: '50%', background: '#6d4c41', border: '14px solid #ff7043', boxSizing: 'border-box' })} />
          <div style={abs({ left: 210, top: 0, width: 260, height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
            {circleCrest(crest, t, 250, '12px solid #f3e0c7', { background: '#f3e0c7' })}
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- eggs ----------
export function Eggs({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={190} wordSize={96} c={{ word: '#FFFFFF', big: '#FFFFFF', line: '#6d3a00', who: '#6d3a00', wordExtra: outlined('#6d3a00', 10), bigExtra: outlined('#6d3a00', 10) }}>
        <div style={{ position: 'relative', width: 820, height: 640, animation: 'hp-pop 700ms 200ms both' }}>
          <div style={abs({ left: 40, top: 30, width: 740, height: 580, background: '#FFFFFF', borderRadius: '58% 42% 55% 45% / 48% 60% 40% 52%', boxShadow: '0 20px 0 rgba(109,58,0,0.25), inset 0 -20px 40px rgba(255,200,120,0.5)', animation: 't5-sizzle 1.2s ease-in-out infinite' })} />
          <div style={abs({ left: 245, top: 155, width: 330, height: 330, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #ffe082 0%, #ffa000 70%, #e65100 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 0 rgba(0,0,0,0.12)' })}>
            <Crest src={crest} house={t} size={260} />
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- chickens ----------
function Hen() {
  return (
    <svg viewBox="0 0 220 220" width="300" height="300" aria-hidden="true">
      <ellipse cx="110" cy="140" rx="80" ry="64" fill="#FFFFFF" stroke="#5d4037" strokeWidth="6" />
      <path d="M40 120 L10 90 L30 130 Z" fill="#FFFFFF" stroke="#5d4037" strokeWidth="6" />
      <g style={{ transformOrigin: '150px 110px', animation: 't5-peck 1.4s ease-in-out infinite' }}>
        <circle cx="160" cy="80" r="40" fill="#FFFFFF" stroke="#5d4037" strokeWidth="6" />
        <path d="M150 42 q8 -24 18 -2 q10 -20 16 4 z" fill="#e53935" />
        <path d="M196 80 L222 90 L196 98 Z" fill="#ffb300" />
        <path d="M186 100 q6 16 -6 22 q-8 -10 0 -22 z" fill="#e53935" />
        <circle cx="172" cy="74" r="6" fill="#3e2723" />
      </g>
      <path d="M90 200 L84 218 M130 200 L136 218" stroke="#ffb300" strokeWidth="8" />
    </svg>
  )
}
export function Chickens({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  return (
    <div style={FULL}>
      <div style={abs({ left: -40, top: 860, width: 320, height: 300, background: '#c62828', clipPath: 'polygon(0 35%, 50% 0, 100% 35%, 100% 100%, 0 100%)' })} />
      <div style={abs({ left: 70, top: 1010, width: 100, height: 150, background: '#FFFFFF', opacity: 0.85 })} />
      <div style={{ ...abs({ right: 30, top: 900, zIndex: 3 }), animation: 'hp-pop 600ms 400ms both' }}><Hen /></div>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#c62828', big: '#c62828', line: '#1b3d12', who: '#1b3d12', wordExtra: outlined('#FFFFFF', 9), bigExtra: outlined('#FFFFFF', 10) }}>
        <div style={{ width: 470, height: 590, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #fff3e0 55%, #e6c9a8 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 0 rgba(0,0,0,0.15)', animation: 'hp-pop 700ms 200ms both, t5-tilt 1.6s ease-in-out 900ms infinite alternate' }}>
          <Crest src={crest} house={t} size={300} />
        </div>
      </Stack>
    </div>
  )
}

// ---------- bears ----------
export function Bears({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  const pine = (x, y, s, c) => <div key={`${x}-${y}`} style={abs({ left: x, top: y, width: 220 * s, height: 420 * s, background: c, clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' })} />
  return (
    <div style={FULL}>
      {pine(-60, 1250, 1.4, '#14301b')}{pine(820, 1200, 1.5, '#14301b')}{pine(900, 300, 1, '#245133')}{pine(-40, 260, 1.1, '#245133')}
      <Stack word={word} big={big} line={line} who={who} font={font} pad={160} c={{ word: '#ffca28', big: '#ffca28', line: '#fff3e0', who: '#fff3e0', wordExtra: { textShadow: '6px 6px 0 #3e2723' }, bigExtra: { textShadow: '7px 7px 0 #3e2723' } }}>
        {/* a bear peeking over a honey pot, the crest on the pot */}
        <div style={{ position: 'relative', width: 700, height: 640, animation: 'hp-pop 700ms 200ms both' }}>
          <div style={abs({ left: 170, top: 0, width: 360, height: 300, borderRadius: '50%', background: '#8d5524' })} />
          <div style={abs({ left: 150, top: -10, width: 110, height: 110, borderRadius: '50%', background: '#8d5524', boxShadow: 'inset 0 0 0 26px #8d5524, inset 0 0 0 60px #c68642' })} />
          <div style={abs({ left: 440, top: -10, width: 110, height: 110, borderRadius: '50%', background: '#c68642', border: '26px solid #8d5524', boxSizing: 'border-box' })} />
          <div style={abs({ left: 260, top: 90, width: 30, height: 30, borderRadius: '50%', background: '#1a0f08' })} />
          <div style={abs({ left: 410, top: 90, width: 30, height: 30, borderRadius: '50%', background: '#1a0f08' })} />
          <div style={abs({ left: 290, top: 140, width: 120, height: 90, borderRadius: '50%', background: '#c68642' })} />
          <div style={abs({ left: 325, top: 150, width: 50, height: 34, borderRadius: '50%', background: '#1a0f08' })} />
          <div style={abs({ left: 90, top: 230, width: 520, height: 400, borderRadius: '42% 42% 30% 30%', background: 'radial-gradient(circle at 35% 35%, #ffd54f 0%, #f9a825 60%, #c17900 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
            {circleCrest(crest, t, 260, '10px solid #fff3c4')}
          </div>
          <div style={abs({ left: 70, top: 220, width: 560, height: 70, borderRadius: 30, background: '#c17900' })} />
          <div style={abs({ left: 40, top: 250, width: 90, height: 90, borderRadius: '50%', background: '#8d5524' })} />
          <div style={abs({ left: 570, top: 250, width: 90, height: 90, borderRadius: '50%', background: '#8d5524' })} />
        </div>
      </Stack>
    </div>
  )
}

// ---------- cows ----------
export function Cows({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  const spots = [[60, 1250, 220], [800, 1300, 260], [380, 1640, 200], [880, 1720, 160], [-40, 1620, 180]]
  return (
    <div style={FULL}>
      {spots.map(([x, y, s], i) => <div key={i} style={abs({ left: x, top: y, width: s, height: s * 0.7, background: '#1b1b1b', borderRadius: '60% 40% 55% 45% / 50% 60% 40% 50%', opacity: 0.9 })} />)}
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#FFFFFF', big: '#FFFFFF', line: '#FFFFFF', who: '#FFFFFF', whoShadow: '0 2px 0 #1b1b1b', wordExtra: outlined('#1b1b1b', 10), bigExtra: outlined('#1b1b1b', 10), lineExtra: outlined('#1b1b1b', 6) }}>
        {/* a cowbell on a strap, the crest on the bell */}
        <div style={{ position: 'relative', width: 600, height: 640, transformOrigin: '50% 0', animation: 'hp-pop 700ms 200ms both, t5-ring 1.2s ease-in-out 900ms infinite' }}>
          <div style={abs({ left: 0, top: 0, width: 600, height: 70, borderRadius: 30, background: '#795548', border: '8px solid #4e342e', boxSizing: 'border-box' })} />
          <div style={abs({ left: 250, top: 50, width: 100, height: 70, borderRadius: '20px 20px 0 0', background: '#9e9e9e' })} />
          <div style={abs({ left: 80, top: 110, width: 440, height: 500, background: 'linear-gradient(90deg, #8a6d1d 0%, #f2d27a 45%, #b88a24 100%)', clipPath: 'polygon(22% 0, 78% 0, 100% 100%, 0 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
            {circleCrest(crest, t, 250, '10px solid #fff1c2', { marginTop: 60 })}
          </div>
          <div style={abs({ left: 260, top: 570, width: 80, height: 80, borderRadius: '50%', background: '#5d4037' })} />
        </div>
      </Stack>
    </div>
  )
}

// ---------- chefs ----------
export function Chefs({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Pacifico', cursive" }
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={160} wordSize={110} c={{ word: '#c62828', big: '#c62828', line: '#37474f', who: '#37474f', wordExtra: { textShadow: '4px 4px 0 #FFFFFF' }, bigExtra: { fontFamily: "'Bowlby One SC', sans-serif", textShadow: '6px 6px 0 #FFFFFF' }, lineExtra: { fontFamily: "'Outfit', sans-serif", fontWeight: 800 } }}>
        {/* a silver cloche lifts off to reveal the crest on a plate */}
        <div style={{ position: 'relative', width: 760, height: 620 }}>
          <div style={abs({ left: 0, top: 470, width: 760, height: 120, borderRadius: '50%', background: '#FFFFFF', border: '10px solid #b0bec5', boxSizing: 'border-box' })} />
          <div style={abs({ left: 230, top: 230, width: 300, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
            <Crest src={crest} house={t} size={290} />
          </div>
          <div style={abs({ left: 60, top: 150, width: 640, height: 380, animation: 't5-lift 1.6s 600ms cubic-bezier(.5,0,.3,1) both' })}>
            <div style={abs({ left: 0, top: 30, width: 640, height: 350, borderRadius: '320px 320px 0 0', background: 'linear-gradient(110deg, #eceff1 0%, #FFFFFF 30%, #b0bec5 70%, #78909c 100%)' })} />
            <div style={abs({ left: 280, top: 0, width: 80, height: 50, borderRadius: '40px 40px 6px 6px', background: '#90a4ae' })} />
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- mob bosses ----------
export function MobBoss({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Limelight', 'Cinzel', serif" }
  return (
    <div style={FULL}>
      {/* light through venetian blinds */}
      <div style={abs({ inset: 0, background: 'repeating-linear-gradient(170deg, rgba(255,214,140,0.14) 0 70px, transparent 70px 140px)' })} />
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#f3d27a', big: '#f3d27a', line: '#e8e2d0', who: '#e8e2d0', wordExtra: { textShadow: '0 0 30px rgba(243,210,122,0.5), 5px 5px 0 #000' }, bigExtra: { textShadow: '6px 6px 0 #000' } }}>
        <div style={{ position: 'relative', width: 720, height: 700, animation: 'hp-pop 800ms 200ms both' }}>
          {/* the fedora */}
          <div style={abs({ left: 40, top: 150, width: 640, height: 90, borderRadius: '50%', background: '#2b2b33', boxShadow: '0 10px 0 #000' })} />
          <div style={abs({ left: 170, top: 10, width: 380, height: 190, borderRadius: '120px 120px 20px 20px', background: 'linear-gradient(180deg, #3a3a46 0%, #23232b 100%)' })} />
          <div style={abs({ left: 170, top: 140, width: 380, height: 50, background: '#8b1a1a' })} />
          {/* the gold signet ring holding the crest */}
          <div style={abs({ left: 160, top: 270, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #fff1b8 0%, #d4a437 50%, #7a5410 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 50px rgba(243,210,122,0.45)' })}>
            {circleCrest(crest, t, 290, '10px solid #7a5410')}
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- goats ----------
function Goat() {
  return (
    <svg viewBox="0 0 240 220" width="320" height="290" aria-hidden="true">
      <rect x="50" y="90" width="130" height="70" rx="34" fill="#f5f5f5" stroke="#5d4037" strokeWidth="6" />
      <path d="M70 155 L66 210 M100 158 L100 210 M140 158 L140 210 M168 155 L172 210" stroke="#5d4037" strokeWidth="10" strokeLinecap="round" />
      <path d="M52 100 q-30 -10 -30 -30" stroke="#5d4037" strokeWidth="8" fill="none" strokeLinecap="round" />
      <g style={{ transformOrigin: '180px 100px', animation: 't5-wag 1.2s ease-in-out infinite alternate' }}>
        <ellipse cx="200" cy="70" rx="34" ry="28" fill="#f5f5f5" stroke="#5d4037" strokeWidth="6" />
        <path d="M188 46 q-8 -36 -30 -40 M206 44 q4 -36 26 -42" stroke="#8d6e63" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M210 96 q0 26 -12 30 q-6 -16 0 -30 z" fill="#d7ccc8" />
        <circle cx="210" cy="64" r="5" fill="#3e2723" />
      </g>
    </svg>
  )
}
export function Goats({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Anton', sans-serif" }
  return (
    <div style={FULL}>
      <div style={abs({ left: -100, bottom: -40, width: 700, height: 900, background: '#7d6b5d', clipPath: 'polygon(0 100%, 0 30%, 30% 0, 60% 22%, 100% 100%)' })} />
      <div style={abs({ right: -120, bottom: -40, width: 760, height: 700, background: '#6d5c4f', clipPath: 'polygon(0 100%, 35% 10%, 55% 0, 100% 30%, 100% 100%)' })} />
      <div style={{ ...abs({ left: 10, top: 1560, zIndex: 3 }), animation: 'hp-pop 600ms 500ms both' }}><Goat /></div>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} wordSize={140} c={{ word: '#FFFFFF', big: '#FFFFFF', line: '#2b2018', who: '#2b2018', wordExtra: outlined('#3e2723', 10), bigExtra: outlined('#3e2723', 10) }}>
        <div style={{ animation: 'hp-pop 700ms 200ms both, t5-bob 1.8s ease-in-out 900ms infinite alternate' }}>
          {circleCrest(crest, t, 520, '22px solid #f5f5f5', { boxShadow: '0 0 0 10px #5d4037, 0 20px 40px rgba(0,0,0,0.3)' })}
        </div>
      </Stack>
    </div>
  )
}

// ---------- foxes ----------
export function Foxes({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  return (
    <div style={FULL}>
      {[[-80, 1150], [860, 1100], [120, 1350], [700, 1380]].map(([x, y], i) => <div key={i} style={abs({ left: x, top: y, width: 300, height: 700, background: '#1e0f22', clipPath: 'polygon(42% 0, 58% 0, 64% 100%, 36% 100%)' })} />)}
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#ff9f43', big: '#ff9f43', line: '#fff0e0', who: '#fff0e0', wordExtra: { textShadow: '6px 6px 0 #2a1640' }, bigExtra: { textShadow: '7px 7px 0 #2a1640' } }}>
        {/* the crest in the moon with a fox face below it */}
        <div style={{ position: 'relative', width: 700, height: 660, animation: 'hp-pop 700ms 200ms both' }}>
          <div style={abs({ left: 140, top: 0, width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle at 40% 35%, #fffbe6 0%, #ffe9a8 70%, #f5c46b 100%)', boxShadow: '0 0 80px rgba(255,233,168,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
            <Crest src={crest} house={t} size={300} />
          </div>
          <div style={abs({ left: 200, top: 380, width: 300, height: 260, background: '#e8692a', clipPath: 'polygon(0 0, 22% 30%, 78% 30%, 100% 0, 92% 55%, 50% 100%, 8% 55%)' })} />
          <div style={abs({ left: 200, top: 380, width: 300, height: 260, background: '#FFFFFF', clipPath: 'polygon(14% 52%, 50% 62%, 86% 52%, 50% 100%)' })} />
          <div style={abs({ left: 285, top: 480, width: 24, height: 24, borderRadius: '50%', background: '#1a0f08' })} />
          <div style={abs({ left: 391, top: 480, width: 24, height: 24, borderRadius: '50%', background: '#1a0f08' })} />
          <div style={abs({ left: 335, top: 610, width: 30, height: 22, borderRadius: '50%', background: '#1a0f08' })} />
        </div>
      </Stack>
    </div>
  )
}

// ---------- hikers ----------
export function Hikers({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Graduate', 'Anton', serif" }
  return (
    <div style={FULL}>
      <div style={abs({ left: -100, top: 900, width: 1300, height: 600, background: '#6c8fa8', clipPath: 'polygon(0 100%, 18% 30%, 30% 55%, 48% 5%, 66% 50%, 80% 25%, 100% 100%)', opacity: 0.6 })} />
      <div style={abs({ left: 380, top: 1300, width: 320, height: 700, background: '#c9a46b', clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)' })} />
      <div style={abs({ left: 80, top: 1540, width: 22, height: 300, background: '#6d4c41' })} />
      <div style={abs({ left: 40, top: 1550, width: 260, height: 70, background: '#8d6e63', border: '6px solid #4e342e', boxSizing: 'border-box', clipPath: 'polygon(0 0, 85% 0, 100% 50%, 85% 100%, 0 100%)' })} />
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#2e5d2a', big: '#2e5d2a', line: '#3e2723', who: '#3e2723', wordExtra: { textShadow: '4px 4px 0 #FFFFFF' }, bigExtra: { textShadow: '5px 5px 0 #FFFFFF' } }}>
        {/* a compass with the crest as its face and a swinging needle */}
        <div style={{ position: 'relative', width: 560, height: 600, animation: 'hp-pop 700ms 200ms both' }}>
          <div style={abs({ left: 230, top: 0, width: 100, height: 70, borderRadius: '50px 50px 10px 10px', border: '18px solid #b8860b', boxSizing: 'border-box' })} />
          <div style={abs({ left: 0, top: 40, width: 560, height: 560, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #ffe9a8 0%, #d4a437 55%, #7a5410 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
            <div style={{ position: 'relative', width: 440, height: 440, borderRadius: '50%', background: '#fffaf0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Crest src={crest} house={t} size={300} />
              {['N', 'E', 'S', 'W'].map((d, i) => <div key={d} style={abs({ left: 220 + Math.sin((i * Math.PI) / 2) * 190 - 20, top: 220 - Math.cos((i * Math.PI) / 2) * 190 - 26, width: 40, fontSize: 40, fontWeight: 900, color: d === 'N' ? '#c62828' : '#3e2723' })}>{d}</div>)}
              <div style={abs({ left: 212, top: 40, width: 16, height: 360, background: 'linear-gradient(180deg, #c62828 50%, #455a64 50%)', clipPath: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)', opacity: 0.85, animation: 't5-wag 1.4s ease-in-out infinite alternate' })} />
            </div>
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- airplane ----------
function Plane({ w = 360 }) {
  return (
    <svg viewBox="0 0 240 90" width={w} height={w * 0.375} aria-hidden="true">
      <path d="M10 45 Q20 30 60 30 L200 30 Q236 34 236 45 Q236 56 200 60 L60 60 Q20 60 10 45 Z" fill="#FFFFFF" stroke="#455a64" strokeWidth="4" />
      <path d="M40 30 L20 0 L50 0 L80 30 Z" fill="#e53935" />
      <path d="M110 58 L80 90 L120 90 L150 58 Z M110 32 L90 6 L120 6 L140 32 Z" fill="#cfd8dc" stroke="#455a64" strokeWidth="3" />
      {[100, 125, 150, 175].map((x) => <circle key={x} cx={x} cy="42" r="5" fill="#4fc3f7" />)}
      <path d="M210 36 Q228 40 230 45 L212 45 Z" fill="#4fc3f7" />
    </svg>
  )
}
export function Airplane({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Russo One', sans-serif" }
  return (
    <div style={FULL}>
      <div style={{ ...abs({ left: 0, top: 260, zIndex: 3 }), animation: 't5-fly 4.5s linear 300ms both' }}><Plane /></div>
      <div style={{ ...abs({ left: 0, top: 1560, zIndex: 1 }), animation: 't5-fly 6s linear 1.5s both' }}><Plane w={220} /></div>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#FFFFFF', big: '#FFFFFF', line: '#0d3b66', who: '#0d3b66', wordExtra: { textShadow: '5px 5px 0 #0d3b66' }, bigExtra: { textShadow: '6px 6px 0 #0d3b66' } }}>
        {/* a plane window looking out at the crest */}
        <div style={{ width: 500, height: 640, borderRadius: 220, background: '#eceff1', border: '16px solid #b0bec5', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 0 0 26px #FFFFFF, 0 20px 40px rgba(13,59,102,0.3)', animation: 'hp-pop 700ms 200ms both' }}>
          <div style={{ width: 380, height: 520, borderRadius: 170, background: 'linear-gradient(180deg, #5aa9ec 0%, #d9eefc 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
            <div style={{ animation: 't5-bob 2s ease-in-out infinite alternate' }}><Crest src={crest} house={t} size={300} /></div>
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- diving ----------
export function Diving({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Russo One', sans-serif" }
  return (
    <div style={FULL}>
      {/* the high board and a diver dropping into the pool */}
      <div style={abs({ left: 0, top: 420, width: 380, height: 26, background: '#eceff1', borderRadius: 10, boxShadow: '0 6px 0 #90a4ae' })} />
      <div style={abs({ left: 40, top: 446, width: 40, height: 440, background: '#90a4ae' })} />
      <div style={{ ...abs({ left: 300, top: 300, zIndex: 3 }), animation: 't5-dive 1.3s 400ms cubic-bezier(.5,0,.9,.6) both' }}>
        <svg viewBox="0 0 60 120" width="70" height="140" aria-hidden="true"><circle cx="30" cy="16" r="14" fill="#ffcc80" /><rect x="18" y="32" width="24" height="50" rx="10" fill="#e53935" /><path d="M22 80 L18 118 M38 80 L42 118 M20 40 L4 6 M40 40 L56 6" stroke="#ffcc80" strokeWidth="9" strokeLinecap="round" /></svg>
      </div>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#0b6fa4', big: '#FFFFFF', line: '#FFFFFF', who: '#e1f5fe', whoShadow: '0 2px 0 #053a57', wordExtra: { textShadow: '4px 4px 0 #FFFFFF' }, bigExtra: { textShadow: '6px 6px 0 #053a57' }, lineExtra: { textShadow: '3px 3px 0 #053a57' } }}>
        <div style={{ position: 'relative', width: 640, height: 640, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 120 }}>
          {[0, 1, 2].map((i) => <div key={i} style={abs({ inset: 60, borderRadius: '50%', border: '14px solid rgba(255,255,255,0.8)', animation: `t5-splash 1.6s ${1.6 + i * 0.4}s ease-out infinite` })} />)}
          <div style={{ animation: 'hp-pop 700ms 1.5s both' }}>{circleCrest(crest, t, 400, '16px solid #FFFFFF')}</div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- bed ----------
export function Bed({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Pacifico', cursive" }
  return (
    <div style={FULL}>
      <div style={abs({ right: 40, top: 20, width: 130, height: 130, borderRadius: '50%', boxShadow: '-30px 14px 0 0 #fff3b0' })} />
      {[0, 1, 2, 3].map((i) => <div key={i} style={abs({ left: 700 + i * 30, top: 900, fontFamily: "'Bowlby One SC', sans-serif", fontSize: 70 + i * 20, color: '#cfd8ff', zIndex: 3, animation: `t5-zzz 3s ${i * 0.75}s ease-out infinite` })}>Z</div>)}
      <Stack word={word} big={big} line={line} who={who} font={font} pad={170} wordSize={110} c={{ word: '#fff3b0', big: '#fff3b0', line: '#dfe4ff', who: '#dfe4ff', wordExtra: { textShadow: '0 0 30px rgba(255,243,176,0.5)' }, bigExtra: { fontFamily: "'Bowlby One SC', sans-serif", textShadow: '6px 6px 0 #0a0d24' }, lineExtra: { fontFamily: "'Outfit', sans-serif", fontWeight: 800 } }}>
        {/* the crest tucked in on a pillow, under a quilt */}
        <div style={{ position: 'relative', width: 820, height: 600, animation: 'hp-pop 700ms 200ms both' }}>
          <div style={abs({ left: 0, top: 120, width: 60, height: 460, background: '#6d4c41', borderRadius: 20 })} />
          <div style={abs({ left: 760, top: 260, width: 60, height: 320, background: '#6d4c41', borderRadius: 20 })} />
          <div style={abs({ left: 70, top: 120, width: 520, height: 300, borderRadius: 120, background: '#FFFFFF', boxShadow: 'inset 0 -20px 30px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
            <div style={{ animation: 't5-bob 2.6s ease-in-out infinite alternate' }}><Crest src={crest} house={t} size={250} /></div>
          </div>
          <div style={abs({ left: 40, top: 360, width: 750, height: 220, borderRadius: '30px 30px 20px 20px', background: 'repeating-linear-gradient(45deg, #7e57c2 0 60px, #9575cd 60px 120px)', border: '10px solid #5e35b1', boxSizing: 'border-box' })} />
        </div>
      </Stack>
    </div>
  )
}

// ---------- rugby ----------
export function Rugby({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Anton', sans-serif" }
  return (
    <div style={FULL}>
      {/* H-shaped posts */}
      <div style={abs({ left: 250, top: 430, width: 26, height: 700, background: '#FFFFFF' })} />
      <div style={abs({ left: 804, top: 430, width: 26, height: 700, background: '#FFFFFF' })} />
      <div style={abs({ left: 250, top: 600, width: 580, height: 26, background: '#FFFFFF' })} />
      <div style={abs({ left: 0, right: 0, top: 1500, height: 14, background: 'rgba(255,255,255,0.8)' })} />
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} wordSize={150} c={{ word: '#FFFFFF', big: '#FFFFFF', line: '#FFFFFF', who: '#FFFFFF', whoShadow: '0 2px 0 #123d16', wordExtra: { textShadow: '7px 7px 0 #123d16' }, bigExtra: { textShadow: '7px 7px 0 #123d16' }, lineExtra: { textShadow: '3px 3px 0 #123d16' } }}>
        {/* an oval ball with the crest on it */}
        <div style={{ width: 720, height: 470, borderRadius: '50%', background: 'radial-gradient(ellipse at 40% 35%, #fffef5 0%, #f1e9d2 60%, #c9bb93 100%)', border: '10px solid #8d7b52', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-14deg)', animation: 'hp-pop 700ms 200ms both' }}>
          <Crest src={crest} house={t} size={300} />
        </div>
      </Stack>
    </div>
  )
}

// ---------- cricket ----------
export function Cricket({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Cinzel', serif", fontWeight: 900 }
  return (
    <div style={FULL}>
      <div style={abs({ left: 340, top: 1380, width: 400, height: 900, background: '#d9c48c', opacity: 0.8 })} />
      {/* stumps with the bails flying off */}
      {[440, 525, 610].map((x) => <div key={x} style={abs({ left: x, top: 1480, width: 30, height: 380, background: '#f5e6c8', border: '4px solid #8d6e63', boxSizing: 'border-box', borderRadius: 6 })} />)}
      <div style={abs({ left: 450, top: 1462, width: 90, height: 22, borderRadius: 10, background: '#f5e6c8', border: '4px solid #8d6e63', boxSizing: 'border-box', animation: 't5-bail-l 1.2s 500ms ease-out both' })} />
      <div style={abs({ left: 545, top: 1462, width: 90, height: 22, borderRadius: 10, background: '#f5e6c8', border: '4px solid #8d6e63', boxSizing: 'border-box', animation: 't5-bail-r 1.2s 500ms ease-out both' })} />
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#FFFFFF', big: '#FFFFFF', line: '#FFFFFF', who: '#FFFFFF', whoShadow: '0 2px 0 #1b3d12', wordExtra: { textShadow: '6px 6px 0 #1b3d12' }, bigExtra: { textShadow: '6px 6px 0 #1b3d12' }, lineExtra: { textShadow: '3px 3px 0 #1b3d12' } }}>
        {/* a red ball with its seam, the crest on it */}
        <div style={{ animation: 'hp-pop 700ms 200ms both' }}>
          <div style={{ width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #ff8a80 0%, #c62828 55%, #6d0f0f 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <div style={abs({ left: 245, top: 0, width: 30, height: 520, background: 'repeating-linear-gradient(0deg, #fff3e0 0 10px, transparent 10px 22px)', opacity: 0.8 })} />
            {circleCrest(crest, t, 300, '10px solid #fff3e0', { position: 'relative' })}
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- baseball ----------
export function Baseball({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Graduate', serif" }
  return (
    <div style={FULL}>
      {/* stadium lights */}
      {[120, 960].map((x) => <div key={x} style={abs({ left: x - 70, top: 120, width: 140, height: 90, borderRadius: 12, background: '#fffde7', boxShadow: '0 0 80px 30px rgba(255,253,231,0.5)' })} />)}
      <div style={abs({ left: 340, top: 1350, width: 400, height: 400, background: '#c9905a', transform: 'rotate(45deg)', opacity: 0.85 })} />
      {/* a bat swinging */}
      <div style={{ ...abs({ left: 830, top: 1050, width: 50, height: 520, zIndex: 3, transformOrigin: '50% 95%' }), animation: 't5-swing 900ms 300ms cubic-bezier(.5,0,.3,1.4) both' }}>
        <div style={{ width: 50, height: 520, borderRadius: '25px 25px 8px 8px', background: 'linear-gradient(90deg, #8d5524 0%, #d9a066 50%, #8d5524 100%)', clipPath: 'polygon(0 0, 100% 0, 70% 100%, 30% 100%)' }} />
      </div>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#FFFFFF', big: '#FFFFFF', line: '#FFFFFF', who: '#FFFFFF', whoShadow: '0 2px 0 #0a1a3d', wordExtra: { textShadow: '6px 6px 0 #c62828' }, bigExtra: { textShadow: '6px 6px 0 #c62828' }, lineExtra: { textShadow: '3px 3px 0 #0a1a3d' } }}>
        <div style={{ position: 'relative', width: 540, height: 540, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #f5f5f0 60%, #d6d3c4 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', animation: 'hp-pop 700ms 200ms both' }}>
          <div style={abs({ left: -330, top: 0, width: 540, height: 540, borderRadius: '50%', border: '10px dashed #d32f2f', boxSizing: 'border-box' })} />
          <div style={abs({ left: 330, top: 0, width: 540, height: 540, borderRadius: '50%', border: '10px dashed #d32f2f', boxSizing: 'border-box' })} />
          <Crest src={crest} house={t} size={300} />
        </div>
      </Stack>
    </div>
  )
}

// ---------- candles ----------
function Candle({ x, y, h, d }) {
  return (
    <div style={abs({ left: x, top: y, width: 70, height: h + 80, zIndex: 1 })}>
      <div style={abs({ left: 18, top: 0, width: 34, height: 70, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: 'radial-gradient(circle at 50% 70%, #FFFFFF 0%, #ffe082 35%, #ff9800 75%, rgba(255,87,34,0) 100%)', boxShadow: '0 0 60px 20px rgba(255,170,60,0.35)', transformOrigin: '50% 100%', animation: `t5-flame ${0.5 + d}s ease-in-out infinite` })} />
      <div style={abs({ left: 0, top: 76, width: 70, height: h, borderRadius: '10px 10px 6px 6px', background: 'linear-gradient(90deg, #e8d8b8 0%, #fff8e6 50%, #d9c49a 100%)' })} />
    </div>
  )
}
export function Candles({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Cinzel', serif", fontWeight: 900 }
  const row = [[40, 1300, 420, 0.1], [150, 1420, 300, 0.25], [860, 1330, 400, 0.15], [970, 1450, 280, 0.3], [260, 1520, 220, 0.2], [760, 1500, 240, 0.05]]
  return (
    <div style={FULL}>
      {row.map(([x, y, h, d], i) => <Candle key={i} x={x} y={y} h={h} d={d} />)}
      <Stack word={word} big={big} line={line} who={who} font={font} pad={160} c={{ word: '#ffe082', big: '#ffe082', line: '#fff3e0', who: '#fff3e0', wordExtra: { textShadow: '0 0 40px rgba(255,170,60,0.7)' }, bigExtra: { textShadow: '0 0 40px rgba(255,170,60,0.7)' } }}>
        <div style={{ animation: 'hp-pop 800ms 200ms both' }}>
          <div style={{ width: 560, height: 560, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,214,120,0.55) 0%, rgba(255,150,40,0.15) 60%, transparent 72%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ filter: 'drop-shadow(0 0 30px rgba(255,200,100,0.8))' }}><Crest src={crest} house={t} size={340} /></div>
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- water polo ----------
export function WaterPolo({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  return (
    <div style={FULL}>
      {/* lane ropes and a goal cage */}
      {[90, 1760].map((y) => <div key={y} style={abs({ left: 0, right: 0, top: y, height: 18, background: 'repeating-linear-gradient(90deg, #FFFFFF 0 40px, #e53935 40px 80px)', opacity: 0.85 })} />)}
      <div style={abs({ left: 290, top: 1380, width: 500, height: 280, border: '14px solid #FFFFFF', borderBottom: 'none', boxSizing: 'border-box', background: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.35) 0 4px, transparent 4px 40px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.35) 0 4px, transparent 4px 40px)' })} />
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#ffeb3b', big: '#ffeb3b', line: '#FFFFFF', who: '#FFFFFF', whoShadow: '0 2px 0 #053a57', wordExtra: { textShadow: '6px 6px 0 #053a57' }, bigExtra: { textShadow: '7px 7px 0 #053a57' }, lineExtra: { textShadow: '3px 3px 0 #053a57' } }}>
        {/* the yellow ball, its grooves and the crest */}
        <div style={{ position: 'relative', width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #fff59d 0%, #fdd835 55%, #f9a825 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: '0 0 0 14px rgba(255,255,255,0.35)', animation: 'hp-pop 700ms 200ms both, t5-bob 1.4s ease-in-out 900ms infinite alternate' }}>
          <div style={abs({ left: -120, top: 0, width: 520, height: 520, borderRadius: '50%', border: '12px solid #1565c0', boxSizing: 'border-box' })} />
          <div style={abs({ left: 120, top: 0, width: 520, height: 520, borderRadius: '50%', border: '12px solid #1565c0', boxSizing: 'border-box' })} />
          <Crest src={crest} house={t} size={300} />
        </div>
      </Stack>
    </div>
  )
}

export const THEME5_VIEWS = { teatime: TeaTime, coffee: Coffee, eggs: Eggs, chickens: Chickens, bears: Bears, cows: Cows, chefs: Chefs, mobboss: MobBoss, goats: Goats, foxes: Foxes, hikers: Hikers, airplane: Airplane, diving: Diving, bed: Bed, rugby: Rugby, cricket: Cricket, baseball: Baseball, candles: Candles, waterpolo: WaterPolo }

// ---------- effect setups ----------
export const THEME5_FX = {
  teatime({ rain }) {
    rain(70, 'flower', ['#f48fb1', '#f8bbd0', '#ce93d8', '#FFFFFF'], { vy: 1.2, vyr: 1.6, r: 12, rr: 10, sw: 1.4, spread: 1.5, spin: 0.04 })
    rain(30, 'heart', ['#e57399'], { vy: 1.5, vyr: 1.5, r: 8, rr: 8, sw: 1, spread: 1.4, delay: 200 })
  },
  coffee({ rain, rise }) {
    rain(90, 'c', ['#3e2723', '#5d4037', '#6d4c41'], { vy: 2, vyr: 3, r: 10, rr: 6, sw: 0.8, spread: 1.5, spin: 0.1 })
    rise(30, 'heart', ['#f3e0c7', '#ffcc80'], { vy: 1.4, vyr: 1.6, r: 10, rr: 10, sw: 1, delay: 200 })
  },
  eggs({ rain }) {
    rain(100, 'c', ['#FFFFFF', '#ffe082', '#ffa000'], { vy: 2, vyr: 3, r: 8, rr: 8, sw: 1, spread: 1.5 })
    rain(30, 'star5', ['#FFFFFF', '#fff3b0'], { vy: 1.5, vyr: 2, r: 10, rr: 8, sw: 0.8, spread: 1.4, spin: 0.08, delay: 200 })
  },
  chickens({ rain }) {
    rain(80, 'leaf', ['#FFFFFF', '#fff3e0', '#ffe0b2'], { vy: 1, vyr: 1.4, r: 14, rr: 8, sw: 1.8, spread: 1.6, spin: 0.06 })
    rain(30, 'star5', ['#ffd23f'], { vy: 1.5, vyr: 2, r: 10, rr: 8, sw: 0.8, spread: 1.4, spin: 0.08, delay: 200 })
  },
  bears({ rain }) {
    rain(50, 'paw', ['#8d5524', '#c68642'], { vy: 1.6, vyr: 2, r: 16, rr: 10, sw: 1, spread: 1.5, spin: 0.04 })
    rain(50, 'leaf', ['#2e7d32', '#f9a825', '#ef6c00'], { vy: 1.5, vyr: 2, r: 14, rr: 8, sw: 1.6, spread: 1.5, spin: 0.08, delay: 150 })
  },
  cows({ rain }) {
    rain(70, 'flower', ['#FFFFFF', '#fff59d', '#f8bbd0'], { vy: 1.2, vyr: 1.6, r: 12, rr: 8, sw: 1.4, spread: 1.5, spin: 0.04 })
    rain(40, 'c', ['#1b1b1b', '#FFFFFF'], { vy: 2, vyr: 3, r: 10, rr: 8, sw: 1, spread: 1.4, delay: 200 })
  },
  chefs({ rain }) {
    rain(60, 'star5', ['#ffd23f', '#FFFFFF', '#ffb300'], { vy: 1.5, vyr: 2, r: 10, rr: 10, sw: 0.8, spread: 1.5, spin: 0.08, delay: 700 })
    rain(50, 'c', ['#e53935', '#43a047', '#fdd835'], { vy: 2, vyr: 3, r: 7, rr: 6, sw: 1, spread: 1.4, delay: 700 })
  },
  mobboss({ rain }) {
    rain(90, 'coin', ['#FFD23F'], { vy: 2.5, vyr: 3, r: 14, rr: 8, sw: 0.6, spread: 1.6, spin: 0.15 })
    rain(30, 'star5', ['#f3d27a'], { vy: 1.5, vyr: 2, r: 8, rr: 8, sw: 0.8, spread: 1.4, spin: 0.08, delay: 200 })
  },
  goats({ rain, w, h, parts, R }) {
    for (let i = 0; i < 60; i++) parts.push({ kind: 'c', x: R(0, w * 0.5), y: h * 0.62, vx: R(-3, 6), vy: R(-10, -2), r: R(5, 10), c: ['#8d7b6a', '#a89584', '#6d5c4f'][i % 3], rot: R(0, 6), g: 0.4, life: 200, delay: 40 + Math.floor(R(0, 60)) })
    rain(50, 'star5', ['#ffd23f', '#FFFFFF'], { vy: 1.5, vyr: 2, r: 10, rr: 10, sw: 0.8, spread: 1.4, spin: 0.08, delay: 150 })
  },
  foxes({ rain }) {
    rain(110, 'leaf', ['#e8692a', '#c62828', '#f9a825', '#8d4a1c'], { vy: 1.4, vyr: 2, r: 14, rr: 10, sw: 1.8, spread: 1.6, spin: 0.08 })
  },
  hikers({ rain }) {
    rain(70, 'leaf', ['#2e7d32', '#66bb6a', '#a5d6a7'], { vy: 1.4, vyr: 2, r: 14, rr: 8, sw: 1.6, spread: 1.5, spin: 0.08 })
    rain(30, 'star5', ['#ffd23f'], { vy: 1.5, vyr: 2, r: 10, rr: 8, sw: 0.8, spread: 1.4, spin: 0.08, delay: 200 })
  },
  airplane({ w, h, parts, R, rain }) {
    for (let i = 0; i < 18; i++) parts.push({ kind: 'puff', x: R(0, w), y: R(0, h), vx: R(-1.6, -0.6), vy: 0, r: R(60, 120), c: '#FFFFFF', life: 400, max: 800, delay: Math.floor(R(0, 120)) })
    rain(40, 'c', ['#e53935', '#FFFFFF', '#1565c0'], { vy: 2, vyr: 3, r: 8, rr: 8, sw: 1, spread: 1.4, delay: 150 })
  },
  diving({ w, h, parts, R, rise }) {
    for (let i = 0; i < 120; i++) parts.push({ kind: 'c', x: w * 0.5 + R(-80, 80), y: h * 0.47, vx: R(-9, 9), vy: R(-22, -6), r: R(5, 11), c: ['#FFFFFF', '#b3e5fc', '#e1f5fe'][i % 3], rot: R(0, 6), g: 0.5, life: 200, delay: 92 })
    rise(60, 'bubble', ['#FFFFFF', '#b3e5fc'], { vy: 1.5, vyr: 2.5, r: 6, rr: 14, sw: 1.2, delay: 140 })
  },
  bed({ w, h, parts, R }) {
    for (let i = 0; i < 120; i++) parts.push({ kind: 'star', x: R(0, w), y: R(0, h * 0.5), r: R(0.8, 3), ph: R(0, 6), c: '#FFFFFF', life: 9999 })
    for (let i = 0; i < 30; i++) parts.push({ kind: 'star5', x: R(0, w), y: -R(20, h), vx: R(-0.5, 0.5), vy: R(1, 2), r: R(8, 14), c: ['#fff3b0', '#cfd8ff'][i % 2], rot: R(0, 6), spin: 0.03, sw: 0.6, ph: R(0, 6), g: 0, life: 700, delay: Math.floor(R(0, 200)) })
  },
  rugby({ rain }) {
    rain(30, 'football', ['#f1e9d2'], { vy: 2, vyr: 2, r: 22, rr: 10, sw: 0.6, spread: 1.6, spin: 0.08 })
    rain(80, 'c', ['#FFFFFF', '#ffd23f', '#c62828'], { vy: 2, vyr: 3, r: 7, rr: 6, sw: 1, spread: 1.4, delay: 150 })
  },
  cricket({ rain }) {
    rain(70, 'c', ['#FFFFFF', '#f5e6c8', '#c62828'], { vy: 2, vyr: 3, r: 8, rr: 6, sw: 1, spread: 1.5 })
    rain(30, 'star5', ['#ffd23f'], { vy: 1.5, vyr: 2, r: 10, rr: 8, sw: 0.8, spread: 1.4, spin: 0.08, delay: 200 })
  },
  baseball({ rain, w, h, parts, R }) {
    for (let i = 0; i < 30; i++) parts.push({ kind: 'flash', x: R(0, w), y: R(h * 0.3, h * 0.5), r: R(14, 28), c: '#FFFFFF', life: 16, max: 16, delay: Math.floor(R(0, 360)) })
    rain(90, 'c', ['#FFFFFF', '#c62828', '#1565c0'], { vy: 2, vyr: 3, r: 7, rr: 6, sw: 1, spread: 1.5, delay: 80 })
  },
  candles({ rise }) {
    rise(70, 'spark', ['#ffe082', '#ffb74d', '#FFFFFF'], { vy: 1, vyr: 1.6, r: 2, rr: 3, sw: 1.2 })
    rise(30, 'star5', ['#ffe082', '#fff3e0'], { vy: 0.8, vyr: 1.2, r: 6, rr: 6, sw: 0.8, delay: 200 })
  },
  waterpolo({ rise, rain }) {
    rise(80, 'bubble', ['#FFFFFF', '#b3e5fc'], { vy: 1.5, vyr: 2.5, r: 6, rr: 16, sw: 1.2 })
    rain(60, 'c', ['#ffeb3b', '#FFFFFF', '#1565c0'], { vy: 2, vyr: 3, r: 7, rr: 6, sw: 1, spread: 1.4, delay: 150 })
  },
}
