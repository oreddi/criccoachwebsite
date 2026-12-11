'use client';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { NAV, STORE_CTA } from '@/content/site';

/** Sticky light navigation, with a line under it once the page scrolls; a menu button on small screens. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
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
          {NAV.map(n => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
        <span className="navcta">{STORE_CTA}</span>
        <button type="button" className="menubtn" aria-expanded={open} aria-controls="mobilemenu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(o => !o)}>
          <i /><i />
        </button>
      </div>
      <div id="mobilemenu" className="mobilemenu" hidden={!open}>
        <nav aria-label="Main">
          {NAV.map(n => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
        </nav>
        <span className="navcta block">{STORE_CTA}</span>
      </div>
    </header>
  );
}
