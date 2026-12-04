import { Crest } from './CelebrationThemes.jsx'
import { circleCrest, outlined } from './CelebrationThemes3.jsx'
import { Stack, FULL, abs } from './CelebrationThemes5.jsx'

// Twelve more looks for the points celebration (see Celebration.jsx), built on
// the shared Stack layout from CelebrationThemes5.jsx. Animations may also use
// the t5-* keyframes (bob, tilt, spin, wag), which are always loaded.
//   volleyball - a beach net and a spiked ball;  pimple   - a bump swells and POPS
//   santa      - Santa's coat, the crest as his belt buckle
//   santabeach - Santa off duty: a striped pool ring, his hat and sunglasses
//   bush       - a round shrub with the crest peeking out
//   frisbee    - a spinning disc over the park;  pirates  - a treasure chest
//   french     - Paris pink, a beret, baguettes; carcrash - a cartoon car bonks into hay bales
//   bobsled    - an icy track and a sled zooming down
//   jamaicabob - the same in green, gold and black under a tropical sun
//   sideeye    - big cartoon eyes giving the side-eye
//   rollercoaster - a cart riding the hills; cassette - a mixtape with spinning reels
//   videostore - Blockbuster Video: a rental tape and its case; slushie - a Slurpee cup
//   love       - a beating heart and hearts everywhere

export const THEME6_STYLES = ['volleyball', 'pimple', 'santa', 'santabeach', 'bush', 'frisbee', 'pirates', 'french', 'carcrash', 'bobsled', 'jamaicabob', 'sideeye', 'rollercoaster', 'cassette', 'videostore', 'slushie', 'love']

export const THEME6_WORDS = {
  volleyball: ['SPIKE!', 'ACE!', 'KILL SHOT!', 'BUMP, SET, SPIKE!', 'BLOCK PARTY!', 'DIG IT!', 'SIDE OUT!', 'NET GAIN!', 'SET FOR SUCCESS!', 'MATCH POINT!', 'SERVED!'],
  pimple: ['POP!', 'ZIT HAPPENS!', 'POPPED IT!', 'CLEAR VICTORY!', 'SPOT ON!', 'SQUEEZE THE DAY!', 'POP GOES THE PIMPLE!', 'BLEMISH BUSTER!', 'NO MORE SPOTS!', 'SO SATISFYING!', 'CLEAN SWEEP!'],
  santa: ['HO HO HO!', 'NICE LIST!', 'SLEIGH ALL DAY!', 'MERRY AND BRIGHT!', 'ELF APPROVED!', 'SANTA’S FAVOURITE!', 'COOKIES EARNED!', 'NORTH POLE PROUD!', 'YULE ROCK!', 'BEST GIFT EVER!', 'JOLLY GOOD!'],
  santabeach: ['HO HO HOLIDAY!', 'SANDY CLAUS!', 'OFF THE CLOCK!', 'SLEIGH-CATION!', 'SUN, SAND, SANTA!', 'ALOHA, ELVES!', 'BEACH MODE!', 'SUNBLOCK ON!', 'REINDEER DAY OFF!', 'WISH YOU WERE HERE!', 'SNOW? NO!'],
  bush: ['BUSH-WHACKED IT!', 'HEDGE HERO!', 'TOPIARY TOP!', 'BLOOMING GREAT!', 'SHRUB-TASTIC!', 'LEAF IT TO YOU!', 'BERRY GOOD!', 'GREEN MACHINE!', 'ROOTED IN GREATNESS!', 'GROWING STRONG!', 'NO BEATING AROUND!'],
  frisbee: ['NICE CATCH!', 'DISC-TASTIC!', 'SKY HIGH!', 'FLICK IT!', 'HUCK IT!', 'LAYOUT GRAB!', 'ULTIMATE!', 'SPIN TO WIN!', 'FLYING SAUCER!', 'CATCH OF THE DAY!', 'ZOOM!'],
  pirates: ['ARRR!', 'YO HO HO!', 'SHIVER ME TIMBERS!', 'TREASURE FOUND!', 'X MARKS THE SPOT!', 'AHOY, MATEY!', 'PIECES OF EIGHT!', 'ALL HANDS ON DECK!', 'CAPTAIN’S ORDERS!', 'SEA LEGEND!', 'PLUNDERFUL!'],
  french: ['OOH LA LA!', 'MAGNIFIQUE!', 'TRÈS BIEN!', 'C’EST SUPER!', 'BRAVO!', 'FORMIDABLE!', 'BON TRAVAIL!', 'VOILÀ!', 'MERVEILLEUX!', 'C’EST LA VIE!', 'CHAMPION!'],
  carcrash: ['SMASHING SUCCESS!', 'WRECKED IT!', 'CRASH COURSE PASSED!', 'TOTALLY SMASHED IT!', 'KA-BLAM!', 'FENDER BENDER!', 'NO BRAKES!', 'CRUNCH TIME!', 'BUMPER TO BUMPER!', 'DENTED BUT DONE!', 'HIT IT HARD!'],
  bobsled: ['SLIDE TO GLORY!', 'ICE COLD!', 'FULL SPEED!', 'PUSH START!', 'DOWNHILL WIN!', 'GOLD RUN!', 'ZOOM ZOOM!', 'TRACK RECORD!', 'SLED-TASTIC!', 'BRAKE LATER!', 'FASTEST TIME!'],
  jamaicabob: ['ISLAND SPEED!', 'GOLD RUN!', 'SUNSHINE ON ICE!', 'BEACH TO THE ICE!', 'BOBSLED BRILLIANCE!', 'TROPICAL TURBO!', 'GREEN, GOLD AND GO!', 'ICE ISLANDERS!', 'PUSH, JUMP, GO!', 'RESPECT THE SLED!', 'WARM HEART, COLD TRACK!'],
  rollercoaster: ['WHEEE!', 'LOOP DE LOOP!', 'HANDS UP!', 'WHAT A RIDE!', 'TOP OF THE HILL!', 'THRILL SEEKER!', 'NO STOPPING NOW!', 'SCREAM IF YOU WIN!', 'FULL THROTTLE!', 'RIDE OF YOUR LIFE!', 'ALL UPS, NO DOWNS!'],
  cassette: ['REWIND THAT!', 'PLAY IT AGAIN!', 'MIXTAPE MASTER!', 'SIDE A SMASH!', 'TOTALLY TUBULAR!', 'PRESS PLAY!', 'GREATEST HITS!', 'ON REPEAT!', 'RADICAL!', 'B-SIDE BRILLIANCE!', 'PENCIL REWIND!'],
  videostore: ['BE KIND, REWIND!', 'BLOCKBUSTER NIGHT!', 'NEW RELEASE!', 'LATE FEES WAIVED!', 'MOVIE NIGHT!', 'STAFF PICK!', 'NO LATE FEES!', 'TWO-DAY RENTAL!', 'NOW SHOWING!', 'ROLL CREDITS!', 'FRIDAY NIGHT PICK!', 'ACTION!', 'FIVE STARS!'],
  slushie: ['SLURPEE TIME!', 'BRAIN FREEZE!', 'SLUSH-TASTIC!', 'ICE COLD WIN!', 'SIP SIP HOORAY!', 'CHILL OUT!', 'FROZEN FRESH!', 'SUPER SIZED!', 'COOL MOVES!', 'BLUE TONGUE!', 'STRAW-SOME!', 'SO COOL!'],
  love: ['LOVE LOVE LOVE!', 'ALL THE LOVE!', 'HEART EYES!', 'LOVE IT!', 'SO LOVED!', 'BIG HEART!', 'XOXO!', 'LOVE WINS!', 'HEARTS FULL!', 'CRUSHED IT!', 'ADORABLE!'],
  sideeye: ['SUSPICIOUSLY GOOD!', 'HMM... IMPRESSIVE!', 'WAIT, YOU DID IT?', 'NOT BAD...', 'I SEE YOU!', 'OH, REALLY?', 'EYES ON YOU!', 'SIDE-EYE OF APPROVAL!', 'WELL, WELL, WELL!', 'I’M WATCHING...', 'FINE. IMPRESSIVE.'],
}

