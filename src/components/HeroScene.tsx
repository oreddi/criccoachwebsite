'use client';
import { useEffect, useState } from 'react';
import { Batter, Dots } from './screens';
import { useInView, useReducedMotion } from './motion';
import { MOMENTS } from '@/content/site';

/** The hero picture: the batter, and a marker that walks through the eight moments showing each sample score. */
export default function HeroScene() {
  const [ref, inView] = useInView<HTMLDivElement>(0.1);
  const reduce = useReducedMotion();
  const [at, setAt] = useState(1);
  useEffect(() => {
    if (!inView || reduce) return;
    const t = setTimeout(() => setAt(a => (a % MOMENTS.length) + 1), at === 1 ? 2600 : 1500);
    return () => clearTimeout(t);
  }, [at, inView, reduce]);
  const m = MOMENTS[at - 1];
  return (
    <div className="scene" aria-hidden="true" ref={ref}>
      <span className="lamp" />
      <Batter className="hbatter" />
      <span className="chip" key={at}>
        <small>{String(at).padStart(2, '0')}</small><b>{m.name}</b>
        {m.score ? <Dots n={m.score} tone={m.tone!} /> : <em className="ns">Not shown</em>}
        <em>Sample</em>
      </span>
      <ol className="ticks">
        {MOMENTS.map(x => <li key={x.n} className={x.n === at ? 'on' : x.n < at ? 'done' : ''}><i />{x.n}</li>)}
      </ol>
    </div>
  );
}
