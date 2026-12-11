'use client';
import { useEffect, useState } from 'react';
import Figure from './Figure';
import { IPhone, SampleTag } from './devices';
import { Dots } from './screens';
import { SWING_MS, SwingFigure, useInView, useReducedMotion } from './motion';
import { MOMENTS, type PoseKey } from '@/content/site';

type Stage = 'rec' | 'pick' | 'check' | 'result';
/** The story plays in this order and repeats: film a shot, see it checked and scored, then the same from a gallery video. */
const LOOP: Stage[] = ['rec', 'check', 'result', 'pick', 'check', 'result'];
const MS: Record<Stage, number> = { rec: SWING_MS + 400, pick: 2600, check: 2200, result: 4600 };
const STEP: Record<Stage, number> = { rec: 0, pick: 1, check: 2, result: 2 };
const STEPS: [string, string][] = [
  ['Record Swing', 'Film one batting shot using your iPhone.'],
  ['Or upload from Gallery', 'Choose a batting video already saved on your phone.'],
  ['Review your shot', 'See your eight moments, scores, photos and tips.'],
];
const TILES: PoseKey[] = ['stance', 'contact', 'follow', 'backlift'];

function Screen({ stage, playing }: { stage: Stage; playing: boolean }) {
  if (stage === 'rec') return (
    <div className="scr cam">
      <div className="viewfinder">
        <span className="frameguide"><SwingFigure playing={playing} /></span>
        <span className="recpill"><i />REC</span>
      </div>
      <div className="camside"><span className="recbtn on" aria-hidden="true"><i /></span><b>Recording</b></div>
    </div>
  );
  if (stage === 'pick') return (
    <div className="scr pick">
      <div className="pickhead"><b>Upload from Gallery</b><SampleTag /></div>
      <div className="pickgrid">
        {TILES.map((p, i) => (
          <span key={p} className={i === 1 ? 'ptile sel' : 'ptile'}>
            <Figure pose={p} tone="dark" lines={false} ground={false} />
            <em>0:0{5 + i}</em>
            {i === 1 && <i aria-hidden="true">✓</i>}
          </span>
        ))}
      </div>
      <span className="pickcta">Use this video</span>
    </div>
  );
  if (stage === 'check') return (
    <div className="scr cam">
      <div className="viewfinder"><span className="frameguide still"><Figure pose="contact" tone="dark" ground={false} /></span></div>
      <div className="camside checking"><span className="spin" aria-hidden="true" /><b>Checking your shot</b><span className="bar"><i /></span></div>
    </div>
  );
  return (
    <div className="scr res">
      <div className="resfig"><Figure pose="contact" focus="hands" /></div>
      <div className="reslist">
        <div className="reshead"><b>Your shot, moment by moment</b><SampleTag /></div>
        {MOMENTS.map((m, i) => (
          <div key={m.n} className="resrow" style={{ '--i': i } as React.CSSProperties}>
            <span>{m.n}</span><b>{m.name}</b>
            {m.score ? <Dots n={m.score} tone={m.tone!} /> : <em>Not shown</em>}
          </div>
        ))}
      </div>
    </div>
  );
}

/** How it works: the phone films, checks and scores a shot, and the step it is on lights up. Tap a step to jump to it. */
export default function HowStory({ children }: { children: React.ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  const stage = LOOP[at];
  useEffect(() => {
    if (!inView || reduce) return;
    const t = setTimeout(() => setAt(i => (i + 1) % LOOP.length), MS[stage]);
    return () => clearTimeout(t);
  }, [at, stage, inView, reduce]);
  const step = STEP[stage];
  return (
    <div className="pgrid story" ref={ref}>
      <div className="pvisual" data-reveal>
        <div className="stagecard">
          <IPhone landscape width={430} label="CricCoach filming a batting shot, checking it, and showing a score for each moment (sample)">
            <div key={at} className="swap"><Screen stage={stage} playing={inView && !reduce} /></div>
          </IPhone>
        </div>
        <p className="note-sample center">Sample data</p>
      </div>
      <div className="ptext">
        {children}
        <ol className="steps live" data-reveal>
          {STEPS.map(([t, d], i) => (
            <li key={t} className={i === step ? 'on' : ''} style={{ '--d': `${i === 0 ? MS.rec : i === 1 ? MS.pick : MS.check + MS.result}ms` } as React.CSSProperties}>
              <button type="button" onClick={() => setAt(i === 0 ? 0 : i === 1 ? 3 : 1)} aria-pressed={i === step}>
                <span>{String(i + 1).padStart(2, '0')}</span><div><b>{t}</b><p>{d}</p></div>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
