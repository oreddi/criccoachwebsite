import Image from 'next/image';
import Reveal from '@/components/Reveal';
import { CoachScreen, Dots, MomentsScreen, Phone, PoseFrame, ResultScreen } from '@/components/Screens';

const APPLE = 'M14.6 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9C4 4.8 2.4 5.8 1.5 7.4c-1.9 3.2-.5 8 1.3 10.6.9 1.3 1.9 2.7 3.3 2.6 1.3-.1 1.8-.8 3.4-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.2-2.6 1-1.5 1.4-2.9 1.4-3-.1 0-2.9-1.1-2.9-4.4zM12 2.9c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z';
const SUPPORT = 'https://admin-panel-criccoach.vercel.app/support';
const PRIVACY = 'https://admin-panel-criccoach.vercel.app/privacy';
const TERMS = 'https://admin-panel-criccoach.vercel.app/terms';
const EMAIL = 'info@altrunsports.com';

const STEPS = [
  ['Film one shot', 'Lean your phone on something at hip height, 3 to 5 metres away, level with the batter and to one side. Or pick a video from your gallery.'],
  ['CricCoach checks it', 'The app finds the eight key moments of your shot, from stance to balance, and draws body lines on each one.'],
  ['Work on one thing', 'Every moment gets a score from 1 to 5 and a short tip, and the app picks the one thing to practise next.'],
];

const PLANS = [
  { name: 'Free', price: '$0', per: '', videos: '3 videos a month', note: 'Try it, no card needed.' },
  { name: 'Basic', price: '$4.99', per: '/month', videos: '10 videos a month', note: 'For a weekly net session.', pick: true },
  { name: 'Pro', price: '$9.99', per: '/month', videos: '30 videos a month', note: 'For players who train most days.' },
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

const TREND = [2.6, 2.8, 2.7, 3.0, 3.1, 3.0, 3.4, 3.5, 3.8];

function StoreBadge({ light = false }: { light?: boolean }) {
  return (
    <span className={light ? 'store light' : 'store'} aria-label="Coming soon to the App Store">
      <svg width="20" height="22" viewBox="0 0 18 20" aria-hidden="true"><path fill="currentColor" d={APPLE} /></svg>
      <span><small>Coming soon to the</small>App Store</span>
    </span>
  );
}

function Trend() {
  const x = (i: number) => 10 + (i * 580) / (TREND.length - 1);
  const y = (v: number) => 150 - (v - 1) * 34;
  const line = TREND.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  return (
    <svg className="btrend" viewBox="0 0 600 160" aria-hidden="true">
      <defs>
        <linearGradient id="tfill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E7A4F" stopOpacity=".18" />
          <stop offset="1" stopColor="#0E7A4F" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[2, 3, 4].map(v => <line key={v} x1="0" x2="600" y1={y(v)} y2={y(v)} stroke="#E6E8E6" strokeDasharray="4 6" />)}
      <path d={`${line}L${x(TREND.length - 1)} 156L10 156Z`} fill="url(#tfill)" />
      <path d={line} fill="none" stroke="#0E7A4F" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
      {TREND.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={i === TREND.length - 1 ? 7 : 3.5} fill={i === TREND.length - 1 ? '#0E7A4F' : '#fff'} stroke="#0E7A4F" strokeWidth="2.5" />)}
    </svg>
  );
}

