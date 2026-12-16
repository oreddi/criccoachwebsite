import { ImageResponse } from 'next/og';
import { ARC } from '@/components/Logo';

export const alt = 'CricCoach: bat better than yesterday. Coming soon to the App Store.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The picture shown when the site is shared on X. */
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#ffffff', color: '#111418', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            {ARC.map((s, i) => <path key={i} d={s.d} stroke="#111418" strokeOpacity={s.o} strokeWidth="3.6" strokeLinecap="round" fill="none" />)}
            <circle cx="26.9" cy="17.5" r="3.4" fill="#E8913A" />
          </svg>
          <span style={{ fontSize: 40, fontWeight: 700 }}>CricCoach</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <span style={{ fontSize: 96, fontWeight: 800, lineHeight: 1.0, letterSpacing: -3, display: 'flex' }}>Bat better than yesterday<span style={{ color: '#E8913A' }}>.</span></span>
          <span style={{ fontSize: 30, color: '#6B7280' }}>Film a shot. See what went well and the one thing to work on next. Coming soon to the App Store.</span>
        </div>
      </div>
    ),
    size,
  );
}