export const THEME6_BACKDROP = {
  volleyball: 'linear-gradient(180deg, #4fc3f7 0%, #b3e5fc 52%, #f4d58d 52%, #e8bf6a 100%)',
  pimple: 'radial-gradient(circle at 50% 45%, #ffe0cc 0%, #f7c3a3 65%, #e9a283 100%)',
  santa: 'linear-gradient(180deg, #0d1b3d 0%, #1e3466 60%, #e8f1ff 60%, #ffffff 100%)',
  santabeach: 'linear-gradient(180deg, #ff9a5a 0%, #ffcf7a 40%, #4fc3e8 55%, #f4d58d 75%, #e8bf6a 100%)',
  bush: 'linear-gradient(180deg, #bfe6ff 0%, #e6f6ff 55%, #8bcf6a 55%, #5fa645 100%)',
  frisbee: 'linear-gradient(180deg, #5ab0f0 0%, #b9e0ff 62%, #79c25a 62%, #4f9a3e 100%)',
  pirates: 'linear-gradient(180deg, #10183a 0%, #23356b 55%, #0f4c75 55%, #072a45 100%)',
  french: 'linear-gradient(180deg, #ffd6e0 0%, #ffeef2 60%, #f7e6c8 100%)',
  carcrash: 'linear-gradient(180deg, #ffe066 0%, #ffd23f 55%, #8c8c8c 55%, #6b6b6b 100%)',
  bobsled: 'linear-gradient(180deg, #cfe8ff 0%, #f4faff 100%)',
  jamaicabob: 'linear-gradient(180deg, #ffb347 0%, #ffe08a 45%, #eaf6ff 45%, #ffffff 100%)',
  sideeye: 'radial-gradient(circle at 50% 40%, #fff7d6 0%, #ffe28a 70%, #ffc94a 100%)',
  rollercoaster: 'linear-gradient(180deg, #7ec8ff 0%, #c9ecff 70%, #9be08a 70%, #6cbf5a 100%)',
  cassette: 'linear-gradient(180deg, #2b1055 0%, #7b2ff7 55%, #ff6ec7 100%)',
  videostore: 'linear-gradient(180deg, #0b2a6f 0%, #123a8f 100%)',
  slushie: 'linear-gradient(180deg, #b3f0ff 0%, #e6fbff 60%, #ffd6f0 100%)',
  love: 'radial-gradient(circle at 50% 42%, #ffe1ee 0%, #ffb3d1 60%, #ff7eb3 100%)',
}

export const THEME6_KEYFRAMES = `
@keyframes t6-spike{0%{transform:translate(-500px,-700px) rotate(0)}100%{transform:translate(0,0) rotate(540deg)}}
@keyframes t6-zit{0%{transform:scale(.3);opacity:1}55%{transform:scale(1);opacity:1}70%{transform:scale(1.15);opacity:1}76%{transform:scale(1.7);opacity:0}100%{transform:scale(1.7);opacity:0}}
@keyframes t6-burst{0%,70%{transform:scale(0) rotate(-20deg)}85%{transform:scale(1.12) rotate(4deg)}100%{transform:scale(1) rotate(0)}}
@keyframes t6-drive{0%{transform:translateX(-1300px)}70%{transform:translateX(0)}78%{transform:translateX(-30px) rotate(-4deg)}100%{transform:translateX(0) rotate(0)}}
@keyframes t6-slide{0%{transform:translate(-900px,-560px)}100%{transform:translate(1100px,690px)}}
@keyframes t6-look{0%,20%{transform:translateX(-46px)}35%,65%{transform:translateX(46px)}80%,100%{transform:translateX(-46px)}}
@keyframes t6-brow{0%,30%{transform:translateY(0) rotate(-6deg)}50%,70%{transform:translateY(-18px) rotate(-14deg)}100%{transform:translateY(0) rotate(-6deg)}}
@keyframes t6-ride{from{offset-distance:0%}to{offset-distance:100%}}
@keyframes t6-beat{0%,100%{transform:scale(1)}15%{transform:scale(1.1)}30%{transform:scale(.97)}45%{transform:scale(1.06)}}
@keyframes t6-pour{from{transform:translateY(40px);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes t6-sway{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
`

