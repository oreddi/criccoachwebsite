'use client';
import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useProgress } from '@react-three/drei';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Scene from './Scene';
import { store } from '@/lib/shot';

gsap.registerPlugin(ScrollTrigger);

function Loader() {
  const { progress, active } = useProgress();
  const [gone, setGone] = useState(false);
  useEffect(() => { if (!active && progress >= 100) { const id = setTimeout(() => setGone(true), 700); return () => clearTimeout(id); } }, [active, progress]);
  if (gone) return null;
  return (
    <div id="load" style={{ opacity: !active && progress >= 100 ? 0 : 1 }}>
      <div><b>CricCoach</b>Setting up the ground · {Math.round(progress)}%<i><s style={{ width: `${progress}%` }} /></i></div>
    </div>
  );
}

export default function Experience() {
  const [small] = useState(() => innerWidth < 700);
  const [vis, setVis] = useState(true);
  const [webgl] = useState(() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } });

  useEffect(() => {
    store.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* scroll is the one source of truth: each chapter section reports its progress */
    const secs = Array.from(document.querySelectorAll<HTMLElement>('#story .ch'));
    const triggers = secs.map((el, i) => ScrollTrigger.create({
      trigger: el, start: 'top top', end: 'bottom 60%',
      onUpdate: s => { if (s.isActive) store.g = i + s.progress; },
      onLeave: () => { store.g = Math.max(store.g, i + 1); },
      onLeaveBack: () => { if (i === 0) store.g = 0; },
    }));
    const story = document.getElementById('story')!;
    const io = new IntersectionObserver(es => setVis(es[0].isIntersecting)); io.observe(story);
    /* sideways drag turns the view a little and springs back */
    let drag = false, lx = 0;
    const cv = document.getElementById('stage')!;
    const down = (e: PointerEvent) => { drag = true; lx = e.clientX; };
    const move = (e: PointerEvent) => { if (!drag) return; store.drag = Math.max(-1.4, Math.min(1.4, store.drag - (e.clientX - lx) * .006)); lx = e.clientX; };
    const upf = () => { drag = false; };
    cv.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', upf); addEventListener('pointercancel', upf);
    const spring = setInterval(() => { if (!drag) store.drag *= .9; }, 30);
    return () => { triggers.forEach(t => t.kill()); io.disconnect(); cv.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', upf); removeEventListener('pointercancel', upf); clearInterval(spring); };
  }, []);

  return (
    <>
      <div id="stage" aria-hidden="true" style={{ display: webgl ? undefined : 'none' }}>
        {webgl && (
          <Canvas shadows={!small} frameloop={vis ? 'always' : 'never'} dpr={small ? [1, 1.5] : [1, 2]} gl={{ antialias: false, powerPreference: 'high-performance' }}
            camera={{ fov: 36, near: .05, far: 900, position: [2.1, 1.35, 2.5] }}>
            <Suspense fallback={null}><Scene small={small} /></Suspense>
          </Canvas>
        )}
      </div>
      <div id="hud" style={{ display: vis ? undefined : 'none' }}><svg id="hs" /></div>
      {webgl && <Loader />}
    </>
  );
}
