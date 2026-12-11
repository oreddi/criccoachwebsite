import FilmingDiagram from '@/components/FilmingDiagram';
import Figure from '@/components/Figure';
import Logo from '@/components/Logo';
import Navbar from '@/components/Navbar';
import Reveal from '@/components/Reveal';
import { Browser, IPhone, SampleTag } from '@/components/devices';
import { AnalysisScreen, Batter, CoachNotesScreen, CoachWebScreen, Dots, ProgressScreen, RecordScreen } from '@/components/screens';
import { BILLING, FAQ, FILMING_TIPS, LINKS, MOMENTS, NAV, PLAN_INCLUDES, PLANS, STORE_CTA, TREND } from '@/content/site';

const APPLE = 'M14.6 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9C4 4.8 2.4 5.8 1.5 7.4c-1.9 3.2-.5 8 1.3 10.6.9 1.3 1.9 2.7 3.3 2.6 1.3-.1 1.8-.8 3.4-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.2-2.6 1-1.5 1.4-2.9 1.4-3-.1 0-2.9-1.1-2.9-4.4zM12 2.9c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z';

/** The store badge. The app is not live, so it is a label, not a link. */
function Store({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <span className={`store ${tone}`}>
      <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true"><path fill="currentColor" d={APPLE} /></svg>
      <span><small>Coming soon to the</small>App Store</span>
    </span>
  );
}