// ---------- volleyball ----------
function Ball({ size, crest, t, lines = '#1e88e5' }) {
  return (
    <div style={{ position: 'relative', width: size, height: size, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #f5f5f0 60%, #d8d4c4 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: '0 16px 30px rgba(0,0,0,0.2)' }}>
      <div style={abs({ left: -size * 0.6, top: -size * 0.1, width: size, height: size * 1.2, borderRadius: '50%', border: `${size * 0.03}px solid ${lines}`, boxSizing: 'border-box' })} />
      <div style={abs({ left: size * 0.6, top: -size * 0.1, width: size, height: size * 1.2, borderRadius: '50%', border: `${size * 0.03}px solid #fdd835`, boxSizing: 'border-box' })} />
      <Crest src={crest} house={t} size={size * 0.58} />
    </div>
  )
}
export function Volleyball({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  return (
    <div style={FULL}>
      {/* the net */}
      <div style={abs({ left: 0, right: 0, top: 830, height: 220, background: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.9) 0 4px, transparent 4px 40px), repeating-linear-gradient(0deg, rgba(255,255,255,0.9) 0 4px, transparent 4px 40px)', borderTop: '20px solid #FFFFFF', boxSizing: 'border-box' })} />
      <div style={abs({ left: 40, top: 800, width: 24, height: 1000, background: '#5d4037' })} />
      <div style={abs({ right: 40, top: 800, width: 24, height: 1000, background: '#5d4037' })} />
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#FFFFFF', big: '#FFFFFF', line: '#4e2c00', who: '#4e2c00', wordExtra: outlined('#0d47a1', 10), bigExtra: outlined('#0d47a1', 10) }}>
        <div style={{ animation: 't6-spike 800ms 200ms cubic-bezier(.4,0,.9,.6) both' }}>
          <Ball size={540} crest={crest} t={t} />
        </div>
      </Stack>
    </div>
  )
}

// ---------- popping a pimple ----------
function burstPath(points = 14, inner = 0.62) {
  return Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 ? inner * 50 : 50
    const a = (i / (points * 2)) * Math.PI * 2
    return `${(50 + Math.cos(a) * r).toFixed(1)}% ${(50 + Math.sin(a) * r).toFixed(1)}%`
  }).join(', ')
}
export function Pimple({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bangers', 'Anton', sans-serif", letterSpacing: 3 }
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} wordSize={140} wordAnim="hp-slam 600ms 1.3s cubic-bezier(.2,1.4,.4,1) both" c={{ word: '#e53935', big: '#e53935', line: '#6d3a2a', who: '#6d3a2a', wordExtra: outlined('#FFFFFF', 10), bigExtra: outlined('#FFFFFF', 10) }}>
        <div style={{ position: 'relative', width: 660, height: 660, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* the bump swells, then pops into a comic burst holding the crest */}
          <div style={abs({ left: 130, top: 130, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle at 50% 40%, #fffbe6 0%, #ffe08a 22%, #f48a7a 45%, #e8735f 100%)', animation: 't6-zit 1.6s ease-in both' })} />
          <div style={abs({ inset: 0, background: '#fff176', clipPath: `polygon(${burstPath()})`, animation: 't6-burst 1.6s ease-out both' })} />
          <div style={{ position: 'relative', animation: 't6-burst 1.6s ease-out both' }}>
            {circleCrest(crest, t, 330, '12px solid #e53935')}
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- santa ----------
export function Santa({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#FFFFFF', big: '#d32f2f', line: '#0d1b3d', who: '#0d1b3d', wordExtra: { textShadow: '6px 6px 0 #b71c1c' }, bigExtra: outlined('#FFFFFF', 10) }}>
        {/* Santa's hat, beard and coat; the crest is his belt buckle */}
        <div style={{ position: 'relative', width: 700, height: 700, animation: 'hp-pop 700ms 200ms both, t5-tilt 1.8s ease-in-out 900ms infinite alternate' }}>
          <div style={abs({ left: 120, top: 20, width: 460, height: 260, background: '#d32f2f', clipPath: 'polygon(10% 100%, 55% 0, 100% 100%)' })} />
          <div style={abs({ left: 450, top: -10, width: 90, height: 90, borderRadius: '50%', background: '#FFFFFF' })} />
          <div style={abs({ left: 100, top: 230, width: 500, height: 80, borderRadius: 40, background: '#FFFFFF' })} />
          <div style={abs({ left: 200, top: 300, width: 300, height: 120, borderRadius: '0 0 150px 150px', background: '#ffcc99' })} />
          <div style={abs({ left: 270, top: 330, width: 26, height: 26, borderRadius: '50%', background: '#3e2723' })} />
          <div style={abs({ left: 404, top: 330, width: 26, height: 26, borderRadius: '50%', background: '#3e2723' })} />
          <div style={abs({ left: 150, top: 380, width: 400, height: 200, borderRadius: '0 0 200px 200px', background: '#FFFFFF' })} />
          <div style={abs({ left: 60, top: 500, width: 580, height: 200, borderRadius: '60px 60px 20px 20px', background: '#d32f2f' })} />
          <div style={abs({ left: 60, top: 560, width: 580, height: 80, background: '#1b1b1b' })} />
          <div style={abs({ left: 215, top: 470, width: 270, height: 260, borderRadius: 30, background: '#ffd23f', border: '14px solid #c79100', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
            <Crest src={crest} house={t} size={200} />
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- santa on vacation ----------
export function SantaBeach({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Pacifico', cursive" }
  return (
    <div style={FULL}>
      <div style={abs({ right: 80, top: 230, width: 260, height: 260, borderRadius: '50%', background: '#fff3b0', boxShadow: '0 0 80px #ffe08a' })} />
      <div style={abs({ left: 60, top: 1100, width: 30, height: 600, background: '#8d5524', transform: 'rotate(8deg)', transformOrigin: 'bottom' })} />
      {[0, 60, 120, 180, 240].map((a) => <div key={a} style={abs({ left: 0, top: 1080, width: 260, height: 50, borderRadius: '50%', background: '#2e7d32', transform: `rotate(${a - 120}deg)`, transformOrigin: '75px 25px' })} />)}
      <Stack word={word} big={big} line={line} who={who} font={font} pad={160} wordSize={110} c={{ word: '#d32f2f', big: '#d32f2f', line: '#5d3a1a', who: '#5d3a1a', wordExtra: { textShadow: '4px 4px 0 #FFFFFF' }, bigExtra: { fontFamily: "'Bowlby One SC', sans-serif", ...outlined('#FFFFFF', 10) }, lineExtra: { fontFamily: "'Outfit', sans-serif", fontWeight: 800 } }}>
        {/* a striped pool ring with the crest, Santa's hat and sunglasses on top */}
        <div style={{ position: 'relative', width: 640, height: 640, marginTop: 70, animation: 'hp-pop 700ms 200ms both, t5-bob 1.8s ease-in-out 900ms infinite alternate' }}>
          <div style={abs({ left: 20, top: 60, width: 600, height: 600, borderRadius: '50%', background: 'repeating-conic-gradient(#d32f2f 0 30deg, #FFFFFF 30deg 60deg)', display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
            {circleCrest(crest, t, 300, '12px solid #FFFFFF', { background: '#4fc3e8' })}
          </div>
          <div style={abs({ left: 190, top: -30, width: 260, height: 150, background: '#d32f2f', clipPath: 'polygon(0 100%, 70% 0, 100% 100%)', transform: 'rotate(-12deg)' })} />
          <div style={abs({ left: 170, top: 90, width: 300, height: 50, borderRadius: 25, background: '#FFFFFF', transform: 'rotate(-12deg)' })} />
          <div style={abs({ left: 360, top: -60, width: 70, height: 70, borderRadius: '50%', background: '#FFFFFF' })} />
          <div style={abs({ left: 180, top: 180, width: 120, height: 70, borderRadius: '20px 20px 60px 60px', background: '#1b1b1b' })} />
          <div style={abs({ left: 340, top: 180, width: 120, height: 70, borderRadius: '20px 20px 60px 60px', background: '#1b1b1b' })} />
          <div style={abs({ left: 296, top: 195, width: 50, height: 12, background: '#1b1b1b' })} />
        </div>
      </Stack>
    </div>
  )
}

// ---------- a bush ----------
export function Bush({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  const blobs = [[60, 220, 300], [300, 120, 320], [520, 220, 280], [140, 360, 330], [420, 360, 330], [280, 300, 300]]
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#2e7d32', big: '#2e7d32', line: '#1b3d12', who: '#1b3d12', wordExtra: outlined('#FFFFFF', 10), bigExtra: outlined('#FFFFFF', 10) }}>
        <div style={{ position: 'relative', width: 820, height: 700, transformOrigin: '50% 100%', animation: 'hp-pop 700ms 200ms both, t6-sway 1.6s ease-in-out 900ms infinite alternate' }}>
          <div style={abs({ left: 360, top: 600, width: 100, height: 100, background: '#6d4c41' })} />
          {blobs.map(([x, y, s], i) => <div key={i} style={abs({ left: x, top: y, width: s, height: s, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, ${['#66bb6a', '#4caf50', '#43a047'][i % 3]} 0%, #2e7d32 70%, #1b5e20 100%)` })} />)}
          {[[150, 300], [600, 280], [250, 520], [560, 520], [700, 420]].map(([x, y], i) => <div key={`b${i}`} style={abs({ left: x, top: y, width: 34, height: 34, borderRadius: '50%', background: '#e53935', boxShadow: '0 4px 0 #8e0000' })} />)}
          <div style={abs({ left: 260, top: 220, width: 300, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
            {circleCrest(crest, t, 290, '12px solid #a5d6a7')}
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- frisbee ----------
export function Frisbee({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Russo One', sans-serif" }
  return (
    <div style={FULL}>
      {[[-40, 1100, 340], [820, 1050, 380]].map(([x, y, s], i) => (
        <div key={i}>
          <div style={abs({ left: x + s / 2 - 25, top: y + s * 0.7, width: 50, height: 500, background: '#6d4c41' })} />
          <div style={abs({ left: x, top: y, width: s, height: s, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #81c784 0%, #388e3c 70%)' })} />
        </div>
      ))}
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#FFFFFF', big: '#FFFFFF', line: '#123d16', who: '#123d16', wordExtra: { textShadow: '6px 6px 0 #1565c0' }, bigExtra: { textShadow: '6px 6px 0 #1565c0' } }}>
        {/* the disc, spinning, with the crest in the middle */}
        <div style={{ position: 'relative', width: 600, height: 600, animation: 'hp-zoom-in 700ms cubic-bezier(.2,1,.4,1) both, t5-bob 1.6s ease-in-out 800ms infinite alternate' }}>
          <div style={abs({ inset: 0, borderRadius: '50%', background: 'radial-gradient(circle, #ff7043 0%, #f4511e 60%, #bf360c 100%)', boxShadow: '0 30px 40px rgba(0,0,0,0.25)' })} />
          <div style={abs({ inset: 40, borderRadius: '50%', border: '10px dashed rgba(255,255,255,0.7)', animation: 't5-spin 1.2s linear infinite' })} />
          <div style={abs({ inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' })}>{circleCrest(crest, t, 320, '12px solid #FFFFFF')}</div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- pirates ----------
export function Pirates({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Uncial Antiqua', 'Cinzel', serif" }
  return (
    <div style={FULL}>
      {/* a skull-and-crossbones flag */}
      <div style={abs({ left: 70, top: 1600, width: 12, height: 420, background: '#5d4037' })} />
      <div style={{ ...abs({ left: 82, top: 1610, width: 240, height: 160, background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', transformOrigin: 'left' }), animation: 't6-sway 1s ease-in-out infinite alternate' }}>
        <svg viewBox="0 0 100 70" width="150" height="105" aria-hidden="true"><path d="M20 10 L80 60 M80 10 L20 60" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" /><circle cx="50" cy="30" r="20" fill="#FFFFFF" /><circle cx="43" cy="28" r="5" fill="#111" /><circle cx="57" cy="28" r="5" fill="#111" /></svg>
      </div>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={170} wordSize={110} c={{ word: '#ffd23f', big: '#ffd23f', line: '#fff3e0', who: '#fff3e0', wordExtra: { textShadow: '6px 6px 0 #000' }, bigExtra: { textShadow: '7px 7px 0 #000' } }}>
        {/* an open treasure chest, the crest glowing on the gold */}
        <div style={{ position: 'relative', width: 720, height: 640, animation: 'hp-pop 700ms 200ms both' }}>
          <div style={abs({ left: 60, top: 40, width: 600, height: 220, borderRadius: '300px 300px 0 0', background: 'linear-gradient(180deg, #8d5524 0%, #5d3a1a 100%)', border: '14px solid #3e2410', boxSizing: 'border-box', transform: 'perspective(800px) rotateX(-35deg)', transformOrigin: 'bottom' })} />
          <div style={abs({ left: 90, top: 250, width: 540, height: 160, borderRadius: '50%', background: 'radial-gradient(circle at 50% 40%, #fff3b0 0%, #ffd23f 50%, #c79100 100%)', boxShadow: '0 0 80px rgba(255,210,63,0.7)' })} />
          <div style={abs({ left: 60, top: 320, width: 600, height: 300, borderRadius: 20, background: 'linear-gradient(180deg, #8d5524 0%, #5d3a1a 100%)', border: '14px solid #3e2410', boxSizing: 'border-box' })} />
          <div style={abs({ left: 60, top: 400, width: 600, height: 30, background: '#c79100' })} />
          <div style={abs({ left: 210, top: 140, width: 300, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
            {circleCrest(crest, t, 290, '12px solid #ffd23f')}
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- the French ----------
export function French({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontWeight: 900 }
  return (
    <div style={FULL}>
      {/* a tower silhouette and a striped awning */}
      <div style={abs({ left: 0, right: 0, top: 0, height: 90, background: 'repeating-linear-gradient(90deg, #1e4fa3 0 90px, #FFFFFF 90px 180px, #d32f2f 180px 270px)' })} />
      <svg viewBox="0 0 100 200" width="260" height="520" aria-hidden="true" style={abs({ right: 30, top: 1260, opacity: 0.35 })}>
        <path d="M50 0 L56 60 L70 120 L95 200 L72 200 L60 150 L40 150 L28 200 L5 200 L30 120 L44 60 Z" fill="#5d4037" />
        <path d="M36 120 L64 120 M42 80 L58 80" stroke="#5d4037" strokeWidth="6" />
      </svg>
      {[[40, 1300, -30], [130, 1380, -20]].map(([x, y, r], i) => <div key={i} style={abs({ left: x, top: y, width: 70, height: 440, borderRadius: 35, background: 'linear-gradient(90deg, #c98a3d 0%, #e9b56a 50%, #c98a3d 100%)', transform: `rotate(${r}deg)` })} />)}
      <Stack word={word} big={big} line={line} who={who} font={font} pad={190} c={{ word: '#1e4fa3', big: '#d32f2f', line: '#3e2723', who: '#3e2723', wordExtra: { textShadow: '4px 4px 0 #FFFFFF' }, bigExtra: { textShadow: '5px 5px 0 #FFFFFF' } }}>
        {/* the crest in a gilt frame wearing a beret */}
        <div style={{ position: 'relative', width: 600, height: 640, animation: 'hp-pop 700ms 200ms both' }}>
          <div style={abs({ left: 40, top: 100, width: 520, height: 540, borderRadius: 30, background: '#fffaf0', border: '26px solid #c9a227', boxSizing: 'border-box', boxShadow: 'inset 0 0 0 10px #8a6d1d, 0 16px 30px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
            <Crest src={crest} house={t} size={320} />
          </div>
          <div style={abs({ left: 110, top: 30, width: 380, height: 130, borderRadius: '50%', background: '#1b1b1b', transform: 'rotate(-8deg)' })} />
          <div style={abs({ left: 285, top: 0, width: 24, height: 50, borderRadius: 12, background: '#1b1b1b', transform: 'rotate(-8deg)' })} />
        </div>
      </Stack>
    </div>
  )
}

// ---------- crashing a car ----------
function Car() {
  return (
    <svg viewBox="0 0 300 150" width="460" height="230" aria-hidden="true">
      <path d="M20 100 L40 60 Q60 30 110 30 L190 30 Q230 30 250 60 L285 80 Q295 90 290 110 L20 110 Z" fill="#e53935" stroke="#7f0000" strokeWidth="6" />
      <path d="M70 60 Q80 42 110 42 L140 42 L140 62 Z M155 42 L190 42 Q215 44 228 62 L155 62 Z" fill="#b3e5fc" />
      <circle cx="80" cy="115" r="30" fill="#212121" /><circle cx="80" cy="115" r="12" fill="#bdbdbd" />
      <circle cx="230" cy="115" r="30" fill="#212121" /><circle cx="230" cy="115" r="12" fill="#bdbdbd" />
      <rect x="276" y="86" width="16" height="12" rx="4" fill="#fff59d" />
    </svg>
  )
}
export function CarCrash({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bangers', 'Anton', sans-serif", letterSpacing: 3 }
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} wordSize={130} wordAnim="hp-slam 600ms 1.1s cubic-bezier(.2,1.4,.4,1) both" c={{ word: '#d32f2f', big: '#d32f2f', line: '#1b1b1b', who: '#FFFFFF', whoShadow: '0 2px 0 #000', wordExtra: outlined('#FFFFFF', 10), bigExtra: outlined('#FFFFFF', 10), lineExtra: { color: '#FFFFFF', textShadow: '3px 3px 0 #000' } }}>
        {/* the car drives in and bonks into hay bales; a burst holds the crest */}
        <div style={{ position: 'relative', width: 1000, height: 660 }}>
          {[[640, 360], [640, 500], [800, 360], [800, 500], [720, 220]].map(([x, y], i) => <div key={i} style={abs({ left: x, top: y, width: 170, height: 140, borderRadius: 14, background: 'repeating-linear-gradient(0deg, #e6c35c 0 10px, #d4aa3c 10px 20px)', border: '6px solid #a07c22', boxSizing: 'border-box' })} />)}
          <div style={{ ...abs({ left: 200, top: 420 }), animation: 't6-drive 1s cubic-bezier(.3,0,.4,1) both' }}><Car /></div>
          <div style={abs({ left: 230, top: -20, width: 460, height: 460, background: '#fff176', clipPath: `polygon(${burstPath(12, 0.6)})`, animation: 't6-burst 1.3s ease-out both' })} />
          <div style={{ ...abs({ left: 300, top: 50 }), animation: 't6-burst 1.3s ease-out both' }}>{circleCrest(crest, t, 320, '12px solid #d32f2f')}</div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- bobsled (and the Jamaican team's colours) ----------
function Sled({ body, stripe, trim }) {
  return (
    <svg viewBox="0 0 320 120" width="420" height="158" aria-hidden="true">
      <path d="M10 70 Q20 20 90 20 L270 20 Q310 30 310 70 Q300 100 260 100 L40 100 Q10 100 10 70 Z" fill={body} stroke="#1b1b1b" strokeWidth="6" />
      <path d="M40 50 L280 50" stroke={stripe} strokeWidth="14" />
      <path d="M40 70 L280 70" stroke={trim} strokeWidth="10" />
      {[110, 160, 210].map((x) => <circle key={x} cx={x} cy="12" r="16" fill={trim} stroke="#1b1b1b" strokeWidth="5" />)}
      <path d="M20 112 L300 112" stroke="#9e9e9e" strokeWidth="8" strokeLinecap="round" />
    </svg>
  )
}
function SledScene({ t, big, line, crest, who, word, sled, ring, sun, c }) {
  const font = { fontFamily: "'Russo One', sans-serif" }
  return (
    <div style={FULL}>
      {sun && <div style={abs({ right: 40, top: 30, width: 200, height: 200, borderRadius: '50%', background: '#ffe082', boxShadow: '0 0 90px #ffcc33' })} />}
      {/* the icy track, sweeping down the screen */}
      <div style={abs({ left: -200, top: 900, width: 1600, height: 300, background: 'linear-gradient(180deg, #ffffff 0%, #d6ecff 60%, #a9d4f5 100%)', borderTop: '12px solid #7fb2dd', borderBottom: '12px solid #7fb2dd', transform: 'rotate(32deg)' })} />
      <div style={{ ...abs({ left: 0, top: 820, zIndex: 3 }), animation: 't6-slide 2.4s 200ms cubic-bezier(.5,0,.6,1) infinite both' }}>
        <div style={{ transform: 'rotate(32deg)' }}><Sled {...sled} /></div>
      </div>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={c}>
        <div style={{ animation: 'hp-pop 700ms 200ms both, t5-tilt 1.4s ease-in-out 900ms infinite alternate' }}>
          {circleCrest(crest, t, 480, ring, { boxShadow: '0 0 0 10px #1b1b1b, 0 20px 40px rgba(0,0,0,0.25)' })}
        </div>
      </Stack>
    </div>
  )
}
export function Bobsled(p) {
  return <SledScene {...p} sled={{ body: '#d32f2f', stripe: '#FFFFFF', trim: '#1e4fa3' }} ring="22px solid #d32f2f" c={{ word: '#1e4fa3', big: '#d32f2f', line: '#0d2a52', who: '#0d2a52', wordExtra: outlined('#FFFFFF', 10), bigExtra: outlined('#FFFFFF', 10) }} />
}
export function JamaicaBob(p) {
  return <SledScene {...p} sun sled={{ body: '#009b3a', stripe: '#fed100', trim: '#1b1b1b' }} ring="22px solid #fed100" c={{ word: '#009b3a', big: '#009b3a', line: '#1b1b1b', who: '#1b1b1b', wordExtra: outlined('#fed100', 10), bigExtra: outlined('#fed100', 10) }} />
}

// ---------- side eye ----------
function Eye({ flip }) {
  return (
    <div style={{ position: 'relative', width: 300, height: 240 }}>
      <div style={{ ...abs({ left: 10, top: -40, width: 280, height: 40, borderRadius: 20, background: '#3e2723', transformOrigin: '50% 50%' }), transform: flip ? 'scaleX(-1)' : 'none' }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 20, background: '#3e2723', animation: 't6-brow 3s ease-in-out infinite' }} />
      </div>
      <div style={abs({ inset: 0, borderRadius: '50%', background: '#FFFFFF', border: '10px solid #3e2723', boxSizing: 'border-box', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
        <div style={{ width: 110, height: 110, borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #8d6e63 0%, #3e2723 60%, #1b1b1b 100%)', animation: 't6-look 3s ease-in-out infinite' }} />
        {/* heavy lids for the side-eye */}
        <div style={abs({ left: 0, right: 0, top: 0, height: 95, background: '#ffcf8a', borderBottom: '10px solid #3e2723' })} />
      </div>
    </div>
  )
}
export function SideEye({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} wordSize={110} c={{ word: '#3e2723', big: '#3e2723', line: '#3e2723', who: '#3e2723', wordExtra: { textShadow: '4px 4px 0 #FFFFFF' }, bigExtra: { textShadow: '5px 5px 0 #FFFFFF' } }}>
        <div style={{ position: 'relative', width: 760, height: 660, animation: 'hp-pop 700ms 200ms both' }}>
          <div style={abs({ left: 40, top: 60 })}><Eye /></div>
          <div style={abs({ left: 420, top: 60 })}><Eye flip /></div>
          {/* a little unimpressed mouth under the crest */}
          <div style={abs({ left: 230, top: 330, width: 300, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
            {circleCrest(crest, t, 290, '12px solid #3e2723')}
          </div>
          <div style={abs({ left: 300, top: 640, width: 160, height: 16, borderRadius: 8, background: '#3e2723', transform: 'rotate(-6deg)' })} />
        </div>
      </Stack>
    </div>
  )
}

// ---------- rollercoaster ----------
const TRACK = 'M -60 260 C 120 260 160 40 300 40 C 440 40 460 330 600 330 C 720 330 760 120 880 120 C 980 120 1040 260 1140 260'
export function Rollercoaster({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bungee', 'Anton', sans-serif" }
  return (
    <div style={FULL}>
      {/* the track: hills with supports, a cart riding along it */}
      <div style={abs({ left: 0, top: 1380, width: 1080, height: 540 })}>
        <svg viewBox="0 0 1080 540" width="1080" height="540" aria-hidden="true" style={abs({ left: 0, top: 0 })}>
          {[60, 180, 300, 420, 540, 660, 780, 900, 1020].map((x) => <line key={x} x1={x} y1="540" x2={x} y2="40" stroke="#c62828" strokeWidth="10" opacity="0.6" />)}
          <path d={TRACK} fill="none" stroke="#c62828" strokeWidth="22" />
          <path d={TRACK} fill="none" stroke="#ffd23f" strokeWidth="6" strokeDasharray="20 16" />
        </svg>
        <div style={{ ...abs({ left: 0, top: 0, width: 130, height: 70 }), offsetPath: `path('${TRACK}')`, offsetRotate: 'auto', offsetAnchor: '50% 100%', animation: 't6-ride 3s linear infinite' }}>
          <div style={{ width: 130, height: 60, borderRadius: '16px 16px 8px 8px', background: '#1e88e5', border: '6px solid #0d47a1', boxSizing: 'border-box' }} />
        </div>
      </div>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} wordSize={110} c={{ word: '#FFFFFF', big: '#c62828', line: '#0d2a52', who: '#0d2a52', wordExtra: { textShadow: '6px 6px 0 #c62828' }, bigExtra: outlined('#FFFFFF', 10) }}>
        <div style={{ animation: 'hp-zoom-in 700ms cubic-bezier(.2,1,.4,1) both, t5-tilt 1.2s ease-in-out 800ms infinite alternate' }}>
          {circleCrest(crest, t, 480, '22px solid #ffd23f', { boxShadow: '0 0 0 12px #c62828, 0 20px 40px rgba(0,0,0,0.25)' })}
        </div>
      </Stack>
    </div>
  )
}

// ---------- cassette tape ----------
export function Cassette({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Monoton', 'Bungee', sans-serif" }
  const reel = (x) => (
    <div style={abs({ left: x, top: 330, width: 130, height: 130, borderRadius: '50%', background: '#3a2a1a', border: '10px solid #f5f5f5', boxSizing: 'border-box', animation: 't5-spin 1.6s linear infinite' })}>
      {[0, 60, 120].map((a) => <div key={a} style={abs({ left: 50, top: 5, width: 10, height: 100, background: '#f5f5f5', transform: `rotate(${a}deg)`, transformOrigin: '50% 50%' })} />)}
    </div>
  )
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={160} wordSize={100} c={{ word: '#FFFFFF', big: '#ffe14d', line: '#FFFFFF', who: '#FFFFFF', wordExtra: { textShadow: '0 0 20px #ff6ec7, 0 0 40px #ff6ec7' }, bigExtra: { fontFamily: "'Bungee', sans-serif", textShadow: '6px 6px 0 #2b1055' }, lineExtra: { fontFamily: "'Outfit', sans-serif", fontWeight: 800 } }}>
        {/* the tape: a label holding the crest, two spinning reels */}
        <div style={{ position: 'relative', width: 860, height: 560, animation: 'hp-pop 700ms 200ms both, t5-tilt 2s ease-in-out 900ms infinite alternate' }}>
          <div style={abs({ inset: 0, borderRadius: 40, background: '#222', border: '14px solid #111', boxSizing: 'border-box', boxShadow: '0 30px 50px rgba(0,0,0,0.4)' })} />
          <div style={abs({ left: 60, top: 50, width: 740, height: 300, borderRadius: 20, background: 'linear-gradient(180deg, #fff 0 45%, #ff6ec7 45% 60%, #ffe14d 60% 75%, #fff 75%)' })} />
          <div style={abs({ left: 200, top: 300, width: 460, height: 190, borderRadius: 30, background: '#555' })} />
          {reel(230)}{reel(500)}
          <div style={abs({ left: 330, top: 30, width: 200, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
            {circleCrest(crest, t, 230, '10px solid #222')}
          </div>
          <div style={abs({ left: 300, top: 500, width: 260, height: 40, background: '#111', clipPath: 'polygon(10% 0, 90% 0, 100% 100%, 0 100%)' })} />
        </div>
      </Stack>
    </div>
  )
}

// ---------- Blockbuster Video ----------
// the yellow torn-ticket logo, as a clip path
const TICKET = 'polygon(0 0, 100% 0, 100% 30%, 96% 40%, 100% 50%, 96% 60%, 100% 70%, 100% 100%, 0 100%, 0 70%, 4% 60%, 0 50%, 4% 40%, 0 30%)'
export function VideoStore({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Anton', sans-serif", letterSpacing: 2 }
  const spines = ['#e53935', '#1e88e5', '#43a047', '#fdd835', '#8e24aa', '#fb8c00', '#00897b', '#d81b60']
  return (
    <div style={FULL}>
      {/* shelves of tapes, top and bottom */}
      {[60, 1640].map((y) => (
        <div key={y} style={abs({ left: 0, right: 0, top: y, height: 220, display: 'flex', gap: 8, padding: '0 20px', borderBottom: '18px solid #6d4c41' })}>
          {Array.from({ length: 16 }, (_, i) => <div key={i} style={{ flex: 1, background: spines[(i + y) % spines.length], borderRadius: 4, opacity: 0.85 }} />)}
        </div>
      ))}
      <Stack word={word} big={big} line={line} who={who} font={font} pad={330} wordSize={120} c={{ word: '#ffd200', big: '#FFFFFF', line: '#FFFFFF', who: '#cfd8dc', wordExtra: { textShadow: '6px 6px 0 #061a47' }, bigExtra: { textShadow: '6px 6px 0 #061a47' } }}>
        {/* a tape in front of its case, the crest on the cover, a NEW sticker */}
        <div style={{ position: 'relative', width: 720, height: 600, animation: 'hp-pop 700ms 200ms both' }}>
          <div style={abs({ left: 180, top: 0, width: 400, height: 560, borderRadius: 14, background: 'linear-gradient(160deg, #1e4fc2 0%, #0b2a6f 100%)', border: '10px solid #ffd200', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, transform: 'rotate(6deg)' })}>
            <div style={{ padding: '10px 30px', background: '#ffd200', clipPath: TICKET, fontFamily: "'Anton', sans-serif", fontSize: 44, color: '#0b2a6f' }}>BLOCKBUSTER</div>
            <Crest src={crest} house={t} size={240} />
            <div style={{ fontFamily: "'Anton', sans-serif", fontSize: 34, letterSpacing: 6, color: '#ffd200' }}>VIDEO</div>
          </div>
          <div style={abs({ left: 40, top: 300, width: 420, height: 240, borderRadius: 14, background: '#1b1b1b', border: '8px solid #000', boxSizing: 'border-box', transform: 'rotate(-8deg)' })}>
            <div style={abs({ left: 30, top: 26, width: 340, height: 86, background: '#ffd200', clipPath: TICKET, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Anton', sans-serif", fontSize: 44, letterSpacing: 1, color: '#0b2a6f' })}>BLOCKBUSTER</div>
            <div style={abs({ left: 80, top: 130, width: 240, height: 70, borderRadius: 10, background: '#444' })} />
          </div>
          <div style={abs({ left: 500, top: -20, width: 190, height: 190, borderRadius: '50%', background: '#ffd23f', color: '#c62828', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Anton', sans-serif", fontSize: 54, transform: 'rotate(14deg)', boxShadow: '0 8px 0 #c79100', animation: 'hp-pop 500ms 700ms both' })}>NEW!</div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- Slurpee ----------
export function Slushie({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Bowlby One SC', 'Anton', sans-serif" }
  return (
    <div style={FULL}>
      <Stack word={word} big={big} line={line} who={who} font={font} pad={150} c={{ word: '#1e88e5', big: '#d81b60', line: '#0d2a52', who: '#0d2a52', wordExtra: outlined('#FFFFFF', 10), bigExtra: outlined('#FFFFFF', 10) }}>
        {/* a dome-lid cup of red and blue slush with a straw; the crest on the cup */}
        <div style={{ position: 'relative', width: 560, height: 760, animation: 'hp-pop 700ms 200ms both, t5-tilt 1.6s ease-in-out 900ms infinite alternate' }}>
          <div style={abs({ left: 330, top: -40, width: 34, height: 300, background: 'repeating-linear-gradient(180deg, #FFFFFF 0 30px, #d81b60 30px 60px)', borderRadius: 17, transform: 'rotate(14deg)' })} />
          <div style={abs({ left: 70, top: 60, width: 420, height: 210, borderRadius: '210px 210px 0 0', background: 'linear-gradient(180deg, rgba(255,255,255,0.7), rgba(200,240,255,0.5))', border: '8px solid rgba(255,255,255,0.9)', boxSizing: 'border-box', overflow: 'hidden' })}>
            <div style={abs({ left: 0, right: 0, bottom: 0, height: 150, background: 'radial-gradient(circle at 30% 30%, #ff6b9d 0%, #d81b60 60%)', animation: 't6-pour 900ms 300ms both' })} />
          </div>
          <div style={abs({ left: 50, top: 260, width: 460, height: 30, borderRadius: 15, background: '#eceff1' })} />
          <div style={abs({ left: 70, top: 640, width: 420, height: 120, clipPath: 'polygon(0 0, 100% 0, 97% 100%, 3% 100%)', background: 'linear-gradient(180deg, #f58220 0 33%, #008163 33% 66%, #ee2526 66%)', zIndex: 1 })} />
          <div style={abs({ left: 70, top: 290, width: 420, height: 470, clipPath: 'polygon(0 0, 100% 0, 88% 100%, 12% 100%)', background: 'linear-gradient(180deg, #d81b60 0 40%, #1e88e5 40% 100%)', animation: 't6-pour 900ms both' })} />
          <div style={abs({ left: 70, top: 296, width: 420, textAlign: 'center', fontFamily: "'Pacifico', cursive", fontSize: 64, color: '#FFFFFF', textShadow: '3px 3px 0 #0d2a52', zIndex: 2 })}>Slurpee</div>
          <div style={abs({ left: 150, top: 400, width: 260, height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 })}>
            {circleCrest(crest, t, 240, '12px solid #FFFFFF')}
          </div>
        </div>
      </Stack>
    </div>
  )
}

// ---------- love love love ----------
const HEART = 'M50 88 C 20 66 4 50 4 30 C 4 14 16 4 30 4 C 40 4 47 10 50 18 C 53 10 60 4 70 4 C 84 4 96 14 96 30 C 96 50 80 66 50 88 Z'
export function Love({ t, big, line, crest, who, word }) {
  const font = { fontFamily: "'Pacifico', cursive" }
  return (
    <div style={FULL}>
      {[[20, 760, 110, -20], [950, 840, 110, 18], [90, 1500, 150, 12], [860, 1600, 120, -14], [480, 1760, 90, 0]].map(([x, y, s, r], i) => (
        <svg key={i} viewBox="0 0 100 92" width={s} height={s * 0.92} aria-hidden="true" style={{ ...abs({ left: x, top: y }), transform: `rotate(${r}deg)`, opacity: 0.55 }}><path d={HEART} fill="#e91e63" /></svg>
      ))}
      <Stack word={word} big={big} line={line} who={who} font={font} pad={160} wordSize={120} c={{ word: '#c2185b', big: '#c2185b', line: '#6a1b3a', who: '#6a1b3a', wordExtra: { textShadow: '4px 4px 0 #FFFFFF' }, bigExtra: { fontFamily: "'Bowlby One SC', sans-serif", ...outlined('#FFFFFF', 10) }, lineExtra: { fontFamily: "'Outfit', sans-serif", fontWeight: 800 } }}>
        {/* a big beating heart with the crest inside */}
        <div style={{ position: 'relative', width: 700, height: 644, animation: 'hp-pop 700ms 200ms both' }}>
          <div style={{ position: 'absolute', inset: 0, animation: 't6-beat 1.1s ease-in-out 900ms infinite' }}>
            <svg viewBox="0 0 100 92" width="700" height="644" aria-hidden="true" style={abs({ left: 0, top: 0 })}><path d={HEART} fill="#e91e63" stroke="#FFFFFF" strokeWidth="3" /></svg>
            <div style={abs({ left: 200, top: 120, width: 300, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' })}>
              {circleCrest(crest, t, 290, '12px solid #FFFFFF')}
            </div>
          </div>
        </div>
      </Stack>
    </div>
  )
}

export const THEME6_VIEWS = { rollercoaster: Rollercoaster, cassette: Cassette, videostore: VideoStore, slushie: Slushie, love: Love, volleyball: Volleyball, pimple: Pimple, santa: Santa, santabeach: SantaBeach, bush: Bush, frisbee: Frisbee, pirates: Pirates, french: French, carcrash: CarCrash, bobsled: Bobsled, jamaicabob: JamaicaBob, sideeye: SideEye }

// ---------- effect setups ----------
export const THEME6_FX = {
  volleyball({ w, h, parts, R, rain }) {
    for (let i = 0; i < 120; i++) parts.push({ kind: 'c', x: w / 2 + R(-120, 120), y: h * 0.42, vx: R(-12, 12), vy: R(-18, -4), r: R(4, 9), c: ['#f4d58d', '#e8bf6a', '#FFFFFF'][i % 3], rot: R(0, 6), g: 0.5, life: 200, delay: 60 })
    rain(40, 'star5', ['#fdd835', '#1e88e5', '#FFFFFF'], { vy: 1.5, vyr: 2, r: 10, rr: 8, sw: 0.8, spread: 1.4, spin: 0.08, delay: 150 })
  },
  pimple({ w, h, parts, R, rain }) {
    for (let i = 0; i < 160; i++) {
      const a = R(0, Math.PI * 2)
      const sp = R(6, 22)
      parts.push({ kind: 'c', x: w / 2, y: h * 0.42, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: R(5, 12), c: ['#fff59d', '#FFFFFF', '#ffe082', '#f48a7a'][i % 4], rot: R(0, 6), g: 0.35, life: 220, delay: 66 })
    }
    rain(40, 'star5', ['#fff176', '#FFFFFF'], { vy: 1.5, vyr: 2, r: 10, rr: 8, sw: 0.8, spread: 1.4, spin: 0.08, delay: 200 })
  },
  santa({ rain }) {
    rain(140, 'flake', ['#FFFFFF', '#e3f2fd'], { vy: 1, vyr: 1.6, r: 8, rr: 12, sw: 1.4, spread: 1.6, spin: 0.02 })
    rain(30, 'star5', ['#ffd23f'], { vy: 1.5, vyr: 2, r: 10, rr: 8, sw: 0.8, spread: 1.4, spin: 0.08, delay: 200 })
  },
  santabeach({ rain, rise }) {
    rain(60, 'flower', ['#ff8a80', '#ffd54f', '#FFFFFF', '#f48fb1'], { vy: 1.2, vyr: 1.6, r: 12, rr: 10, sw: 1.4, spread: 1.5, spin: 0.04 })
    rise(50, 'bubble', ['#FFFFFF', '#b3e5fc'], { vy: 1.5, vyr: 2, r: 8, rr: 14, sw: 1.2, delay: 150 })
  },
  bush({ rain }) {
    rain(110, 'leaf', ['#2e7d32', '#43a047', '#66bb6a', '#a5d6a7'], { vy: 1.4, vyr: 2, r: 14, rr: 10, sw: 1.8, spread: 1.6, spin: 0.08 })
  },
  frisbee({ rain }) {
    rain(60, 'leaf', ['#2e7d32', '#66bb6a'], { vy: 1.4, vyr: 2, r: 14, rr: 8, sw: 1.6, spread: 1.5, spin: 0.08 })
    rain(60, 'c', ['#ff7043', '#FFFFFF', '#1565c0'], { vy: 2, vyr: 3, r: 7, rr: 6, sw: 1, spread: 1.4, delay: 100 })
  },
  pirates({ w, h, parts, R, rain }) {
    for (let i = 0; i < 80; i++) parts.push({ kind: 'coin', x: w / 2 + R(-200, 200), y: h * 0.4, vx: R(-10, 10), vy: R(-24, -10), r: R(13, 20), c: '#FFD23F', rot: R(0, 6), spin: 0.18, g: 0.5, life: 300, delay: 40 + Math.floor(R(0, 3)) * 50 })
    rain(30, 'star5', ['#ffd23f', '#FFFFFF'], { vy: 1.5, vyr: 2, r: 8, rr: 8, sw: 0.8, spread: 1.4, spin: 0.08, delay: 200 })
  },
  french({ rain }) {
    rain(80, 'heart', ['#d32f2f', '#1e4fa3', '#FFFFFF'], { vy: 1.2, vyr: 1.8, r: 10, rr: 10, sw: 1.4, spread: 1.5, spin: 0.04 })
    rain(40, 'flower', ['#f48fb1', '#FFFFFF'], { vy: 1.2, vyr: 1.6, r: 10, rr: 8, sw: 1.2, spread: 1.4, delay: 150 })
  },
  carcrash({ w, h, parts, R }) {
    const x = w * 0.5
    const y = h * 0.45
    for (let i = 0; i < 40; i++) {
      const a = R(Math.PI, Math.PI * 2)
      const sp = R(4, 12)
      parts.push({ kind: 'star5', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: R(10, 18), c: ['#ffd23f', '#FFFFFF', '#ff9800'][i % 3], rot: R(0, 6), spin: 0.12, g: 0.15, life: 120, max: 120, delay: 42 })
    }
    for (let i = 0; i < 100; i++) parts.push({ kind: 'c', x, y, vx: R(-12, 12), vy: R(-16, -2), r: R(4, 10), c: ['#e53935', '#e6c35c', '#bdbdbd'][i % 3], rot: R(0, 6), g: 0.5, life: 200, delay: 42 })
    for (let i = 0; i < 20; i++) parts.push({ kind: 'puff', x: x + R(-120, 120), y: y + R(-40, 60), vx: R(-1.5, 1.5), vy: R(-1.2, -0.3), r: R(40, 80), c: '#bdbdbd', life: 140, max: 140, delay: 44 + Math.floor(R(0, 30)) })
  },
  bobsled({ rain }) {
    rain(140, 'flake', ['#FFFFFF', '#cfe8ff'], { vy: 1.6, vyr: 2.4, r: 6, rr: 10, sw: 1.2, spread: 1.6, spin: 0.02 })
    rain(30, 'star5', ['#ffd23f'], { vy: 1.5, vyr: 2, r: 10, rr: 8, sw: 0.8, spread: 1.4, spin: 0.08, delay: 200 })
  },
  jamaicabob({ rain }) {
    rain(100, 'flake', ['#FFFFFF', '#e3f2fd'], { vy: 1.6, vyr: 2.4, r: 6, rr: 10, sw: 1.2, spread: 1.6, spin: 0.02 })
    rain(80, 'c', ['#009b3a', '#fed100', '#1b1b1b'], { vy: 2, vyr: 3, r: 8, rr: 6, sw: 1, spread: 1.5, delay: 100 })
  },
  rollercoaster({ rain }) {
    rain(100, 'c', ['#c62828', '#ffd23f', '#1e88e5', '#FFFFFF'], { vy: 2.4, vyr: 3, r: 8, rr: 6, sw: 1.4, spread: 1.6 })
    rain(30, 'star5', ['#ffd23f'], { vy: 1.5, vyr: 2, r: 10, rr: 8, sw: 0.8, spread: 1.4, spin: 0.08, delay: 200 })
  },
  cassette({ rise, rain }) {
    rise(70, 'note', ['#FFFFFF', '#ffe14d', '#ff6ec7', '#5ce1e6'], { vy: 2, vyr: 2.5, r: 16, rr: 14, sw: 1, delay: 150 })
    rain(40, 'star5', ['#ffe14d', '#5ce1e6'], { vy: 1.5, vyr: 2, r: 8, rr: 8, sw: 0.8, spread: 1.4, spin: 0.08, delay: 200 })
  },
  videostore({ rain }) {
    rain(60, 'star5', ['#ffd23f', '#FFFFFF'], { vy: 1.5, vyr: 2, r: 10, rr: 10, sw: 0.8, spread: 1.5, spin: 0.08, delay: 150 })
    rain(80, 'c', ['#c62828', '#ffd23f', '#FFFFFF'], { vy: 2, vyr: 3, r: 7, rr: 6, sw: 1, spread: 1.4, delay: 100 })
  },
  slushie({ rain, rise }) {
    rain(100, 'flake', ['#FFFFFF', '#b3f0ff'], { vy: 1.4, vyr: 2, r: 6, rr: 10, sw: 1.2, spread: 1.6, spin: 0.02 })
    rise(50, 'bubble', ['#ff6b9d', '#64b5f6', '#FFFFFF'], { vy: 1.5, vyr: 2, r: 8, rr: 14, sw: 1.2, delay: 150 })
  },
  love({ rain, rise }) {
    rise(100, 'heart', ['#e91e63', '#ff4f9a', '#FFFFFF', '#c2185b'], { vy: 1.6, vyr: 2.6, r: 12, rr: 16, sw: 1.2, delay: 150 })
    rain(40, 'heart', ['#ff8ab8', '#FFFFFF'], { vy: 1.2, vyr: 1.6, r: 8, rr: 8, sw: 1.2, spread: 1.4, spin: 0.04, delay: 300 })
  },
  sideeye({ rain }) {
    rain(50, 'star5', ['#3e2723', '#FFFFFF', '#ff9800'], { vy: 1.5, vyr: 2, r: 10, rr: 10, sw: 0.8, spread: 1.5, spin: 0.08, delay: 150 })
  },
}
