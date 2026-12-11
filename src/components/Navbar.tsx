'use client';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { NAV, STORE_CTA } from '@/content/site';

/** Sticky light navigation: a green line fills as the page scrolls, and the link for the section on screen lights up. A menu button on small screens. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState('');
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setSolid(window.scrollY > 24);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => {
    const ids = NAV.map(n => n.href.slice(1));
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open]);
  const tone = 'light';
  return (
    <header className={`nav ${tone}${solid || open ? ' solid' : ''}${open ? ' open' : ''}`}>
      <div className="wrap navin">
        <a href="#top" className="navlogo" aria-label="CricCoach, back to top"><Logo tone={tone} /></a>
        <nav aria-label="Main" className="navlinks">
          {NAV.map(n => <a key={n.href} href={n.href} className={active === n.href.slice(1) ? 'on' : undefined} aria-current={active === n.href.slice(1) ? 'true' : undefined}>{n.label}</a>)}
        </nav>
        <span className="navcta">{STORE_CTA}</span>
        <button type="button" className="menubtn" aria-expanded={open} aria-controls="mobilemenu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(o => !o)}>
          <i /><i />
        </button>
      </div>
      <span className="navbar-progress" ref={bar} aria-hidden="true" />
      <div id="mobilemenu" className="mobilemenu" hidden={!open}>
        <nav aria-label="Main">
          {NAV.map(n => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
        </nav>
        <span className="navcta block">{STORE_CTA}</span>
      </div>
    </header>
  );
}