function Head({ eyebrow, title, text, center = true, dark = false }: { eyebrow?: string; title: string; text?: string; center?: boolean; dark?: boolean }) {
  return (
    <div className={`head${center ? ' center' : ''}${dark ? ' dark' : ''}`} data-reveal>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Check() {
  return <svg className="check" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor" opacity=".14" /><path d="M6 10.4l2.6 2.6L14 7.6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

/** A small score trend for the loop card. */
function Spark() {
  const x = (i: number) => 8 + (i * 204) / (TREND.length - 1);
  const y = (v: number) => 96 - (v - 1) * 24;
  const d = TREND.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  return (
    <svg className="spark" viewBox="0 0 220 110" aria-hidden="true">
      <path d={`${d}L${x(TREND.length - 1)} 104L8 104Z`} fill="#DDF0E5" />
      <path className="trendline" d={d} pathLength={1} fill="none" stroke="#0E7A4F" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(TREND.length - 1)} cy={y(TREND[TREND.length - 1])} r="6" fill="#0E7A4F" stroke="#fff" strokeWidth="3" />
    </svg>
  );
}

const WORK = MOMENTS.find(m => m.tone === 'work')!;

export default function Home() {
  return (
    <>
      <Reveal />
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />

      <main id="main">
        {/* Hero (still, no animation) */}
        <section className="panel hero" id="top">
          <div className="wrap pgrid">
            <div className="htext">
              <span className="eyebrow">Your batting companion</span>
              <h1>Bat better than yesterday.</h1>
              <p className="lede">Film a shot at the nets. CricCoach shows you what went well, the one thing to work on next, and how your batting changes over time. And your coach can watch and help.</p>
              <div className="ctas">
                <Store />
                <a className="textlink" href="#how">See how it helps <span aria-hidden="true">→</span></a>
              </div>
              <ul className="hchips">
                <li><Check />Feedback on your own shot</li>
                <li><Check />One thing to work on next</li>
                <li><Check />Your coach, connected</li>
              </ul>
            </div>
            <div className="hvisual">
              <div className="scene" aria-hidden="true">
                <span className="lamp" />
                <Batter className="hbatter" />
                <span className="chip"><span><small>Since your last video</small><b>+0.3</b></span><em>Sample</em></span>
              </div>
              <IPhone label="The CricCoach app showing a shot's results and the one thing to work on, with sample scores" width={260} className="hphone"><AnalysisScreen /></IPhone>
            </div>
          </div>
        </section>

        {/* How it helps: the improvement loop */}
        <section className="panel" id="how">
          <div className="wrap">
            <Head eyebrow="How it helps" title="A little better, every session." text="CricCoach fits around the practice you already do. Four simple steps, and then you go again." />
            <ol className="loop stagger" data-reveal>
              <li>
                <div className="lvis"><IPhone landscape width={210} label="The app filming a batting shot"><RecordScreen /></IPhone></div>
                <span className="lnum">1</span>
                <h3>Film your shot</h3>
                <p>Stand your iPhone up at the nets and film one ball, one shot. Or pick a video you already have.</p>
              </li>
              <li>
                <div className="lvis">
                  <div className="mini">
                    {[MOMENTS[0], MOMENTS[1], MOMENTS[5]].map(m => <div key={m.n} className="mirow"><b>{m.name}</b><Dots n={m.score!} tone={m.tone!} /></div>)}
                    <SampleTag />
                  </div>
                </div>
                <span className="lnum">2</span>
                <h3>See what went well</h3>
                <p>CricCoach checks your shot and scores each moment it can see clearly, so you know your strengths.</p>
              </li>
              <li>
                <div className="lvis">
                  <div className="workcard lwork"><small>What to work on</small><b>{WORK.name}</b><p>{WORK.tip}</p></div>
                </div>
                <span className="lnum">3</span>
                <h3>Work on one thing</h3>
                <p>You get one clear thing to practise next, with a photo of that moment from your own video.</p>
              </li>
              <li>
                <div className="lvis"><div className="mini spk"><span className="spkhead"><b>Your scores</b><SampleTag /></span><Spark /><span className="up">+0.3 since your last video</span></div></div>
                <span className="lnum">4</span>
                <h3>Film again, see the change</h3>
                <p>Every video joins your history, so you can see how your batting moves from one session to the next.</p>
              </li>
            </ol>
            <p className="note-sample center">All scores shown are sample data.</p>
          </div>
        </section>

        {/* Progress */}
        <section className="panel band" id="progress">
          <div className="wrap">
            <Head dark eyebrow="Your progress" title="See how far you’ve come." text="Every shot you film is saved. Your score trend, this week’s practice and how your latest shot compares with the one before, all in one place." />
            <div className="pstage" data-reveal>
              <span className="fchip f1"><small>Since your last video</small><b className="up">+0.3</b></span>
              <span className="fchip f2"><small>Today and this week</small><b>4 videos</b></span>
              <IPhone width={236} label="The progress screen with a sample score trend and recent sessions"><ProgressScreen /></IPhone>
              <span className="fchip f3"><small>Work on this</small><b>{WORK.name}</b></span>
              <span className="fchip f4"><small>Recent session</small><b>Cover drive · 3.8</b></span>
            </div>
            <p className="note-sample center light">Sample data</p>
          </div>
        </section>

        {/* Coach */}
        <section className="panel" id="coaches">
          <div className="wrap">
            <Head eyebrow="With your coach" title="Your coach sees what you see." text="Connect with your coach using their coach code. They watch your videos on the CricCoach coach website and send notes on the exact moment of your shot, so you know what to fix before your next session." />
            <div className="cwide" data-reveal>
              <div className="stagecard coachcard sendloop">
                <Browser label="The CricCoach coach website, with a player’s video playing and the coach writing a sample note on one moment"><CoachWebScreen /></Browser>
                <IPhone width={180} label="A player's phone showing a sample note from their coach" className="cphone"><CoachNotesScreen /></IPhone>
              </div>
            </div>
            <ul className="trio stagger" data-reveal>
              <li><span className="ticon">▶</span><b>Your coach watches your video</b><p>On the coach website, with every moment of the shot marked.</p></li>
              <li><span className="ticon">✎</span><b>Notes on the exact moment</b><p>Written or voice notes, or a tick to agree with the app&apos;s note where it is right.</p></li>
              <li><span className="ticon">●</span><b>You hear straight away</b><p>An alert when your shot is ready and when a coach note arrives.</p></li>
            </ul>
          </div>
        </section>

        {/* What it looks at: the eight moments, kept small */}
        <section className="panel tint" id="analysis">
          <div className="wrap">
            <Head eyebrow="What CricCoach looks at" title="Feedback on your own shot." text="CricCoach looks at eight moments of your shot, from your stance to your finish. Each one it can see clearly gets a photo from your video, a score from 1 to 5 and a short tip. If a moment is not clear, it says ‘Not shown’ instead of guessing." />
            <ol className="mstrip stagger" data-reveal>
              {MOMENTS.map(m => (
                <li key={m.n}>
                  <span className="mfig"><Figure pose={m.pose} lines={false} ground={false} /></span>
                  <small>{m.n}</small>
                  <b>{m.name}</b>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Filming guide */}
        <section className="panel" id="filming">
          <div className="wrap">
            <Head eyebrow="Filming tips" title="Set up your phone, then bat." text="Five simple tips for a video CricCoach can read well." />
            <div className="fdwrap" data-reveal><FilmingDiagram /></div>
            <ol className="tipgrid stagger" data-reveal>
              {FILMING_TIPS.map(([t, d], i) => (
                <li key={t}><span>{i + 1}</span><b>{t}</b><p>{d}</p></li>
              ))}
            </ol>
          </div>
        </section>

        {/* Pricing */}
        <section className="panel tint" id="pricing">
          <div className="wrap">
            <Head eyebrow="Plans" title="Start free. Film more when you’re ready." text="Every plan includes scores, moment photos, tips and coach notes. Plans differ only in how many videos you can review each month." />
            <div className="plans stagger" data-reveal>
              {PLANS.map(p => (
                <div key={p.name} className={p.recommended ? 'plan rec' : 'plan'}>
                  <div className="ptop"><h3>{p.name}</h3>{p.recommended && <span className="badge">Recommended</span>}</div>
                  <div className="price">{p.price}{p.per && <small>{p.per}</small>}</div>
                  <p className="vids">{p.videos}</p>
                  <ul>{PLAN_INCLUDES.map(x => <li key={x}><Check />{x}</li>)}</ul>
                  <span className="plancta">{STORE_CTA}</span>
                </div>
              ))}
            </div>
            <p className="billing">{BILLING}</p>
          </div>
        </section>

        {/* FAQ */}
        <section className="panel" id="faq">
          <div className="wrap pgrid faqgrid">
            <div>
              <Head center={false} eyebrow="FAQ" title="Questions, answered." />
              <div className="askcard" data-reveal>
                <b>Something else?</b>
                <p>Email us at <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a> and we will help.</p>
              </div>
            </div>
            <div className="faq stagger" data-reveal>
              {FAQ.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}<span aria-hidden="true" /></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Get started */}
        <section className="closing">
          <div className="wrap">
            <div className="ccard" data-reveal>
              <div>
                <h2>Ready to bat better than yesterday?</h2>
                <p>Film your next net session and see where your batting goes from here.</p>
                <Store tone="light" />
              </div>
              <div className="cpeek" aria-hidden="true">
                <IPhone width={250} label="The progress screen in the app, with sample data"><ProgressScreen /></IPhone>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="foot">
        <div className="wrap footgrid">
          <div className="fbrand">
            <Logo tone="dark" />
            <p>Better than yesterday, one shot at a time.</p>
          </div>
          <nav aria-label="Product">
            <b>Product</b>
            {NAV.map(n => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
          <nav aria-label="Help and legal">
            <b>Help</b>
            <a href={LINKS.support}>Support</a>
            <a href={LINKS.privacy}>Privacy</a>
            <a href={LINKS.terms}>Terms</a>
            <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          </nav>
        </div>
        <div className="wrap fbase">
          <p>© 2026 Altrun Sports LLC. Apple and App Store are trademarks of Apple Inc.</p>
          <p>{STORE_CTA}</p>
        </div>
      </footer>
    </>
  );
}
