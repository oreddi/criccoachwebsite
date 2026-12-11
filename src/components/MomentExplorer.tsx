'use client';
import { useState } from 'react';
import { IPhone } from './devices';
import { MomentScreen } from './screens';
import { MOMENTS } from '@/content/site';

/** Pick a moment on the left; the phone shows that moment's photo, score and tip. */
export default function MomentExplorer() {
  const [at, setAt] = useState(6);
  const m = MOMENTS[at - 1];
  return (
    <div className="explorer">
      <div className="tabs" role="tablist" aria-label="Moments of the shot">
        {MOMENTS.map(x => (
          <button key={x.n} type="button" role="tab" aria-selected={x.n === at} aria-controls="moment-phone" className={x.n === at ? 'tab on' : 'tab'} onClick={() => setAt(x.n)}>
            <span className="tn">{String(x.n).padStart(2, '0')}</span>
            <span className="tname">{x.name}</span>
            <span className={`tword ${x.tone ?? 'grey'}`}>{x.score ? `${x.score}/5` : 'Not shown'}</span>
          </button>
        ))}
      </div>
      <div id="moment-phone" role="tabpanel" className="explorer-phone" aria-live="polite">
        <IPhone label={`The ${m.name} moment in the app, with a sample score and tip`} width={330}>
          <div key={m.n} className="swap"><MomentScreen m={m} /></div>
        </IPhone>
      </div>
    </div>
  );
}
