'use client';
import { useState } from 'react';
import { IPhone } from './devices';
import { MomentScreen } from './screens';
import { MOMENTS } from '@/content/site';

/** The eight moments as tappable cards beside one phone. Tap a moment and the phone shows what the app gives for it. */
export default function MomentStudio({ children }: { children: React.ReactNode }) {
  const [at, setAt] = useState(6);
  const m = MOMENTS[at - 1];
  return (
    <div className="pgrid flip">
      <div className="pvisual" data-reveal>
        <div className="stagecard" id="moment-panel" role="tabpanel">
          <IPhone label={`The ${m.name} moment in the app, with a sample score and tip`} width={280}>
            <div key={m.n} className="swap"><MomentScreen m={m} /></div>
          </IPhone>
        </div>
        <p className="note-sample center">Sample data</p>
      </div>
      <div className="ptext">
        {children}
        <div className="mopick" role="tablist" aria-label="The eight moments of a batting shot" data-reveal>
          {MOMENTS.map(x => (
            <button key={x.n} type="button" role="tab" aria-selected={x.n === at} aria-controls="moment-panel"
              className={x.n === at ? 'mocard on' : 'mocard'} onClick={() => setAt(x.n)}>
              <span className="monum">{String(x.n).padStart(2, '0')}</span>
              <span className="moname">{x.name}</span>
              <span className="moline">{x.line}</span>
            </button>
          ))}
        </div>
        <p className="monote"><b>Each moment the video shows clearly gets a photo, a score from 1 to 5 and a short tip.</b> When a moment cannot be clearly seen, CricCoach shows &lsquo;Not shown&rsquo; or &lsquo;Not judged&rsquo; instead of guessing.</p>
      </div>
    </div>
  );
}