export default function Home() {
  const wave = [6, 11, 16, 9, 14, 20, 12, 7, 15, 18, 10, 6, 13, 17, 9, 12, 19, 11, 7, 14, 16, 8, 12, 6, 10, 15, 9];
  return (
    <>
      <Reveal />
      <header className="nav">
        <div className="wrap navin">
          <a className="brand" href="#top"><Image src="/app-icon.png" alt="" width={30} height={30} priority />CricCoach</a>
          <nav aria-label="Main">
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#plans">Plans</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="pill-btn" href="#plans">Coming soon</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap htext">
            <span className="kicker"><i />Batting feedback from one video</span>
            <h1>Every moment of your shot, <em>scored.</em></h1>
            <p className="sub">Film one batting shot on your phone. CricCoach checks eight key moments, scores each from 1 to 5 and tells you the one thing to work on next.</p>
            <div className="ctas">
              <StoreBadge light />
              <a className="link-btn" href="#how">See how it works <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div className="trio" aria-label="Three screens from the CricCoach app, with sample results">
            <div className="side l"><Phone label="The list of eight moments, sample scores"><MomentsScreen /></Phone></div>
            <div className="mid"><Phone label="The result of one shot, sample scores"><ResultScreen /></Phone></div>
            <div className="side r"><Phone label="Notes from a coach, sample notes"><CoachScreen /></Phone></div>
          </div>
          <p className="hsample">Screens show sample results</p>
        </section>

        <section className="facts" aria-label="At a glance">
          <div className="wrap factsin">
            <div><b>8</b><span>moments checked in every shot</span></div>
            <div><b>1–5</b><span>score for each moment, with a tip</span></div>
            <div><b>1</b><span>clear thing to work on next</span></div>
          </div>
        </section>

        <section className="sec" id="how">
          <div className="wrap">
            <div className="head" data-reveal>
              <span className="eyebrow">How it works</span>
              <h2>From one video to your next practice.</h2>
            </div>
            <ol className="steps" data-reveal>
              {STEPS.map(([t, d], i) => (
                <li key={t}>
                  <span className="n">0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec tint" id="features">
          <div className="wrap">
            <div className="head" data-reveal>
              <span className="eyebrow">What you get</span>
              <h2>See your batting the way a coach does.</h2>
              <p>Moment by moment, with one clear next step and a record of how you improve over the season.</p>
            </div>

            <div className="bento">
              <article className="tile tall moments" data-reveal>
                <div className="ttext">
                  <h3>Your shot, moment by moment</h3>
                  <p>Eight moments from stance to balance, each a photo from your own video with body lines drawn on it and a score from 1 to 5.</p>
                </div>
                <div className="peek"><Phone label="The list of eight moments, sample scores"><MomentsScreen /></Phone></div>
              </article>

              <article className="tile work" data-reveal>
                <div className="ttext">
                  <h3>One thing to work on</h3>
                  <p>No long list of faults. The app picks the moment that will help most.</p>
                </div>
                <div className="wcard">
                  <small>What to work on</small>
                  <div className="wrow"><b>Footwork</b><Dots n={2} tone="work" /></div>
                  <p>Step your front foot closer to the line of the ball so your head stays over it.</p>
                </div>
                <span className="tsample">Sample tip</span>
              </article>

              <article className="tile honest" data-reveal>
                <div className="ttext">
                  <h3>Never guessed</h3>
                  <p>If a moment is not clear in your video, the app says so instead of making up a score.</p>
                </div>
                <div className="nrow">
                  <span className="nthumb" />
                  <span><b>Trigger</b><em>The video starts after this moment.</em></span>
                  <i>Not shown</i>
                </div>
              </article>

              <article className="tile progress" data-reveal>
                <div className="ttext row">
                  <div>
                    <h3>Watch your scores climb</h3>
                    <p>Every video adds to your history: today, this week, and since your last video.</p>
                  </div>
                  <div className="delta"><b>+1.2</b><span>in 8 weeks</span></div>
                </div>
                <Trend />
                <span className="tsample">Sample data</span>
              </article>

              <article className="tile coach" data-reveal>
                <div className="ttext">
                  <h3>Train with your coach</h3>
                  <p>Enter your coach&apos;s code. They see your shots on the coach website and send written or voice notes on the exact moment.</p>
                </div>
                <div className="bubble">
                  <small>Contact · From your coach</small>
                  <p>Good head position. Now get that front elbow higher at contact.</p>
                </div>
                <div className="bubble voice">
                  <span className="play" aria-hidden="true" />
                  <span className="wave">{wave.map((h, i) => <i key={i} style={{ height: h }} />)}</span>
                  <em>0:24</em>
                </div>
                <span className="tsample">Sample notes</span>
              </article>

              <article className="tile film" data-reveal>
                <div className="fpic"><PoseFrame big /></div>
                <div className="ttext">
                  <h3>Just your phone</h3>
                  <ul>
                    <li>Hip height, 3 to 5 metres away</li>
                    <li>Level with the batter, to one side</li>
                    <li>Head to toe in view, one shot per video</li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="sec" id="plans">
          <div className="wrap">
            <div className="head" data-reveal>
              <span className="eyebrow">Plans</span>
              <h2>Start free. Upgrade when you train more.</h2>
              <p>Every plan includes scores, moment photos, tips and coach notes. Paid plans renew monthly through your Apple ID. Cancel any time.</p>
            </div>
            <div className="plans" data-reveal>
              {PLANS.map(p => (
                <div key={p.name} className={p.pick ? 'plan pick' : 'plan'}>
                  <div className="ptop"><h3>{p.name}</h3>{p.pick && <span className="badge">Recommended</span>}</div>
                  <div className="price">{p.price}<small>{p.per}</small></div>
                  <p className="vids">{p.videos}</p>
                  <p className="pnote">{p.note}</p>
                </div>
              ))}
            </div>
            <p className="fine">Prices in US dollars. Paid plans are bought in the app and billed by Apple.</p>
          </div>
        </section>

        <section className="sec tint" id="faq">
          <div className="wrap faqgrid">
            <div className="head left" data-reveal>
              <span className="eyebrow">Questions</span>
              <h2>Good to know.</h2>
              <p>Anything else? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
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

        <section className="end">
          <div className="wrap endin" data-reveal>
            <Image src="/app-icon.png" alt="" width={76} height={76} />
            <h2>Coming soon to iPhone.</h2>
            <p>Film one shot. Get your results. Work on one thing.</p>
            <StoreBadge light />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap footin">
          <div className="brand"><Image src="/app-icon.png" alt="" width={26} height={26} />CricCoach</div>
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
