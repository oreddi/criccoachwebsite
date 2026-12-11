/* App screens drawn in HTML, using the app's own wording and colours.
   Every number on them is sample data; the page says so next to each phone.
   Swap a screen for a real screenshot by passing an <img> as the Phone's child. */

type P = [number, number];
type Pose = { head: P; sh: P; hip: P; fk: P; ff: P; bk: P; bf: P; el: P; hd: P; bt: P };

const POSES: Record<string, Pose> = {
  stance: { head: [50, 20], sh: [50, 31], hip: [50, 55], fk: [57, 72], ff: [60, 90], bk: [44, 72], bf: [42, 90], el: [56, 44], hd: [58, 54], bt: [61, 84] },
  backlift: { head: [49, 20], sh: [49, 31], hip: [50, 55], fk: [57, 72], ff: [60, 90], bk: [44, 72], bf: [42, 90], el: [42, 39], hd: [40, 30], bt: [29, 12] },
  footwork: { head: [58, 22], sh: [56, 32], hip: [50, 55], fk: [64, 70], ff: [73, 90], bk: [42, 72], bf: [35, 90], el: [50, 41], hd: [45, 34], bt: [35, 15] },
  contact: { head: [61, 24], sh: [57, 33], hip: [50, 56], fk: [64, 71], ff: [73, 90], bk: [42, 73], bf: [35, 90], el: [63, 41], hd: [64, 55], bt: [75, 86] },
  follow: { head: [58, 22], sh: [54, 32], hip: [50, 55], fk: [62, 71], ff: [70, 90], bk: [44, 73], bf: [40, 90], el: [63, 29], hd: [60, 19], bt: [43, 5] },
};

/** A frame of the shot with body lines drawn on it, like the app's moment photos. */
export function PoseFrame({ pose, big = false }: { pose: keyof typeof POSES; big?: boolean }) {
  const p = POSES[pose];
  const seg = (a: P, b: P) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;
  const body = [seg(p.sh, p.hip), seg(p.hip, p.fk), seg(p.fk, p.ff), seg(p.hip, p.bk), seg(p.bk, p.bf), seg(p.sh, p.el), seg(p.el, p.hd)].join('');
  const dots = [p.sh, p.hip, p.fk, p.ff, p.bk, p.bf, p.el, p.hd];
  return (
    <svg className={big ? 'frame big' : 'frame'} viewBox={big ? '-42 0 184 100' : '0 0 100 100'} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect x="-60" width="220" height="100" fill="#10291F" />
      <rect x="-60" y="86" width="220" height="14" fill="#0F3B2C" />
      <rect x="30" y="88" width="40" height="12" fill="#B79A62" opacity=".35" />
      {big && <circle cx="128" cy="12" r="5" fill="#FFE7B8" opacity=".5" />}
      <path d={seg(p.hd, p.bt)} stroke="#F4EEDF" strokeWidth={big ? 3 : 4.5} strokeLinecap="round" />
      <path d={body} stroke="#9FE3BC" strokeWidth={big ? 2 : 3.2} strokeLinecap="round" fill="none" />
      <circle cx={p.head[0]} cy={p.head[1]} r={big ? 6 : 7} fill="none" stroke="#9FE3BC" strokeWidth={big ? 2 : 3.2} />
      {dots.map((d, i) => <circle key={i} cx={d[0]} cy={d[1]} r={big ? 1.8 : 2.6} fill="#F4EEDF" />)}
    </svg>
  );
}

function Dots({ n, tone }: { n: number; tone: 'good' | 'okay' | 'work' }) {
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
        <div className="shot"><PoseFrame pose="contact" big /><span className="tag">Contact</span></div>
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

const MOMENTS: { name: string; word: string; n?: number; tone?: 'good' | 'okay' | 'work'; pose?: keyof typeof POSES; reason?: string }[] = [
  { name: 'Stance', word: 'Good', n: 4, tone: 'good', pose: 'stance' },
  { name: 'Head position', word: 'Good', n: 4, tone: 'good', pose: 'stance' },
  { name: 'Trigger', word: 'Not shown', reason: 'The video starts after this moment.' },
  { name: 'Backlift', word: 'Okay', n: 3, tone: 'okay', pose: 'backlift' },
  { name: 'Footwork', word: 'Work on this', n: 2, tone: 'work', pose: 'footwork' },
  { name: 'Contact', word: 'Good', n: 4, tone: 'good', pose: 'contact' },
  { name: 'Follow-through', word: 'Good', n: 4, tone: 'good', pose: 'follow' },
  { name: 'Balance', word: 'Okay', n: 3, tone: 'okay', pose: 'follow' },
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
              <span className="thumb">{m.pose && <PoseFrame pose={m.pose} />}</span>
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
          <span className="thumb"><PoseFrame pose="contact" /></span>
          <div>
            <small>Contact · From your coach</small>
            <p>Good head position. Now get that front elbow higher at contact.</p>
            <span className="agree">✓ Your coach agrees with the app</span>
          </div>
        </div>
        <div className="note">
          <span className="thumb"><PoseFrame pose="footwork" /></span>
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
