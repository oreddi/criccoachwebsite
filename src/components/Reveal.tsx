'use client';
import { useEffect } from 'react';

/** Plays each section's entrance once, when it is well on screen. Does nothing for people who ask for less motion. */
export default function Reveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      els.forEach(e => e.classList.add('in'));
      return;
    }
    document.documentElement.classList.add('rv');
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, []);
  return null;
}
