/* App screens drawn in HTML, using the app's own wording and colours.
   Every number on them is sample data; the page says so next to each phone.
   Swap a screen for a real screenshot by passing an <img> as the Phone's child. */

/* Joints of the batter in public/batter.png (384 x 635), as fractions of the picture. */
const J = {
  head: [.319, .101], neck: [.371, .203], sh: [.475, .251], el: [.444, .401], hd: [.378, .543],
  hip: [.768, .457], fk: [.501, .614], fa: [.507, .937], bk: [.781, .693], ba: [.802, .937], bt: [.26, .969],
} as const;
const BONES: [keyof typeof J, keyof typeof J][] = [['neck', 'sh'], ['sh', 'el'], ['el', 'hd'], ['sh', 'hip'], ['hip', 'fk'], ['fk', 'fa'], ['hip', 'bk'], ['bk', 'ba']];

/** A frame of the shot with body lines drawn on the batter, like the app's moment photos. */
export function PoseFrame({ big = false }: { big?: boolean }) {
  const x = (k: keyof typeof J) => J[k][0] * 384, y = (k: keyof typeof J) => J[k][1] * 635;
  const w = big ? 7 : 16;
  return (
    <span className={big ? 'frame big' : 'frame'} aria-hidden="true">
      <span className="fig">
        <span className="sil" />
        <svg viewBox="0 0 384 635">
          <line x1={x('hd')} y1={y('hd')} x2={x('bt')} y2={y('bt')} stroke="#FFE7B8" strokeWidth={w} strokeLinecap="round" />
          {BONES.map(([a, b]) => <line key={a + b} x1={x(a)} y1={y(a)} x2={x(b)} y2={y(b)} stroke="#5BE39A" strokeWidth={w} strokeLinecap="round" />)}
          <circle cx={x('head')} cy={y('head')} r="30" fill="none" stroke="#5BE39A" strokeWidth={w} />
          {big && (Object.keys(J) as (keyof typeof J)[]).filter(k => k !== 'head' && k !== 'bt').map(k => <circle key={k} cx={x(k)} cy={y(k)} r="9" fill="#fff" />)}
        </svg>
      </span>
    </span>
  );
}

export function Dots({ n, tone }: { n: number; tone: 'good' | 'okay' | 'work' }) {
  return <span className={`dots ${tone}`}>{[1, 2, 3, 4, 5].map(i => <i key={i} className={i <= n ? 'on' : ''} />)}</span>;
}

function Bar({ title }: { title: string }) {
  return (
    <div className="sbar">
      <span className="time">9:41</span>
      <b>{title}</b>
    </div>
  );
}

/** The result of one shot: the moment photo, the overall score and the one thing to work on. */
export function ResultScreen() {
  return (
    <div className="screen">
      <Bar title="Cover drive · Today" />
      <div className="sbody">
        <div className="shot"><PoseFrame big /><span className="tag">Stance</span></div>
        <div className="overall">
          <div><small>Your shot, moment by moment</small><b>3.4 <em>/ 5</em></b></div>
          <span className="chip up">+0.4 since your last video</span>
        </div>
        <div className="card work">
          <small>What to work on</small>
          <div className="row"><b>Footwork</b><Dots n={2} tone="work" /></div>
          <p>Step your front foot closer to the line of the ball so your head stays over it.</p>
        </div>
        <div className="card">
          <small>What went well</small>
          <div className="row"><b>Contact</b><Dots n={4} tone="good" /></div>
          <p>Head over the ball and a high front elbow.</p>
        </div>
      </div>
    </div>
  );
}

const MOMENTS: { name: string; word: string; n?: number; tone?: 'good' | 'okay' | 'work'; reason?: string }[] = [
  { name: 'Stance', word: 'Good', n: 4, tone: 'good' },
  { name: 'Head position', word: 'Good', n: 4, tone: 'good' },
  { name: 'Trigger', word: 'Not shown', reason: 'The video starts after this moment.' },
  { name: 'Backlift', word: 'Okay', n: 3, tone: 'okay' },
  { name: 'Footwork', word: 'Work on this', n: 2, tone: 'work' },
  { name: 'Contact', word: 'Good', n: 4, tone: 'good' },
  { name: 'Follow-through', word: 'Good', n: 4, tone: 'good' },
  { name: 'Balance', word: 'Okay', n: 3, tone: 'okay' },
];

