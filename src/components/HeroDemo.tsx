'use client';
import { useEffect, useRef, useState } from 'react';
import Figure, { lerp, POSES, type P, type Pose } from './Figure';
import { Dots } from './screens';
import { useInView, useReducedMotion } from './motion';
import { MOMENTS } from '@/content/site';

/* The hero demo: a shot plays in slow motion; at each of the eight moments it pauses and shows what the app gives.
   Times in milliseconds. */
const FILM = 1800, MOVE = 650, HOLD = 1500, SUM = 4400;
const STEP = MOVE + HOLD;
const TOTAL = FILM + MOMENTS.length * STEP + SUM;
const start = (i: number) => FILM + i * STEP;
const KEYS = ['head', 'sh', 'el', 'hd', 'hip', 'fk', 'fa', 'bk', 'ba', 'bt'] as const;
const ease = (t: number) => (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const FOCUS: Record<string, 'head' | 'feet' | 'hands' | undefined> = { head: 'head', footwork: 'feet', backlift: 'hands', contact: 'hands' };

/** Which part of the demo a time falls in: filming, moment 0-7, or the summary. */
function phaseAt(t: number): { kind: 'film' } | { kind: 'moment'; i: number; held: boolean } | { kind: 'sum' } {
  if (t < FILM) return { kind: 'film' };
  const i = Math.floor((t - FILM) / STEP);
  if (i >= MOMENTS.length) return { kind: 'sum' };
  return { kind: 'moment', i, held: t - start(i) >= MOVE };
}

function poseAt(t: number): Pose {
  let a = POSES.stance, b = POSES.stance, k = 1;
  if (t >= FILM) {
    const i = Math.min(MOMENTS.length - 1, Math.floor((t - FILM) / STEP));
    a = i ? POSES[MOMENTS[i - 1].pose] : POSES.stance;
    b = POSES[MOMENTS[i].pose];
    k = t >= start(MOMENTS.length) ? 1 : ease(Math.min(1, (t - start(i)) / MOVE));
  }
  const out = {} as Record<(typeof KEYS)[number], P>;
  for (const key of KEYS) out[key] = lerp(a[key], b[key], k);
  const hit = POSES.contact.ball!, inA = start(3), inB = start(5) + MOVE, away = start(6);
  let ball: P | undefined;
  if (t >= inA && t < inB) ball = lerp([130, 104], hit, (t - inA) / (inB - inA));
  else if (t >= inB && t < away) ball = hit;
  else if (t >= away && t < away + MOVE + 300) ball = lerp(hit, [134, 68], (t - away) / (MOVE + 300));
  return { ...out, ball };
}

/** The whole hero: headline and three steps on the left, the demo on the right. The step the demo is on lights up. */
export default function HeroDemo({ children, cta }: { children: React.ReactNode; cta: React.ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.15);
  const reduce = useReducedMotion();
  const playing = inView && !reduce;
  const [t, setT] = useState(0);
  const origin = useRef(0);
  const tRef = useRef(0);
  const seek = useRef<number | null>(null);
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    origin.current = performance.now() - tRef.current;
    const tick = (now: number) => {
      if (seek.current !== null) { origin.current = now - seek.current; seek.current = null; }
      tRef.current = (now - origin.current) % TOTAL; setT(tRef.current); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);
  const jump = (i: number) => { const to = start(i) + MOVE; seek.current = to; tRef.current = to; setT(to); };

  const now = reduce ? start(MOMENTS.length) : t;
  const ph = phaseAt(now);
  const at = ph.kind === 'moment' ? ph.i : ph.kind === 'sum' ? MOMENTS.length : -1;
  const m = ph.kind === 'moment' ? MOMENTS[ph.i] : undefined;
  const step = ph.kind === 'film' ? 0 : ph.kind === 'moment' ? 1 : 2;
  const work = MOMENTS.find(x => x.tone === 'work')!;
  const progress = Math.min(1, Math.max(0, (now - FILM) / (MOMENTS.length * STEP - HOLD)));

  return (
    <div className="wrap pgrid herogrid" ref={ref}>
      <div className="htext">
      {children}
      <ol className="hsteps" aria-label="What CricCoach does">
        {[['Film one shot', 'On your iPhone, or pick a video from your gallery.'],
          ['See eight moments', 'CricCoach finds each key moment of your shot.'],
          ['Know what to work on', 'A score from 1 to 5 and a tip for each clear moment.']].map(([b, p], i) => (
          <li key={b} className={i === step ? 'on' : i < step ? 'done' : ''}><span>{i + 1}</span><div><b>{b}</b><p>{p}</p></div></li>
        ))}
      </ol>
      {cta}
      </div>

      <div className="hdemo">
      <div className="dscreen" aria-hidden="true">
        <div className="dvideo">
          <span className="dtag">{ph.kind === 'film' ? <><i className="dot" />Your video</> : ph.kind === 'sum' ? 'Your result' : `Moment ${String(ph.i + 1).padStart(2, '0')} of 08`}</span>
          <span className="dsample">Sample</span>
          <Figure pose="stance" shape={poseAt(now)} lines={ph.kind !== 'film'} focus={m && ph.kind === 'moment' && ph.held ? FOCUS[m.pose] : undefined} className={ph.kind === 'moment' && m && !m.score ? 'dim' : ''} />
        </div>

        {m && ph.kind === 'moment' && ph.held && (
          <div className="dcard" key={m.n}>
            <div className="dch"><b>{m.name}</b><em className={m.tone ?? 'grey'}>{m.word}</em></div>
            {m.score ? <><Dots n={m.score} tone={m.tone!} /><p>{m.tip}</p></> : <p>{m.reason} CricCoach does not guess a score for it.</p>}
          </div>
        )}
        {ph.kind === 'sum' && (
          <div className="dcard dsum" key="sum">
            <div className="dch"><b>Your shot, moment by moment</b></div>
            <div className="drows">
              {MOMENTS.map(x => <span key={x.n}><i>{x.n}</i>{x.name}{x.score ? <Dots n={x.score} tone={x.tone!} /> : <em>Not shown</em>}</span>)}
            </div>
            <p className="dwork"><b>Work on: {work.name}.</b> {work.tip}</p>
          </div>
        )}
      </div>

      <div className="dline">
        <span className="dtrack"><i style={{ transform: `scaleX(${progress})` }} /></span>
        {MOMENTS.map((x, i) => (
          <button key={x.n} type="button" className={i === at ? 'on' : i < at ? `done ${x.tone ?? 'grey'}` : ''} onClick={() => jump(i)} aria-label={`Show moment ${x.n}, ${x.name}`}>
            <i /><span>{x.name}</span>
          </button>
        ))}
      </div>
      </div>
    </div>
  );
}
