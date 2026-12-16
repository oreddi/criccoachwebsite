/* eslint-disable @next/next/no-img-element -- plain images keep the design's exact sizing and fades */
import type { CSSProperties } from 'react';
import PageMotion from '@/components/PageMotion';

const MOMENTS = ['Stance', 'Head at stance', 'Trigger', 'Backlift', 'Footwork', 'Contact', 'Follow-through', 'Balance'];
const CHECKPOINTS = ['Stance 2.0s', 'Trigger 4.4s', 'Backlift 5.9s', 'Footwork 6.2s', 'Contact 6.7s', 'Follow-through 7.4s', 'Balance 7.9s'];
const FRAMES: [string, string][] = [
  ['stance', 'Stance'], ['trigger', 'Trigger'], ['backlift', 'Backlift'], ['footwork', 'Footwork'],
  ['contact', 'Contact'], ['follow', 'Follow-through'], ['balance', 'Balance'],
];
const STEPS = [
  { h: 'Film one ball.', p: 'Phone on a stand, one ball, one shot. The app finds each checkpoint and marks it on your video.', img: 'screen-shot', alt: 'Your shot, with checkpoints marked on the timeline' },
  { h: 'See what went well.', p: 'Each checkpoint it can see clearly gets a photo from your video, a score from 1 to 5 and a short note.', img: 'screen-technique', alt: 'Head at contact: 5/5, a clear strength' },
  { h: 'Work on one thing.', p: 'Your report shows what is going well and the one thing to work on next, in plain words.', img: 'screen-today', alt: 'Your report for today: going well, and the one thing to work on' },
  { h: 'Film again.', p: 'Each checkpoint is compared with your last video, so you see what got better.', img: 'screen-since', alt: 'Since your last video: 1 moment better' },
];
const WHO = [
  ['Young cricketers', 'Clear scores and one thing at a time, so every session has a point.'],
  ['Adult players', 'Practise on your own time and see whether the work is showing up in your shot.'],
  ['Parents', 'Players under 13 need a parent or guardian to set up their account. Notes are in plain words, not coaching jargon.'],
  ['Coaches', 'Your players’ shots come to you, ready to review on your own coach website.'],
];
const TIPS = [
  ['One ball, one shot', 'Start recording as the bowler starts to run in, and stop about 2 seconds after the shot.'],
  ['Hold your phone steady', 'Hold the phone sideways and keep it still (lean it on something or use a stand). Use normal video, not slow-motion.'],
  ['Get the right position', 'Put the phone at hip height, about 3 to 5 metres away, level with the batter and to one side. Behind the bowler or the wicketkeeper also works.'],
  ['Keep everything in view', 'Keep the full body and bat in view, head to toe, with room above for the backlift. The batter should fill at least a third of the screen height.'],
  ['Check the light', 'Keep the light behind the phone and only the batter in the picture. Use a bright ball.'],
];
const FAQ = [
  ['Do I need special equipment?', 'No. Your phone and something to lean it on are enough.'],
  ['How accurate are the scores?', 'The scores come from an automatic check of the video and are training guidance, not a coach’s judgement. Unclear checkpoints show ‘Not shown’.'],
  ['How does my coach see my shots?', 'Enter your coach’s code. Your coach uses the coach website and sends written or voice notes.'],
];

const w = (v: string) => ({ '--w': v }) as CSSProperties;

function Phone({ src, alt, className = '', style }: { src: string; alt: string; className?: string; style?: CSSProperties }) {
  return (
    <div className={`phone ${className}`.trim()} style={style}>
      <div className="scr"><img src={`/img/${src}.jpg`} alt={alt} /></div>
    </div>
  );
}

function Store() {
  return <span className="store"><small>Coming soon to the</small>App Store</span>;
}

