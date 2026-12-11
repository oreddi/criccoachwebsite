'use client';
import { useEffect, useRef, useState } from 'react';
import Figure, { lerp, POSES, type P, type Pose } from './Figure';
import type { PoseKey } from '@/content/site';

/** True while the element is on screen, so animations run only when someone can see them. */
export function useInView<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

/** True when the visitor has asked their device for less motion. */
export function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduce(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduce;
}

/** One batting shot, as [pose, milliseconds to move into it]. A repeated pose is a pause. */
const SWING: [PoseKey, number][] = [
  ['stance', 0], ['stance', 500], ['trigger', 300], ['trigger', 150], ['backlift', 380], ['backlift', 120],
  ['footwork', 320], ['contact', 220], ['contact', 260], ['follow', 360], ['balance', 420], ['balance', 700],
];
export const SWING_MS = SWING.reduce((t, [, d]) => t + d, 0);
const KEYS = ['head', 'sh', 'el', 'hd', 'hip', 'fk', 'fa', 'bk', 'ba', 'bt'] as const;
const ease = (t: number) => (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/** The pose at a time in the swing, with the ball coming in, meeting the bat and going away. */
export function poseAt(ms: number): Pose {
  let t = 0;
  for (let i = 1; i < SWING.length; i++) {
    const [to, d] = SWING[i];
    if (ms <= t + d || i === SWING.length - 1) {
      const a = POSES[SWING[i - 1][0]], b = POSES[to];
      const k = d ? ease(Math.min(1, Math.max(0, (ms - t) / d))) : 1;
      const out = {} as Record<(typeof KEYS)[number], P>;
      for (const key of KEYS) out[key] = lerp(a[key], b[key], k);
      const contact = POSES.contact.ball!;
      const inStart = 500 + 300 + 150 + 380, hit = inStart + 120 + 320 + 220;
      let ball: P | undefined;
      if (ms > inStart && ms <= hit) ball = lerp([128, 104], contact, (ms - inStart) / (hit - inStart));
      else if (ms > hit && ms < hit + 500) ball = lerp(contact, [132, 72], (ms - hit) / 500);
      return { ...out, ball };
    }
    t += d;
  }
  return POSES.balance;
}

/** A batter playing the shot again and again while `playing` is true. */
export function SwingFigure({ playing, tone = 'dark', lines = false, ground = false }: { playing: boolean; tone?: 'light' | 'dark'; lines?: boolean; ground?: boolean }) {
  const [ms, setMs] = useState(0);
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => { setMs((now - start) % SWING_MS); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);
  return <Figure pose="stance" shape={playing ? poseAt(ms) : undefined} tone={tone} lines={lines} ground={ground} />;
}

/** The player's video as the coach watches it on the coach website: the shot plays with body lines and a player bar. */
export function CoachVideo() {
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const reduce = useReducedMotion();
  const playing = inView && !reduce;
  const [ms, setMs] = useState(0);
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => { setMs((now - start) % SWING_MS); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);
  const k = playing ? ms / SWING_MS : 0;
  const total = Math.ceil(SWING_MS / 1000);
  return (
    <div className="wvideo" ref={ref}>
      <Figure pose="stance" shape={playing ? poseAt(ms) : undefined} />
      <div className="vbar" aria-hidden="true">
        <span className={playing ? 'vplay on' : 'vplay'} />
        <span className="vtrack"><i style={{ width: `${k * 100}%` }} /></span>
        <em>0:0{Math.min(total, Math.floor(k * total) + 1)} / 0:0{total}</em>
      </div>
    </div>
  );
}
