import { ImageResponse } from 'next/og';
import { ARC } from '@/components/Logo';

export const alt = 'CricCoach: every moment of your shot, scored. Coming soon to the App Store.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The picture shown when the site is shared on X. */
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: 'linear-gradient(135deg, #0B1F1A 0%, #10302A 60%, #0E3B2C 100%)', color: '#fff', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            {ARC.map((s, i) => <path key={i} d={s.d} stroke="#9FE3BC" strokeOpacity={s.o} strokeWidth="3.6" strokeLinecap="round" fill="none" />)}
            <circle cx="26.9" cy="17.5" r="3.4" fill="#E2552B" />
          </svg>
          <span style={{ fontSize: 40, fontWeight: 700 }}>CricCoach</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <span style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Every moment of your shot, scored.</span>
          <span style={{ fontSize: 30, color: '#B9CCC2' }}>Cricket batting analysis, moment by moment. Coming soon to the App Store.</span>
        </div>
      </div>
    ),
    size,
  );
}
