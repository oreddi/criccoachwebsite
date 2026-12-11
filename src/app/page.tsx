import Image from 'next/image';
import Reveal from '@/components/Reveal';
import { CoachScreen, MomentsScreen, Phone, ProgressScreen, ResultScreen } from '@/components/Screens';

const APPLE = 'M14.6 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9C4 4.8 2.4 5.8 1.5 7.4c-1.9 3.2-.5 8 1.3 10.6.9 1.3 1.9 2.7 3.3 2.6 1.3-.1 1.8-.8 3.4-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.2-2.6 1-1.5 1.4-2.9 1.4-3-.1 0-2.9-1.1-2.9-4.4zM12 2.9c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z';
const SUPPORT = 'https://admin-panel-criccoach.vercel.app/support';
const PRIVACY = 'https://admin-panel-criccoach.vercel.app/privacy';
const TERMS = 'https://admin-panel-criccoach.vercel.app/terms';
const EMAIL = 'info@altrunsports.com';

const STEPS = [
  ['Film one shot', 'Lean your phone on something at hip height, 3 to 5 metres away, level with the batter and to one side. Play one shot, or pick a video from your gallery.'],
  ['CricCoach checks it', 'The app finds the key moments of your shot, from stance to balance, and draws body lines on each one.'],
  ['Work on one thing', 'Each moment gets a score from 1 to 5 and a short tip. The app picks the one thing to work on next.'],
];

const MOMENTS = ['Stance', 'Head position', 'Trigger', 'Backlift', 'Footwork', 'Contact', 'Follow-through', 'Balance'];

const PLANS = [
  { name: 'Free', price: '$0', per: '', videos: '3 videos a month', note: 'Try it with no card needed.' },
  { name: 'Basic', price: '$4.99', per: '/ month', videos: '10 videos a month', note: 'For a weekly net session.', pick: true },
  { name: 'Pro', price: '$9.99', per: '/ month', videos: '30 videos a month', note: 'For players who train most days.' },
];

const FAQ: [string, string][] = [
  ['Who is CricCoach for?', 'Cricketers of all ages, from juniors to adults, and the coaches who train them. Players under 13 need a parent or guardian to set up the account.'],
  ['How accurate are the scores?', "Scores come from an automatic check of your video and are meant as training guidance, not a coach's judgement. They work best with a steady phone, the whole batter in view and one shot per video. When a moment is not clear in your video, the app says \"Not shown\" instead of guessing."],
  ['Can I film more than one shot in a video?', 'Film one shot per video. A clip with several shots gives a less reliable result.'],
  ['How does my coach see my shots?', "Type your coach's code in the app. Your coach then sees your videos on the CricCoach coach website and can send written or voice notes on the exact moment of your shot."],
  ['What happens to my videos?', 'They are used to check your batting and are shown to you and the coach you connect to. You can delete your account and its data from the Profile screen in the app.'],
  ['How do I cancel a plan?', 'In the app, open Profile, tap Subscription, then tap Manage subscription at the bottom of the Plans screen. It opens your Apple subscriptions page, where you can cancel. Cancel at least 24 hours before the plan renews to avoid the next charge. Deleting your CricCoach account does not cancel the plan.'],
  ['Which phones does it work on?', 'CricCoach is coming first to iPhone on the App Store.'],
];

function StoreBadge() {
  return (
    <span className="store" aria-label="Coming soon to the App Store">
      <svg width="20" height="22" viewBox="0 0 18 20" aria-hidden="true"><path fill="currentColor" d={APPLE} /></svg>
      <span><small>Coming soon to the</small>App Store</span>
    </span>
  );
}

