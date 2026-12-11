import FilmingDiagram from '@/components/FilmingDiagram';
import Figure from '@/components/Figure';
import Logo from '@/components/Logo';
import MomentExplorer from '@/components/MomentExplorer';
import Navbar from '@/components/Navbar';
import Reveal from '@/components/Reveal';
import { Browser, IPhone, SampleTag } from '@/components/devices';
import { AnalysisScreen, Batter, CoachNotesScreen, CoachWebScreen, Dots, GalleryScreen, ProgressScreen, RecordScreen } from '@/components/screens';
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
        {/* 2 — Hero */}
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

        {/* 3 — Product introduction */}
        <section className="sec" id="analysis">
          <div className="wrap">
            <Head eyebrow="Meet CricCoach" title="Your shot, moment by moment." text="One batting video gives you a closer look at the key moments that make up your shot. See what went well, what needs attention and what to work on next." />
            <div data-reveal><MomentExplorer /></div>
            <p className="note-sample">Tap a moment to see it in the app. Scores and tips are sample data.</p>
          </div>
        </section>

        {/* 4 — The eight moments */}
        <section className="sec dark moments" id="moments">
          <div className="wrap">
            <Head dark eyebrow="Break it down" title="One shot. Eight moments to understand." text="Every batting shot has a sequence of movements. CricCoach looks at eight key moments to help you understand your technique." />
            <ol className="timeline" data-reveal>
              {MOMENTS.map((m, i) => (
                <li key={m.n} style={{ '--i': i } as React.CSSProperties}>
                  <div className="tframe"><Figure pose={m.pose} tone="dark" focus={m.n === 2 ? 'head' : m.n === 5 ? 'feet' : undefined} /></div>
                  <span className="tdot" aria-hidden="true" />
                  <span className="tnum">{String(m.n).padStart(2, '0')}</span>
                  <h3>{m.name}</h3>
                  <p>{m.line}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5 — What the player receives */}
        <section className="sec" id="results">
          <div className="wrap">
            <Head center title="What went well and what to work on." text="Get a clearer view of your batting with moment photos, scores and short tips." />
            <div className="trio3" data-reveal>
              <article className="demo">
                <div className="dvis saw">
                  <div className="dphoto"><Figure pose="contact" focus="hands" /></div>
                  <div className="dsaw"><small>What we saw</small><p>Head over the ball at contact</p></div>
                </div>
                <span className="dlabel">A · What we saw</span>
                <p>See the moment that CricCoach picked out.</p>
              </article>
              <article className="demo">
                <div className="dvis scores">
                  {MOMENTS.filter(m => m.score).slice(0, 5).map(m => (
                    <div key={m.n} className="drow"><span>{m.name}</span><Dots n={m.score!} tone={m.tone!} /></div>
                  ))}
                </div>
                <span className="dlabel">B · Moment scores</span>
                <p>Each clear moment gets a score from 1 to 5.</p>
              </article>
              <article className="demo">
                <div className="dvis work">
                  <div className="workcard big">
                    <small>What to work on</small>
                    <b>Footwork</b>
                    <Dots n={2} tone="work" />
                    <p>Step your front foot closer to the line of the ball so your head stays over it.</p>
                  </div>
                </div>
                <span className="dlabel">C · What to work on</span>
                <p>Focus on one thing to work on next.</p>
              </article>
            </div>
            <p className="note-sample center">All scores and tips shown are sample data.</p>

            <div className="unclear" data-reveal>
              <div className="utext">
                <h3>Not every moment is clear.</h3>
                <p>When a moment cannot be clearly seen, CricCoach shows &lsquo;Not shown&rsquo; or &lsquo;Not judged&rsquo; instead of guessing.</p>
              </div>
              <div className="urows">
                <div className="urow"><span className="uthumb" /><span><b>Trigger</b><em>The video starts after this moment.</em></span><i>Not shown</i></div>
                <div className="urow"><span className="uthumb" /><span><b>Contact</b><em>The ball cannot be seen reaching the bat.</em></span><i>Not judged</i></div>
                <SampleTag className="uright" />
              </div>
            </div>
          </div>
        </section>

        {/* 6 — How it works */}
        <section className="sec tint" id="how">
          <div className="wrap">
            <Head center title="Film one shot, get your results." text="Getting started is simple." />
            <ol className="how" data-reveal>
              <li>
                <div className="hvis"><IPhone landscape width={420} label="Recording a batting shot with the phone held sideways"><RecordScreen /></IPhone></div>
                <span className="hn">01</span>
                <h3>Record Swing</h3>
                <p>Film one batting shot using your iPhone.</p>
              </li>
              <li>
                <div className="hvis"><IPhone width={210} label="Choosing a batting video from the gallery"><GalleryScreen /></IPhone></div>
                <span className="hn">02 <em>or</em></span>
                <h3>Upload from Gallery</h3>
                <p>Choose a batting video already saved on your phone.</p>
              </li>
              <li>
                <div className="hvis"><IPhone width={210} label="The results of a shot, with sample scores"><AnalysisScreen /></IPhone></div>
                <span className="hn">03</span>
                <h3>Review your shot</h3>
                <p>See your eight moments, scores, photos and tips.</p>
              </li>
            </ol>
          </div>
        </section>

        {/* 7 — Progress */}
        <section className="sec" id="progress">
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

        {/* 8 — Coach connection */}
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

        {/* 9 — Filming guide */}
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

        {/* 10 — Pricing */}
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

        {/* 11 — FAQ */}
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

        {/* 12 — Final call */}
        <section className="final">
          <div className="wrap finalin" data-reveal>
            <div className="ftext">
              <h2>Your shot has eight moments. Make each one count.</h2>
              <p>Film one shot, understand your batting and find out what to work on next.</p>
              <Store tone="light" />
              <span className="tagline">Built for cricketers. Made for improvement.</span>
            </div>
            <div className="fseq" aria-hidden="true">
              {(['backlift', 'footwork', 'contact', 'follow'] as const).map(p => <Figure key={p} pose={p} tone="dark" ground={false} />)}
            </div>
          </div>
        </section>
      </main>

      {/* 13 — Footer */}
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
