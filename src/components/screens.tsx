/* The app's screens, recreated in HTML with the app's own wording. Every number on them is sample data,
   and every screen carries a "Sample" tag. */
import Figure from './Figure';
import { LogoMark } from './Logo';
import { SampleTag } from './devices';
import { COACH_NOTE, MOMENTS, SESSIONS, TREND, type Moment, type Tone } from '@/content/site';

/* Joints of the batter in public/batter.png (384 x 635), as fractions of the picture. */
const J = {
  head: [.319, .101], neck: [.371, .203], sh: [.475, .251], el: [.444, .401], hd: [.378, .543],
  hip: [.768, .457], fk: [.501, .614], fa: [.507, .937], bk: [.781, .693], ba: [.802, .937],
} as const;
type JK = keyof typeof J;
const BONES: [JK, JK][] = [['neck', 'sh'], ['sh', 'el'], ['el', 'hd'], ['sh', 'hip'], ['hip', 'fk'], ['fk', 'fa'], ['hip', 'bk'], ['bk', 'ba']];

/** The batter silhouette from the app, with body lines drawn over it. */
export function Batter({ className }: { className?: string }) {
  const x = (k: JK) => J[k][0] * 384, y = (k: JK) => J[k][1] * 635;
  return (
    <span className={className ? `batter ${className}` : 'batter'} aria-hidden="true">
      <span className="sil" />
      <svg viewBox="0 0 384 635">
        <g className="ov" stroke="#6EE7A8" strokeWidth="5" strokeLinecap="round">
          {BONES.map(([a, b]) => <line key={a + b} x1={x(a)} y1={y(a)} x2={x(b)} y2={y(b)} pathLength={1} />)}
        </g>
        <circle className="ovc" cx={x('head')} cy={y('head')} r="30" fill="none" stroke="#6EE7A8" strokeWidth="5" />
        {(Object.keys(J) as JK[]).filter(k => k !== 'head').map(k => <circle key={k} className="ovd" cx={x(k)} cy={y(k)} r="8" fill="#fff" />)}
      </svg>
    </span>
  );
}

export function Dots({ n, tone }: { n: number; tone: Tone }) {
  return <span className={`dots ${tone}`} aria-label={`${n} of 5`}>{[1, 2, 3, 4, 5].map(i => <i key={i} className={i <= n ? 'on' : ''} />)}</span>;
}

function Status() {
  return <div className="st" aria-hidden="true"><b>9:41</b><span><i /><i /><i /></span></div>;
}

function AppBar({ title, back }: { title?: string; back?: string }) {
  return (
    <div className="appbar">
      {back ? <span className="back">‹ {back}</span> : <span className="abrand"><LogoMark size={18} />CricCoach</span>}
      {title && <b>{title}</b>}
      <SampleTag />
    </div>
  );
}

/** A strip under the video with one tick per moment; `at` is the 1-based moment shown. */
export function Scrubber({ at }: { at: number }) {
  return (
    <div className="scrub" aria-hidden="true">
      <span className="track"><span className="fill" style={{ width: `${((at - 1) / 7) * 100}%` }} /></span>
      {MOMENTS.map(m => <i key={m.n} className={m.n === at ? 'now' : m.score ? '' : 'off'} style={{ left: `${((m.n - 1) / 7) * 100}%` }} />)}
    </div>
  );
}

/** Hero: the result of one shot, every moment at a glance and the one thing to work on. */
export function AnalysisScreen() {
  const work = MOMENTS.find(m => m.tone === 'work')!;
  return (
    <div className="scr">
      <Status />
      <AppBar />
      <div className="sbody">
        <h4 className="stitle">Your shot, moment by moment</h4>
        <div className="media"><Batter /><span className="mtag">Cover drive</span></div>
        <Scrubber at={6} />
        <div className="mlist">
          {MOMENTS.map(m => (
            <div key={m.n} className={m.score ? 'mrow' : 'mrow off'}>
              <span className="mn">{m.n}</span>
              <span className="mname">{m.name}</span>
              {m.score ? <Dots n={m.score} tone={m.tone!} /> : <em>Not shown</em>}
            </div>
          ))}
        </div>
        <div className="workcard">
          <small>What to work on</small>
          <b>{work.name}</b>
          <p>{work.tip}</p>
        </div>
      </div>
    </div>
  );
}

const FOCUS: Partial<Record<string, 'head' | 'feet' | 'hands'>> = { 'Head position': 'head', Footwork: 'feet', Backlift: 'hands', Contact: 'hands' };

/** One moment: its photo with body lines, its score, what the app saw and the tip. */
export function MomentScreen({ m }: { m: Moment }) {
  return (
    <div className="scr">
      <Status />
      <AppBar back={`Moment ${m.n} of 8`} />
      <div className="sbody">
        <div className="photo"><Figure pose={m.pose} focus={FOCUS[m.name]} /></div>
        <Scrubber at={m.n} />
        <div className="mhead">
          <b>{m.name}</b>
          <em className={m.tone ?? 'grey'}>{m.word}</em>
        </div>
        {m.score ? (
          <>
            <Dots n={m.score} tone={m.tone!} />
            <div className="block"><small>What we saw</small><p>{m.saw}</p></div>
            <div className={m.tone === 'work' ? 'block work' : 'block'}><small>{m.tone === 'work' ? 'What to work on' : 'Tip'}</small><p>{m.tip}</p></div>
          </>
        ) : (
          <div className="block grey"><small>Not shown</small><p>{m.reason} CricCoach does not guess a score for it.</p></div>
        )}
      </div>
    </div>
  );
}

