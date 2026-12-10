import ExperienceLoader from '@/components/ExperienceLoader';
import { MOM } from '@/lib/shot';

const APPLE = 'M14.6 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9C4 4.8 2.4 5.8 1.5 7.4c-1.9 3.2-.5 8 1.3 10.6.9 1.3 1.9 2.7 3.3 2.6 1.3-.1 1.8-.8 3.4-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.2-2.6 1-1.5 1.4-2.9 1.4-3-.1 0-2.9-1.1-2.9-4.4zM12 2.9c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z';
const CHAPTERS = ['The shot', 'Moments', 'Scores', 'Progress', 'Coach', 'Plans', 'How it works', 'Questions'];
let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const WAVE = Array.from({ length: 40 }, () => 5 + Math.round(rnd() * 20));
const FAQ: [string, string][] = [
  ['How accurate are the scores?', "Scores come from an automatic check of your video and are meant as training guidance, not a coach's judgement. They work best with a steady phone, the whole batter in view and one shot per video."],
  ['Who is CricCoach for?', 'Cricketers of all ages, from juniors to adults. Players under 13 need a parent or guardian to set up the account.'],
  ['Can I film more than one shot in a video?', 'Film one shot per video. A clip with several shots gives a less reliable result.'],
  ['What happens to my videos?', 'They are used to check your batting and are shown to you and the coach you connect to. You can delete your account and its data from the Profile screen.'],
  ['How do I cancel a plan?', 'In the app, open Profile, tap Subscription, then tap Manage subscription at the bottom of the Plans screen. It opens your Apple subscriptions page, where you can cancel. Cancel at least 24 hours before the plan renews to avoid the next charge. Deleting your CricCoach account does not cancel the plan.'],
];

function Logo() {
  return <svg width="28" height="28" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="13" fill="#c8102e" /><path d="M8 5.5c3.5 5 3.5 14 0 19M22 5.5c-3.5 5-3.5 14 0 19" stroke="#f3efe2" strokeWidth="1.6" fill="none" strokeDasharray="2 2" /></svg>;
}
function StoreButton({ href }: { href: string }) {
  return <a className="btn main" href={href}><svg width="17" height="19" viewBox="0 0 18 20" aria-hidden="true"><path fill="currentColor" d={APPLE} /></svg>Coming soon to the App Store</a>;
}