/** Every moment of the shot, with its score, or the reason it was not judged. */
export function MomentsScreen() {
  return (
    <div className="screen">
      <Bar title="Technique" />
      <div className="sbody">
        <p className="lead">What went well and what to work on</p>
        <div className="list">
          {MOMENTS.map(m => (
            <div key={m.name} className={m.n ? 'mrow' : 'mrow muted'}>
              <span className="thumb">{m.n && <PoseFrame />}</span>
              <span className="mmain">
                <span className="mtop"><b>{m.name}</b><em className={m.tone ?? 'grey'}>{m.word}</em></span>
                {m.n ? <Dots n={m.n} tone={m.tone!} /> : <span className="reason">{m.reason}</span>}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const TREND = [2.6, 2.8, 2.7, 3.0, 3.1, 3.0, 3.4, 3.5, 3.8];

/** The score trend over the last weeks and the recent sessions. */
export function ProgressScreen() {
  const x = (i: number) => 8 + (i * 224) / (TREND.length - 1);
  const y = (v: number) => 104 - (v - 1) * 24;
  const line = TREND.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  return (
    <div className="screen">
      <Bar title="Progress" />
      <div className="sbody">
        <div className="card">
          <div className="row"><small>Score trend</small><span className="chip up">+1.2 in 8 weeks</span></div>
          <svg className="trend" viewBox="0 0 240 112" aria-hidden="true">
            {[1, 2, 3, 4, 5].map(v => <line key={v} x1="0" x2="240" y1={y(v)} y2={y(v)} stroke="#ECEEEC" />)}
            <path d={`${line}L${x(TREND.length - 1)} 104L8 104Z`} fill="#E7F3EC" />
            <path d={line} fill="none" stroke="#0E7A4F" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={x(TREND.length - 1)} cy={y(3.8)} r="4.5" fill="#0E7A4F" stroke="#fff" strokeWidth="2" />
          </svg>
        </div>
        <div className="tiles">
          <div className="card"><small>Today and this week</small><b className="big">4 shots</b></div>
          <div className="card"><small>Since your last video</small><b className="big up">+0.3</b></div>
        </div>
        <small className="cap">Recent sessions</small>
        <div className="list">
          {[['Cover drive', 'Today', 3.8], ['Straight drive', 'Tue', 3.5], ['Pull shot', 'Sun', 3.1]].map(([s, d, v]) => (
            <div key={s as string} className="srow">
              <span><b>{s}</b><em>{d}</em></span>
              <span className={(v as number) >= 3.5 ? 'pill good' : 'pill okay'}>{(v as number).toFixed(1)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Notes a coach left on the player's shot, a written one and a voice one. */
export function CoachScreen() {
  const wave = [6, 11, 16, 9, 14, 20, 12, 7, 15, 18, 10, 6, 13, 17, 9, 12, 19, 11, 7, 14, 16, 8, 12, 6];
  return (
    <div className="screen">
      <Bar title="Coach review" />
      <div className="sbody">
        <p className="lead">Notes from your coach</p>
        <p className="hint">Tap a note to see that moment on your shot</p>
        <div className="note">
          <span className="thumb"><PoseFrame /></span>
          <div>
            <small>Contact · From your coach</small>
            <p>Good head position. Now get that front elbow higher at contact.</p>
            <span className="agree">✓ Your coach agrees with the app</span>
          </div>
        </div>
        <div className="note">
          <span className="thumb"><PoseFrame /></span>
          <div>
            <small>Footwork · Voice note, 0:24</small>
            <div className="voice">
              <span className="play" aria-hidden="true" />
              <span className="wave">{wave.map((h, i) => <i key={i} style={{ height: h }} />)}</span>
            </div>
          </div>
        </div>
        <div className="note plain">
          <div>
            <small>Your coach</small>
            <p>Ten front-foot drives in the nets this week, then send me a new video.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** An iPhone-shaped frame. Put a screen component or a real screenshot inside. */
export function Phone({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <figure className="phone" role="img" aria-label={label}>
      <span className="island" />
      {children}
      <span className="homebar" />
    </figure>
  );
}