export default function Home() {
  return (
    <>
      <header><div className="wrap">
        <span className="logo">CricCoach<i></i></span>
        <a href="#how">How it works</a><a href="#coach">Coaches</a><a href="#filming">Filming</a><a href="#plans">Plans</a>
        <span className="soon">Coming soon</span>
      </div></header>

      <main>
        <section className="hero"><div className="wrap">
          <div>
            <h1><span><b>Bat better</b></span><span><b>than</b></span><span><b>yesterday<i className="dot">.</i></b></span></h1>
            <div className="intro rv">
              <p className="muted">Film a shot. CricCoach shows you what went well, the one thing to work on next, and how your batting changes over time.</p>
              <Store />
            </div>
          </div>
          <div className="heroPhone">
            <Phone src="screen-hero" alt="The CricCoach app: Your shot, contact with the ball seen on the bat" />
          </div>
        </div></section>

        <div className="ticker" aria-hidden="true"><div>
          {[...MOMENTS, ...MOMENTS].map((m, i) => <span key={i}>{m}</span>)}
        </div></div>

        <section className="pad" id="how"><div className="wrap">
          <p className="kicker rv">How it works</p>
          <div className="flow">
            <div>
              {STEPS.map((s, i) => (
                <div key={s.h} className={i === 0 ? 'step on' : 'step'}>
                  <div className="n">Step {i + 1}</div><h3>{s.h}</h3><p>{s.p}</p>
                  <Phone src={s.img} alt={s.alt} className="inl" />
                </div>
              ))}
            </div>
            <div className="side"><div className="sticky">
              <div className="phone" id="flowPhone"><div className="scr">
                {STEPS.map((s, i) => <img key={s.img} className={i === 0 ? undefined : 'off'} src={`/img/${s.img}.jpg`} alt={s.alt} />)}
              </div></div>
              <div className="chip" id="flowChip"><i></i>Your shot</div>
            </div></div>
          </div>
        </div></section>

        <section className="pad" id="video" style={{ background: 'var(--grey)' }}><div className="wrap">
          <div className="try">
            <div>
              <h2 className="rv" style={{ fontSize: 'clamp(42px,5.4vw,80px)' }}>Your video, every moment marked.</h2>
              <p className="lead rv">Play your shot back and every checkpoint is marked on the timeline. Tap a moment to jump straight to it.</p>
              <div className="cps rv" id="cps">
                {CHECKPOINTS.map((c, i) => <button key={c} type="button" className={i === 0 ? 'on' : undefined}>{c}</button>)}
              </div>
              <p className="small" style={{ marginTop: 22 }}>One real shot, played slowly. Notes taken from the app’s own words.</p>
            </div>
            <div className="phone tryPhone rv"><div className="scr vapp">
              <div className="vhead"><span className="back">←</span><div><b>Your shot</b><small>15 Dec, 3:54 pm</small></div></div>
              <div className="vtabs"><span className="on">Shot</span><span>Technique</span><span>Coach</span><span>Progress</span></div>
              <div className="vcard">
                <div className="vlabel"><i></i><span id="vlab">Stance · Good</span></div>
                <div className="vpic" id="pic">
                  {FRAMES.map(([f, alt], i) => <img key={f} className={i === 0 ? 'on' : undefined} src={`/img/cp-${f}.jpg`} alt={alt} />)}
                </div>
                <div className="vbar">
                  <button type="button" className="vplay" id="vplay" aria-label="Pause"><span></span></button>
                  <div className="vline" id="vline"><div className="vfill" id="vfill"></div><div className="vhead2" id="vknob"></div></div>
                </div>
                <div className="vchips" id="vchips"></div>
                <p className="vnote" id="vnote">A solid platform with soft knees and a balanced weight distribution.</p>
              </div>
            </div></div>
          </div>
        </div></section>

        <section className="band" id="band">
          <div className="wrap">
            <blockquote>Get to the ball <u>balanced</u>.</blockquote>
            <div className="src"><span><b>One thing, not ten.</b> Each video ends with a single next step.</span><span>The one thing in the app’s report, from one real shot.</span></div>
          </div>
        </section>

        <section className="pad"><div className="wrap two">
          <div>
            <h2 className="rv">Every shot is saved.</h2>
            <p className="lead rv">So your batting has a history, not just a score. See it session by session, this week or all time.</p>
            <div className="list rv">
              <div><b>Your score trend</b><span className="muted">Every session on one line.</span></div>
              <div><b>Your best checkpoint</b><span className="muted">The part of your batting you do best, picked out for you.</span></div>
              <div><b>Recent sessions</b><span className="muted">Every session kept, newest first, ready to open again.</span></div>
            </div>
          </div>
          <div className="chart rv" id="chart" style={{ display: 'grid', placeItems: 'center' }}>
            <Phone src="screen-progress" alt="The Progress screen" style={w('min(280px,64vw)')} />
          </div>
        </div></section>

        <section className="pad sec" id="who"><div className="wrap">
          <h2 className="rv">For everyone who bats<span className="dot">.</span></h2>
          <div className="tips who">
            {WHO.map(([b, p]) => <div key={b} className="rv"><b>{b}</b><p>{p}</p></div>)}
          </div>
          <div className="kit rv">
            <img src="/img/kit-helmet.jpg" alt="A navy batting helmet with orange padding" loading="lazy" />
            <img src="/img/kit-bat.jpg" alt="A cricket bat and a red ball on grass" loading="lazy" />
          </div>
        </div></section>

        <section className="coach" id="coach"><div className="wrap">
          <div>
            <h2 className="rv">Your coach sees what you see.</h2>
            <p className="lead rv">Connect using your coach’s code. They watch your shot frame by frame on the coach website and leave written or voice notes on the exact moment.</p>
          </div>
          <div style={{ position: 'relative', padding: '0 60px 60px 0' }}>
            <div className="browser"><div className="bbar"><i></i><i></i><i></i></div><img src="/img/coach-web.jpg" alt="The CricCoach coach website" /></div>
            <Phone src="screen-coach" alt="The player's Coach tab" style={{ position: 'absolute', right: 0, bottom: 0, ...w('min(170px,30vw)') }} />
          </div>
        </div></section>

        <section className="pad sec" id="filming"><div className="wrap">
          <h2 className="rv">Set up, then bat.</h2>
          <figure className="setup rv">
            <svg viewBox="0 0 720 340" role="img" aria-label="Seen from above: the phone goes beside the batter, level with them and to one side, or in line with the pitch, behind the batter or at the bowler's end">
              <defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#6B7280" /></marker></defs>
              <rect x="150" y="110" width="420" height="64" rx="3" fill="#F2F3F5" stroke="#C9CDD3" strokeWidth="1.5" />
              <line x1="190" y1="110" x2="190" y2="174" stroke="#C9CDD3" strokeWidth="1.5" /><line x1="530" y1="110" x2="530" y2="174" stroke="#C9CDD3" strokeWidth="1.5" />
              <g fill="#111418"><circle cx="168" cy="131" r="3.5" /><circle cx="168" cy="142" r="3.5" /><circle cx="168" cy="153" r="3.5" /><circle cx="552" cy="131" r="3.5" /><circle cx="552" cy="142" r="3.5" /><circle cx="552" cy="153" r="3.5" /></g>
              <circle cx="205" cy="142" r="12" fill="#111418" />
              <text x="205" y="94" className="t">Batter</text><text x="552" y="94" className="t">Bowler’s end</text>
              <path d="M205 258 L160 166 L250 166 Z" fill="rgba(232,145,58,.12)" stroke="#E8913A" strokeWidth="1.2" strokeDasharray="4 4" />
              <rect x="189" y="254" width="32" height="20" rx="4" fill="#E8913A" />
              <line x1="272" y1="168" x2="272" y2="262" stroke="#6B7280" strokeWidth="1.2" markerStart="url(#ar)" markerEnd="url(#ar)" />
              <text x="282" y="221" className="m" style={{ textAnchor: 'start' }}>3 to 5 m</text>
              <text x="205" y="302" className="b">Beside the batter</text>
              <text x="205" y="326" className="m">Level with the batter, to one side</text>
              <rect x="606" y="128" width="20" height="30" rx="4" fill="#E8913A" />
              <rect x="104" y="128" width="20" height="30" rx="4" fill="#fff" stroke="#E8913A" strokeWidth="2" />
              <text x="712" y="230" className="b" style={{ textAnchor: 'end' }}>In line with the pitch</text>
              <text x="712" y="254" className="m" style={{ textAnchor: 'end' }}>Behind the batter,</text>
              <text x="712" y="276" className="m" style={{ textAnchor: 'end' }}>or at the bowler’s end</text>
              <path d="M616 164 L616 206" stroke="#E8913A" strokeWidth="1.2" strokeDasharray="3 4" />
            </svg>
            <figcaption className="small">Seen from above. These are the two phone positions the app asks about after you film.</figcaption>
          </figure>
          <div className="tips">
            {TIPS.map(([b, p]) => <div key={b} className="rv"><b>{b}</b><p>{p}</p></div>)}
          </div>
        </div></section>

        <section className="pad sec" id="plans" style={{ paddingTop: 0 }}><div className="wrap">
          <h2 className="rv">Start free.</h2>
          <p className="lead rv">Every plan includes scores, checkpoint photos, tips and coach notes. Plans differ only in how many videos you can review each month.</p>
          <div className="plans">
            <div className="plan rv"><b>Free</b><div className="pr">$0</div>3 videos a month</div>
            <div className="plan hi rv"><span className="tag">Recommended</span><b>Basic</b><div className="pr">$4.99 <small>a month</small></div>10 videos a month</div>
            <div className="plan rv"><b>Pro</b><div className="pr">$9.99 <small>a month</small></div>30 videos a month</div>
          </div>
          <p className="small" style={{ marginTop: 18 }}>Paid plans are bought in the app, billed by Apple, renew monthly, and can be cancelled any time.</p>
          <div style={{ maxWidth: 860, marginTop: 100 }}>
            {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div></section>
      </main>

      <footer><div className="wrap">
        <h2>Better than yesterday<span className="dot">.</span></h2>
        <div className="row"><p>CricCoach is your batting companion, for players, parents and coaches.</p><Store /></div>
        <div className="legal"><span>App screens are from a test account. Kit photos: Manoj Poosam and Mahafuzur Rahman on Pexels. © 2026 Altrun Sports LLC. Apple and App Store are trademarks of Apple Inc.</span><span>Support · Privacy · Terms · info@altrunsports.com</span></div>
      </div></footer>

      <PageMotion />
    </>
  );
}