export default function Home() {
  return (
    <>
      <ExperienceLoader />

      <nav className="top" aria-label="Main">
        <a className="logo" href="#c0"><Logo />CricCoach</a>
        <a className="l" href="#c1">Moments</a>
        <a className="l" href="#c3">Progress</a>
        <a className="l" href="#c4">Coaches</a>
        <a className="l" href="#c5">Plans</a>
        <a className="btn main slim" href="#c5">Coming soon</a>
      </nav>

      <nav className="idx" id="idx" aria-label="Chapters">
        {CHAPTERS.map((c, i) => <a key={c} href={`#c${i}`}><span>{String(i + 1).padStart(2, '0')} {c}</span><i /></a>)}
      </nav>

      <main id="story">
        <section className="ch hero" id="c0" style={{ height: '150svh' }}>
          <div className="stick"><div className="heroText">
            <h1>Every moment of your shot, scored.</h1>
            <p className="sub">Film one batting shot on your phone. CricCoach finds the key moments, draws body lines on each, scores them from 1 to 5 and tells you what to work on next.</p>
            <div className="ctas"><StoreButton href="#c5" /><a className="btn ghost" href="#c1">See a shot broken down</a></div>
            <p className="cue"><i />Scroll to move the camera. Drag sideways to look around.</p>
          </div></div>
        </section>

        <section className="ch" id="c1" style={{ height: '420svh' }}>
          <div className="stick"><div className="panel">
            <span className="num">02 · Moments</span>
            <div className="mom"><b id="mName">Stance</b><em id="mNo">1 of 8</em></div>
            <p id="mDesc">{MOM[0][5]}</p>
            <ul className="mlist" id="mList">{MOM.map(m => <li key={m[0]}>{m[0]}</li>)}</ul>
            <p className="small">Keep scrolling to play the shot frame by frame. Sample scores.</p>
          </div></div>
        </section>

        <section className="ch r" id="c2" style={{ height: '200svh' }}>
          <div className="stick"><div className="panel">
            <span className="num">03 · Scores</span>
            <h2>A tip for every moment</h2>
            <p>Each moment gets a score from 1 to 5, a photo with body lines drawn on it, and a short tip. Moments your video does not show are marked &quot;Not shown&quot;, never guessed.</p>
            <div className="next"><b>Work on next: Footwork, 2 / 5</b>Step your front foot closer to the line of the ball so your head stays over it.</div>
            <p className="small">Sample result, for illustration.</p>
          </div></div>
        </section>

        <section className="ch" id="c3" style={{ height: '200svh' }}>
          <div className="stick"><div className="panel">
            <span className="num">04 · Progress</span>
            <h2>Watch your scores climb</h2>
            <p>Every video adds to your history. See today&apos;s session, this week, and how each moment moves over time.</p>
            <div className="stat"><div><b>2.6 → 3.8</b><span>average score</span></div><div><b>8 weeks</b><span>of training</span></div></div>
            <p className="small">Sample data, for illustration.</p>
          </div></div>
        </section>

        <section className="ch r" id="c4" style={{ height: '170svh' }}>
          <div className="stick"><div className="panel">
            <span className="num">05 · Coach</span>
            <h2>Train with your coach</h2>
            <p>Type your coach&apos;s code in the app. Your coach sees your videos on the coach website and sends written or voice notes on the exact shot.</p>
            <div className="bub"><b>Coach note</b>Good head position. Now get that front elbow higher at contact.</div>
            <div className="bub"><b>Voice note, 0:24</b><div className="wave">{WAVE.map((h, i) => <span key={i} style={{ height: h }} />)}</div></div>
          </div></div>
        </section>

        <section className="ch" id="c5" style={{ height: '170svh' }}>
          <div className="stick"><div className="plwrap">
            <div className="panel wide">
              <span className="num">06 · Plans</span>
              <h2>Start free, upgrade when you train more</h2>
              <p>Every plan includes scores, moment photos, tips and coach notes. Basic and Pro renew monthly through your Apple ID, and you can cancel any time.</p>
            </div>
            <div className="plans">
              <div className="plan"><h3>Free</h3><div className="pr">$0</div><p>3 videos a month</p></div>
              <div className="plan pick"><h3>Basic</h3><div className="pr">$4.99 <small>/ month</small></div><p>10 videos a month</p></div>
              <div className="plan"><h3>Pro</h3><div className="pr">$9.99 <small>/ month</small></div><p>30 videos a month</p></div>
            </div>
          </div></div>
        </section>

        <section className="ch flow" id="c6">
          <div className="wrap">
            <div className="panel wide">
              <span className="num">07 · How it works</span>
              <h2>Three steps, about a minute</h2>
              <p>No sensors, no special camera. Your phone, one shot, and a clear answer on what to practise next.</p>
            </div>
            <div className="steps">
              <div className="panel step"><span className="num">Step 1</span><h3>Film one shot</h3><p>Hold the phone steady with the whole batter in view, head to feet. Side-on or front-on, you tell the app which.</p></div>
              <div className="panel step"><span className="num">Step 2</span><h3>CricCoach checks it</h3><p>Stance, head, trigger, backlift, footwork, contact, follow-through and balance, each scored with a photo and body lines.</p></div>
              <div className="panel step"><span className="num">Step 3</span><h3>Work on one thing</h3><p>Short tips written for your shot, and progress over time so you see your scores move week by week.</p></div>
            </div>
          </div>
        </section>

        <section className="ch flow" id="c7">
          <div className="wrap faq">
            <div className="panel"><span className="num">08 · Questions</span><h2>Questions</h2><p>Something else? Write to info@altrunsports.com.</p></div>
            <div className="panel qs">
              {FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </div>
          <div className="wrap endcta">
            <div className="panel wide endp"><h2>Your next net session, measured.</h2><StoreButton href="#c0" /></div>
          </div>
        </section>

        <footer className="foot">
          <div className="wrap">
            <span>© 2026 Altrun Sports LLC</span>
            <span>info@altrunsports.com</span>
            <nav aria-label="Legal">
              <a href="https://admin-panel-criccoach.vercel.app/terms">Terms of use</a>
              <a href="https://admin-panel-criccoach.vercel.app/privacy">Privacy policy</a>
              <a href="https://admin-panel-criccoach.vercel.app/support">Support</a>
            </nav>
          </div>
        </footer>
      </main>
    </>
  );
}
