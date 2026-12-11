'use client';
import { useState } from 'react';
import Figure from './Figure';
import { IPhone } from './devices';
import { MomentScreen } from './screens';
import { MOMENTS } from '@/content/site';

/** The eight moments as one strip. Pick a moment and the phone shows what the app gives for it. */
export default function MomentStudio() {
  const [at, setAt] = useState(6);
  const m = MOMENTS[at - 1];
  return (
    <div className="studio">
      <div className="strip" role="tablist" aria-label="The eight moments of a batting shot">
        {MOMENTS.map(x => (
          <button key={x.n} type="button" role="tab" aria-selected={x.n === at} aria-controls="moment-panel"
            className={x.n === at ? 'sframe on' : 'sframe'} onClick={() => setAt(x.n)}>
            <span className="sfig"><Figure pose={x.pose} tone="dark" lines={x.n === at} focus={x.n === at && x.n === 2 ? 'head' : x.n === at && x.n === 5 ? 'feet' : undefined} /></span>
            <span className="snum">{String(x.n).padStart(2, '0')}</span>
            <span className="sname">{x.name}</span>
          </button>
        ))}
      </div>
      <div className="stage" id="moment-panel" role="tabpanel">
        <div className="sphone">
          <IPhone label={`The ${m.name} moment in the app, with a sample score and tip`} width={300}>
            <div key={m.n} className="swap"><MomentScreen m={m} /></div>
          </IPhone>
        </div>
        <div className="sinfo">
          <span className="sat">Moment {String(m.n).padStart(2, '0')} of 08</span>
          <h3 key={m.n} className="swap">{m.name}. <span>{m.line}</span></h3>
          <ul className="gets">
            <li><b>A photo of the moment</b>taken from your own video, with body lines drawn over you.</li>
            <li><b>A score from 1 to 5</b>for each moment the video shows clearly.</li>
            <li><b>A short tip</b>and the one thing to work on next.</li>
          </ul>
          <div className="clear">
            <b>Not every moment is clear.</b>
            <p>When a moment cannot be clearly seen, CricCoach shows &lsquo;Not shown&rsquo; or &lsquo;Not judged&rsquo; instead of guessing. Try moment 03.</p>
          </div>
          <p className="note-sample dark">Scores and tips in the phone are sample data.</p>
        </div>
      </div>
    </div>
  );
}
