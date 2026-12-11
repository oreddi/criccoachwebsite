import FilmingDiagram from '@/components/FilmingDiagram';
import Logo from '@/components/Logo';
import MomentStudio from '@/components/MomentStudio';
import Navbar from '@/components/Navbar';
import Reveal from '@/components/Reveal';
import { Browser, IPhone } from '@/components/devices';
import { AnalysisScreen, Batter, CoachNotesScreen, CoachWebScreen, Dots, ProgressScreen, RecordScreen } from '@/components/screens';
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

export default function Home() {
  return (
    <>
      <Reveal />
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />

      <main id="main">
        {/* Hero */}
        <section className="hero" id="top">
          <div className="wrap heroin">
            <div className="htext">
              <h1>Every moment of your shot, scored.</h1>
              <p className="lede">Film one batting shot on your iPhone. CricCoach breaks it into eight key moments, shows you what went well and what to work on.</p>
              <div className="ctas">
                <Store tone="light" />
                <a className="textlink" href="#how">See how it works <span aria-hidden="true">→</span></a>
              </div>
              <p className="micro">One video. Eight moments. A clearer picture of your batting.</p>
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
        <section className="sec" id="how">
          <div className="wrap howsplit">
            <div className="howvis" data-reveal>
              <IPhone landscape width={520} label="Recording a batting shot in CricCoach, with the phone held sideways"><RecordScreen /></IPhone>
            </div>
            <div>
              <Head eyebrow="How it works" title="Film one shot, get your results." text="Getting started is simple." />
              <ol className="steps" data-reveal>
                <li><span>01</span><div><b>Record Swing</b><p>Film one batting shot using your iPhone.</p></div></li>
                <li><span>02</span><div><b>Or upload from Gallery</b><p>Choose a batting video already saved on your phone.</p></div></li>
                <li><span>03</span><div><b>Review your shot</b><p>See your eight moments, scores, photos and tips.</p></div></li>
              </ol>
            </div>
          </div>
        </section>

        {/* Batting analysis: the eight moments and what you get for each */}
        <section className="sec dark moments" id="analysis">
          <div className="wrap">
            <Head dark eyebrow="Batting analysis" title="Your shot, moment by moment." text="Every batting shot has a sequence of movements. CricCoach looks at eight key moments and shows you what went well and what to work on." />
            <div data-reveal><MomentStudio /></div>
          </div>
        </section>

        {/* Progress */}
        <section className="sec tint" id="progress">
          <div className="wrap split">
            <div>
              <Head eyebrow="Your journey" title="See how your batting changes over time." text="Every video adds to your history, giving you a way to look back at your sessions and see how your scores change." />
              <ul className="features" data-reveal>
                <li><span className="fi f-trend" aria-hidden="true" /><b>Score trend</b><p>Your scores across every video you film.</p></li>
                <li><span className="fi f-week" aria-hidden="true" /><b>Today and this week</b><p>What you filmed in today&apos;s and this week&apos;s practice.</p></li>
                <li><span className="fi f-last" aria-hidden="true" /><b>Since your last video</b><p>How your latest shot compares with the one before.</p></li>
                <li><span className="fi f-list" aria-hidden="true" /><b>Recent sessions</b><p>Go back to any session and its moments.</p></li>
              </ul>
            </div>
            <div className="pvis" data-reveal>
              <IPhone width={320} label="The progress screen with a sample score trend and recent sessions"><ProgressScreen /></IPhone>
              <p className="note-sample center">Sample data</p>
            </div>
          </div>
        </section>

        {/* Coach connection */}
        <section className="sec dark coach" id="coaches">
          <div className="wrap">
            <Head dark center eyebrow="Better together" title="Your coach. Your shots. One shared view." text="Connect with your coach using their coach code. They can review your videos on the CricCoach coach website and send feedback on the exact moment of your shot." />
            <div className="devices" data-reveal>
              <IPhone width={270} label="A player's phone showing a sample note from their coach" className="cphone"><CoachNotesScreen /></IPhone>
              <svg className="link" viewBox="0 0 120 40" aria-hidden="true"><path d="M2 20 C 40 0, 80 40, 118 20" pathLength={1} /></svg>
              <Browser label="The CricCoach coach website, with a coach writing a sample note on one moment"><CoachWebScreen /></Browser>
            </div>
            <div className="roles" data-reveal>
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
          </div>
        </section>

        {/* Filming guide */}
        <section className="sec" id="filming">
          <div className="wrap">
            <Head eyebrow="Getting the video right" title="A better video helps CricCoach see more." text="Follow these five simple tips when recording your batting shot." />
            <div className="filming" data-reveal>
              <div className="fdwrap"><FilmingDiagram /></div>
              <ol className="tips">
                {FILMING_TIPS.map(([t, d], i) => (
                  <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><div><b>{t}</b><p>{d}</p></div></li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="sec tint" id="pricing">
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
        <section className="sec" id="faq">
          <div className="wrap faqwrap">
            <Head title="Good questions. Clear answers." />
            <div className="faq" data-reveal>
              {FAQ.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}<span aria-hidden="true" /></summary>
                  <p>{a}</p>
                </details>
              ))}
              <p className="faqmore">Something else? Email <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>.</p>
            </div>
          </div>
        </section>

        {/* Closing call */}
        <section className="final">
          <div className="wrap finalin center" data-reveal>
            <div className="ftext">
              <h2>Your shot has eight moments. Make each one count.</h2>
              <p>Film one shot, understand your batting and find out what to work on next.</p>
              <Store tone="light" />
              <span className="tagline">Built for cricketers. Made for improvement.</span>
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