function Check() {
  return <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#E7F3EC" /><path d="M6 10.4l2.6 2.6L14 7.6" stroke="#0E7A4F" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function Home() {
  return (
    <>
      <Reveal />
      <header className="nav">
        <div className="wrap navin">
          <a className="brand" href="#top"><Image src="/app-icon.png" alt="" width={32} height={32} priority />CricCoach</a>
          <nav aria-label="Main">
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#coaches">For coaches</a>
            <a href="#plans">Plans</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="btn sm" href="#plans">Coming soon</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap heroin">
            <div className="htext">
              <span className="eyebrow">Batting feedback from one video</span>
              <h1>Every moment of your shot, scored.</h1>
              <p className="sub">Film one batting shot on your phone. CricCoach checks eight key moments, scores each from 1 to 5 and tells you the one thing to work on next.</p>
              <div className="ctas">
                <StoreBadge />
                <a className="btn ghost" href="#how">See how it works</a>
              </div>
              <ul className="ticks">
                <li><Check />No sensors or special camera</li>
                <li><Check />Record live or upload from your gallery</li>
                <li><Check />Free plan to start</li>
              </ul>
            </div>
            <div className="hvisual">
              <div className="art"><Image src="/hero.jpg" alt="Illustration of a batter playing a drive" width={1024} height={1024} priority sizes="(max-width: 900px) 80vw, 520px" /></div>
              <Phone label="The CricCoach result screen for a cover drive, with sample scores"><ResultScreen /></Phone>
              <p className="sample">Sample result</p>
            </div>
          </div>
        </section>

        <section className="band" aria-label="What the app checks">
          <div className="wrap">
            <p>The eight moments CricCoach checks</p>
            <ol className="mlist">{MOMENTS.map((m, i) => <li key={m}><span>{i + 1}</span>{m}</li>)}</ol>
          </div>
        </section>

        <section className="sec" id="how">
          <div className="wrap">
            <div className="head" data-reveal>
              <span className="eyebrow">How it works</span>
              <h2>Three simple steps</h2>
              <p>Your phone, one shot and a clear answer on what to practise next.</p>
            </div>
            <ol className="steps">
              {STEPS.map(([t, d], i) => (
                <li key={t} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="n">{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec mint" id="features">
          <div className="wrap feat" data-reveal>
            <div className="ftext">
              <span className="eyebrow">Moments</span>
              <h2>Your shot, moment by moment</h2>
              <p>CricCoach breaks your shot into eight moments and shows each one as a photo from your own video, with body lines drawn on it. Every moment gets a score from 1 to 5.</p>
              <ul className="ticks col">
                <li><Check />See exactly where your shot goes right and where it slips</li>
                <li><Check />Tap a moment to see what the app saw</li>
                <li><Check />Moments your video does not show are marked &quot;Not shown&quot;, never guessed</li>
              </ul>
            </div>
            <div className="fvisual">
              <Phone label="The list of eight moments with sample scores"><MomentsScreen /></Phone>
              <p className="sample">Sample result</p>
            </div>
          </div>
        </section>

        <section className="sec cream">
          <div className="wrap feat rev" data-reveal>
            <div className="ftext">
              <span className="eyebrow">Progress</span>
              <h2>Watch your scores climb</h2>
              <p>Every video adds to your history. See today and this week, what changed since your last video, and how your average moves over the season.</p>
              <ul className="ticks col">
                <li><Check />Score trend across every shot you film</li>
                <li><Check />Your recent sessions at a glance</li>
                <li><Check />See what changed since your last video</li>
              </ul>
            </div>
            <div className="fvisual">
              <Phone label="The progress screen with a sample score trend"><ProgressScreen /></Phone>
              <p className="sample">Sample data</p>
            </div>
          </div>
        </section>

        <section className="sec sky" id="coaches">
          <div className="wrap feat" data-reveal>
            <div className="ftext">
              <span className="eyebrow">For players and coaches</span>
              <h2>Train with your coach</h2>
              <p>Type your coach&apos;s code in the app. Your coach sees your videos on the CricCoach coach website and sends written or voice notes on the exact moment of your shot. You get an alert when a note arrives.</p>
              <ul className="ticks col">
                <li><Check />Coaches see every player&apos;s shots in one place</li>
                <li><Check />Notes land on the moment they are about</li>
                <li><Check />Your coach can agree with the app or correct it</li>
              </ul>
            </div>
            <div className="fvisual">
              <Phone label="Notes from a coach on a player's shot, sample notes"><CoachScreen /></Phone>
              <p className="sample">Sample notes</p>
            </div>
          </div>
        </section>

        <section className="sec sand" id="tips">
          <div className="wrap">
            <div className="head" data-reveal>
              <span className="eyebrow">Get the best result</span>
              <h2>Film it like this</h2>
            </div>
            <div className="tipsgrid" data-reveal>
              <div><b>One ball, one shot</b><p>Start recording as the bowler starts to run in and stop about 2 seconds after your shot.</p></div>
              <div><b>Sideways and still</b><p>Hold the phone sideways and keep it still on a stand. Use normal video, not slow-motion.</p></div>
              <div><b>Hip height, to one side</b><p>3 to 5 metres away, level with the batter and to one side. Behind the bowler or the keeper also works.</p></div>
              <div><b>Head to toe</b><p>The full body and bat in view, with room above for the backlift and the light behind the phone.</p></div>
            </div>
          </div>
        </section>

        <section className="sec dark" id="plans">
          <div className="wrap">
            <div className="head" data-reveal>
              <span className="eyebrow">Plans</span>
              <h2>Start free, upgrade when you train more</h2>
              <p>Every plan includes scores, moment photos, tips and coach notes. Basic and Pro renew monthly through your Apple ID, and you can cancel any time.</p>
            </div>
            <div className="plans" data-reveal>
              {PLANS.map(p => (
                <div key={p.name} className={p.pick ? 'plan pick' : 'plan'}>
                  {p.pick && <span className="badge">Recommended</span>}
                  <h3>{p.name}</h3>
                  <div className="price">{p.price}<small>{p.per}</small></div>
                  <p className="vids">{p.videos}</p>
                  <p className="pnote">{p.note}</p>
                  <ul>
                    <li><Check />Scores for every moment</li>
                    <li><Check />Moment photos and tips</li>
                    <li><Check />Notes from your coach</li>
                  </ul>
                </div>
              ))}
            </div>
            <p className="fine">Prices in US dollars. Paid plans are bought in the app and billed by Apple.</p>
          </div>
        </section>

        <section className="sec" id="faq">
          <div className="wrap narrow">
            <div className="head" data-reveal>
              <span className="eyebrow">Questions</span>
              <h2>Frequently asked questions</h2>
            </div>
            <div className="faq" data-reveal>
              {FAQ.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="wrap ctain" data-reveal>
            <Image src="/app-icon.png" alt="" width={72} height={72} />
            <h2>Coming soon to iPhone</h2>
            <p>Film one shot, get your results. Questions before launch? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
            <StoreBadge />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap footin">
          <div className="brand"><Image src="/app-icon.png" alt="" width={28} height={28} />CricCoach</div>
          <nav aria-label="Legal">
            <a href={SUPPORT}>Support</a>
            <a href={PRIVACY}>Privacy</a>
            <a href={TERMS}>Terms</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </nav>
          <p>© 2026 Altrun Sports LLC. Apple and App Store are trademarks of Apple Inc.</p>
        </div>
      </footer>
    </>
  );
}