/** Landscape camera view, as the app records: the batter framed head to toe. */
export function RecordScreen() {
  return (
    <div className="scr cam">
      <div className="viewfinder">
        <span className="frameguide"><Figure pose="stance" tone="dark" lines={false} ground={false} /></span>
        <span className="hint">Keep the whole body in the picture</span>
      </div>
      <div className="camside">
        <span className="recbtn" aria-hidden="true"><i /></span>
        <b>Record Swing</b>
      </div>
    </div>
  );
}

/** Picking a batting video that is already on the phone. */
export function GalleryScreen() {
  const poses = ['stance', 'contact', 'follow', 'footwork', 'backlift', 'balance', 'trigger', 'head', 'contact'] as const;
  return (
    <div className="scr">
      <Status />
      <div className="appbar"><span className="back">‹ Back</span><b>Upload from Gallery</b><SampleTag /></div>
      <div className="sbody">
        <div className="grid">
          {poses.map((p, i) => (
            <span key={i} className={i === 1 ? 'gtile sel' : 'gtile'}>
              <Figure pose={p} tone="dark" lines={false} ground={false} />
              <em>0:0{5 + (i % 4)}</em>
              {i === 1 && <i className="check" aria-hidden="true">✓</i>}
            </span>
          ))}
        </div>
        <span className="cta">Use this video</span>
      </div>
    </div>
  );
}

/** Progress over time: score trend, this week, since the last video and recent sessions. */
export function ProgressScreen() {
  const x = (i: number) => 6 + (i * 228) / (TREND.length - 1);
  const y = (v: number) => 92 - (v - 1) * 20;
  const line = TREND.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  return (
    <div className="scr">
      <Status />
      <AppBar title="Progress" />
      <div className="sbody">
        <div className="card">
          <small>Score trend</small>
          <svg className="trend" viewBox="0 0 240 100" aria-hidden="true">
            {[2, 3, 4].map(v => <line key={v} x1="0" x2="240" y1={y(v)} y2={y(v)} stroke="#ECEEEC" strokeDasharray="3 4" />)}
            <path d={`${line}L${x(TREND.length - 1)} 96L6 96Z`} fill="#E7F3EC" />
            <path className="trendline" d={line} pathLength={1} fill="none" stroke="#0E7A4F" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={x(TREND.length - 1)} cy={y(TREND[TREND.length - 1])} r="4.5" fill="#0E7A4F" stroke="#fff" strokeWidth="2" />
          </svg>
        </div>
        <div className="tiles">
          <div className="card"><small>Today and this week</small><b>4 videos</b></div>
          <div className="card"><small>Since your last video</small><b className="up">+0.3</b></div>
        </div>
        <small className="cap">Recent sessions</small>
        <div className="card list">
          {SESSIONS.map(([s, d, v]) => (
            <div key={s} className="srow"><span><b>{s}</b><em>{d}</em></span><span className={v >= 3.5 ? 'pill good' : 'pill okay'}>{v.toFixed(1)}</span></div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Notes a coach sent on the player's shot. */
export function CoachNotesScreen() {
  const wave = [5, 9, 13, 7, 11, 16, 10, 6, 12, 15, 8, 5, 11, 14, 7, 10, 15, 9, 6, 11];
  return (
    <div className="scr">
      <Status />
      <AppBar title="Coach review" />
      <div className="sbody">
        <h4 className="stitle">Notes from your coach</h4>
        <p className="shint">Tap a note to see that moment on your shot</p>
        <div className="note">
          <span className="nthumb"><Figure pose="head" focus="head" ground={false} /></span>
          <div>
            <small>Head position · From your coach</small>
            <p>{COACH_NOTE}</p>
          </div>
        </div>
        <div className="note">
          <span className="nthumb"><Figure pose="footwork" ground={false} /></span>
          <div>
            <small>Footwork · From your coach</small>
            <div className="voice"><span className="play" aria-hidden="true" /><span className="wave">{wave.map((h, i) => <i key={i} style={{ height: `${h / 10}em` }} />)}</span><em>0:24</em></div>
          </div>
        </div>
        <div className="note agree">
          <span className="tick" aria-hidden="true">✓</span>
          <div><small>Contact</small><p>Your coach agrees with the app&apos;s note.</p></div>
        </div>
      </div>
    </div>
  );
}

/** The coach website: a player's shot, the moments, and a note being written on one of them. */
export function CoachWebScreen() {
  return (
    <div className="web">
      <aside>
        <span className="abrand"><LogoMark size={18} />CricCoach <em>Coach</em></span>
        <small>Players</small>
        {['Player A', 'Player B', 'Player C'].map((p, i) => <span key={p} className={i === 0 ? 'pl on' : 'pl'}><i>{p.slice(-1)}</i>{p}</span>)}
      </aside>
      <div className="wmain">
        <div className="whead"><b>Player A · Cover drive</b><SampleTag /></div>
        <div className="wvideo"><Figure pose="head" focus="head" /></div>
        <div className="wmoments">
          {MOMENTS.map(m => <span key={m.n} className={m.n === 2 ? 'on' : m.score ? '' : 'off'}>{m.name}</span>)}
        </div>
        <div className="compose">
          <small>Note on Head position</small>
          <p>{COACH_NOTE}</p>
          <div className="cbtns"><span className="primary">Send note</span><span>Record voice note</span><span className="agreebtn">✓ Agree with the app&apos;s note</span></div>
        </div>
      </div>
    </div>
  );
}
