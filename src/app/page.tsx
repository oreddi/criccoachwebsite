import FilmingDiagram from '@/components/FilmingDiagram';
import Logo from '@/components/Logo';
import MomentStudio from '@/components/MomentStudio';
import Navbar from '@/components/Navbar';
import Reveal from '@/components/Reveal';
import { Browser, IPhone } from '@/components/devices';
import { AnalysisScreen, Batter, CoachNotesScreen, CoachWebScreen, Dots, MomentScreen, ProgressScreen, RecordScreen } from '@/components/screens';
import { BILLING, FAQ, FILMING_TIPS, LINKS, MOMENTS, NAV, PLAN_INCLUDES, PLANS, STORE_CTA } from '@/content/site';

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

function Head({ eyebrow, title, text, center = false, dark = false }: { eyebrow?: string; title: string; text?: string; center?: boolean; dark?: boolean }) {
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

/** One full-screen section: a picture card on one side, the words on the other. flip puts the picture on the right. */
function Panel({ id, tint, flip, wide, visual, children }: { id: string; tint?: boolean; flip?: boolean; wide?: boolean; visual: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className={tint ? 'panel tint' : 'panel'} id={id}>
      <div className={`wrap pgrid${flip ? ' flip' : ''}${wide ? ' wide' : ''}`}>
        <div className="pvisual" data-reveal>{visual}</div>
        <div className="ptext">{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Reveal />
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />

      <main id="main">
        {/* Hero */}
        <section className="panel hero" id="top">
          <div className="wrap pgrid">
            <div className="htext">
              <h1>Every moment of your shot, scored.</h1>
              <p className="lede">Film one batting shot on your iPhone. CricCoach breaks it into eight key moments, shows you what went well and what to work on.</p>
              <div className="ctas">
                <Store />
                <a className="textlink" href="#how">See how it works <span aria-hidden="true">→</span></a>
              </div>
              <ul className="facts">
                <li><b>1</b>video of one shot</li>
                <li><b>8</b>key moments</li>
                <li><b>1–5</b>score for each moment</li>
              </ul>
            </div>
            <div className="hvisual">
              <div className="scene" aria-hidden="true">
                <span className="lamp" />
                <Batter className="hbatter" />
                <span className="chip"><b>Stance</b><Dots n={4} tone="good" /><em>Sample</em></span>
                <ol className="ticks">
                  {MOMENTS.map(m => <li key={m.n} className={m.n === 1 ? 'on' : ''}><i />{m.n}</li>)}
                </ol>
              </div>
              <IPhone label="The CricCoach app showing a shot broken into eight moments, with sample scores" width={290} className="hphone"><AnalysisScreen /></IPhone>
            </div>
          </div>
        </section>

        {/* How it works */}
        <Panel id="how" visual={
          <div className="stagecard"><IPhone landscape width={500} label="Recording a batting shot in CricCoach, with the phone held sideways"><RecordScreen /></IPhone></div>
        }>
          <Head eyebrow="How it works" title="Film one shot, get your results." text="Getting started is simple." />
          <ol className="steps" data-reveal>
            <li><span>01</span><div><b>Record Swing</b><p>Film one batting shot using your iPhone.</p></div></li>
            <li><span>02</span><div><b>Or upload from Gallery</b><p>Choose a batting video already saved on your phone.</p></div></li>
            <li><span>03</span><div><b>Review your shot</b><p>See your eight moments, scores, photos and tips.</p></div></li>
          </ol>
        </Panel>

        {/* Batting analysis: the eight moments, one phone */}
        <section className="panel tint" id="analysis">
          <div className="wrap">
            <MomentStudio>
              <Head eyebrow="Batting analysis" title="Your shot, moment by moment." text="CricCoach looks at eight key moments of your shot. Tap one to see what the app shows you." />
            </MomentStudio>
          </div>
        </section>

        {/* Progress */}
        <Panel id="progress" visual={
          <><div className="stagecard"><IPhone width={280} label="The progress screen with a sample score trend and recent sessions"><ProgressScreen /></IPhone></div><p className="note-sample center">Sample data</p></>
        }>
          <Head eyebrow="Your journey" title="See how your batting changes over time." text="Every video adds to your history, giving you a way to look back at your sessions and see how your scores change." />
          <ul className="features" data-reveal>
            <li><span className="fi f-trend" aria-hidden="true" /><b>Score trend</b><p>Your scores across every video you film.</p></li>
            <li><span className="fi f-week" aria-hidden="true" /><b>Today and this week</b><p>What you filmed in today&apos;s and this week&apos;s practice.</p></li>
            <li><span className="fi f-last" aria-hidden="true" /><b>Since your last video</b><p>How your latest shot compares with the one before.</p></li>
            <li><span className="fi f-list" aria-hidden="true" /><b>Recent sessions</b><p>Go back to any session and its moments.</p></li>
          </ul>
        </Panel>

        {/* Coach connection */}
        <Panel id="coaches" tint flip wide visual={
          <div className="stagecard coachcard">
            <Browser label="The CricCoach coach website, with a coach writing a sample note on one moment"><CoachWebScreen /></Browser>
            <IPhone width={190} label="A player's phone showing a sample note from their coach" className="cphone"><CoachNotesScreen /></IPhone>
          </div>
        }>
          <Head eyebrow="Better together" title="Your coach. Your shots. One shared view." text="Connect with your coach using their coach code. They can review your videos on the CricCoach coach website and send feedback on the exact moment of your shot." />
          <div className="rolelist" data-reveal>
            <div>
              <h3>For players</h3>
              <ul>
                <li><Check />Enter your coach&apos;s code</li>
                <li><Check />Share your videos with your connected coach</li>
                <li><Check />Receive written or voice notes</li>
                <li><Check />Get an alert when your shot is ready</li>
                <li><Check />Get an alert when a coach note arrives</li>
              </ul>
            </div>
            <div>
              <h3>For coaches</h3>
              <ul>
                <li><Check />View connected players&apos; videos on the coach website</li>
                <li><Check />Review the batting moments</li>
                <li><Check />Send written or voice notes on the exact moment</li>
                <li><Check />Agree with the app&apos;s note where it is right</li>
              </ul>
            </div>
          </div>
        </Panel>

        {/* Filming guide */}
        <Panel id="filming" wide visual={<div className="fdwrap"><FilmingDiagram /></div>}>
          <Head eyebrow="Getting the video right" title="A better video helps CricCoach see more." text="Follow these five simple tips when recording your batting shot." />
          <ol className="tips" data-reveal>
            {FILMING_TIPS.map(([t, d], i) => (
              <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><div><b>{t}</b><p>{d}</p></div></li>
            ))}
          </ol>
        </Panel>

        {/* Pricing */}
        <section className="panel tint" id="pricing">
          <div className="wrap">
            <Head center eyebrow="Plans" title="Choose how many shots you want to review." text="Start with the free plan or choose a monthly plan that fits your practice." />
            <div className="plans" data-reveal>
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
              <Head eyebrow="FAQ" title="Good questions. Clear answers." />
              <div className="askcard" data-reveal>
                <b>Something else?</b>
                <p>Email us at <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a> and we will help.</p>
              </div>
            </div>
            <div className="faq" data-reveal>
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
                <h2>Ready for your next net session?</h2>
                <p>Film one shot. See your eight moments, your scores and what to work on next.</p>
                <Store tone="light" />
              </div>
              <div className="cpeek" aria-hidden="true">
                <IPhone width={280} label="The Footwork moment in the app, with a sample score"><MomentScreen m={MOMENTS[4]} /></IPhone>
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
            <p>Your shot, moment by moment.</p>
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
