'use client';

import { useEffect } from 'react';

/** One real shot (the app's Shot tab): each checkpoint's time, word and note, in the app's own words. */
const MOMENTS = [
  { n: 'Stance', t: 2.0, w: 'Good', x: 'A solid platform with soft knees and a balanced weight distribution.' },
  { n: 'Trigger', t: 4.4, w: 'Good', x: 'Compact and controlled, which keeps your options open.' },
  { n: 'Backlift', t: 5.9, w: 'Good', x: 'You stayed balanced as the bat went up, which is exactly what you need.' },
  { n: 'Footwork', t: 6.2, w: 'Okay', x: 'The step was very long and pulled you slightly off balance.' },
  { n: 'Contact', t: 6.7, w: 'Strong', x: 'Head position at contact is a clear strength.' },
  { n: 'Follow-through', t: 7.4, w: 'Good', x: 'Compact and controlled for a defensive block. Well played.' },
  { n: 'Balance', t: 7.9, w: '', x: '' },
];
const DUR = 8.6; // seconds of video shown on the timeline
const SLOW = 2.5; // played this many times slower than real time
const STEP_LABELS = ['Your shot', 'Head at contact · 5/5', 'Today', 'Since your last video'];

/** Scroll reveals, the playing checkpoint video and the "How it works" phone. Runs once the page is on screen. */
export default function PageMotion() {
  useEffect(() => {
    const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
    const $$ = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
    const off: (() => void)[] = [];
    const on = (el: EventTarget, type: string, fn: EventListener) => {
      el.addEventListener(type, fn);
      off.push(() => el.removeEventListener(type, fn));
    };

    /* reveal on scroll */
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.25 },
    );
    $$('.rv').forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 0.08}s`; io.observe(el); });
    ['#band', '#chart', '#coach'].forEach((s) => io.observe($(s)));

    /* the app's Shot tab: the video plays slowly, every moment marked on the timeline */
    const pics = $$<HTMLImageElement>('#pic img');
    const side = $$<HTMLButtonElement>('#cps button');
    const line = $('#vline'), fill = $('#vfill'), knob = $('#vknob'), vchips = $('#vchips'), play = $('#vplay');
    const lab = $('#vlab'), note = $('#vnote');
    const dots = MOMENTS.map((m) => {
      const d = document.createElement('span');
      d.className = 'dot';
      d.style.left = `${(m.t / DUR) * 100}%`;
      line.append(d);
      return d;
    });
    const chips = MOMENTS.map((m) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = `${m.n} ${m.t.toFixed(1)}s`;
      vchips.append(b);
      return b;
    });
    let t = 0, cur = -1, last = performance.now(), raf = 0;
    let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const at = (time: number) => { let i = 0; MOMENTS.forEach((m, k) => { if (time >= m.t - 0.001) i = k; }); return i; };
    const draw = () => {
      const p = (t / DUR) * 100;
      fill.style.width = `${p}%`;
      knob.style.left = `${p}%`;
      const i = at(t);
      if (i !== cur) {
        cur = i;
        const m = MOMENTS[i];
        pics.forEach((im, k) => im.classList.toggle('on', k === i));
        [chips, side].forEach((g) => g.forEach((b, k) => b.classList.toggle('on', k === i)));
        lab.textContent = m.w ? `${m.n} · ${m.w}` : m.n;
        note.textContent = m.x;
      }
    };
    const setPlay = (v: boolean) => { playing = v; play.classList.toggle('paused', !v); play.setAttribute('aria-label', v ? 'Pause' : 'Play'); };
    const jump = (i: number) => { t = MOMENTS[i].t; setPlay(false); draw(); };
    chips.forEach((b, i) => on(b, 'click', () => jump(i)));
    side.forEach((b, i) => { on(b, 'click', () => jump(i)); on(b, 'mouseenter', () => jump(i)); });
    on(play, 'click', () => { if (t >= DUR - 0.01) t = 0; setPlay(!playing); last = performance.now(); });
    on(line, 'click', (e) => {
      const r = line.getBoundingClientRect();
      t = Math.max(0, Math.min(DUR, (((e as MouseEvent).clientX - r.left) / r.width) * DUR));
      setPlay(false);
      draw();
    });
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (playing && !document.hidden) { t += dt / SLOW; if (t > DUR) { t = 0; cur = -1; } }
      draw();
      raf = requestAnimationFrame(tick);
    };
    setPlay(playing);
    draw();
    raf = requestAnimationFrame(tick);

    /* the phone shows each step as it scrolls into view */
    const steps = $$('.step'), shots = $$('#flowPhone img'), chip = $('#flowChip');
    const show = (i: number) => {
      steps.forEach((s, k) => s.classList.toggle('on', k === i));
      shots.forEach((im, k) => im.classList.toggle('off', k !== i));
      chip.lastChild!.textContent = STEP_LABELS[i];
    };
    const so = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) show(steps.indexOf(e.target as HTMLElement)); }),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    steps.forEach((s) => so.observe(s));

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      so.disconnect();
      off.forEach((f) => f());
      dots.forEach((d) => d.remove());
      chips.forEach((c) => c.remove());
    };
  }, []);

  return null;
}
