/* Temporary CricCoach identity: a "C" drawn as the arc of a bat swing, cut into eight steps
   (the eight moments of a shot), ending at the ball. Swap this one file to change the brand everywhere. */

const R = 11, C = 16;
const pt = (deg: number, r = R) => [C + r * Math.cos((deg * Math.PI) / 180), C + r * Math.sin((deg * Math.PI) / 180)];
/** The eight arc steps, from the top of the C round to the bottom. */
export const ARC = Array.from({ length: 8 }, (_, i) => {
  const a0 = -40 - i * 35.5, a1 = a0 - 27;
  const [x0, y0] = pt(a0), [x1, y1] = pt(a1);
  return { d: `M${x0.toFixed(2)} ${y0.toFixed(2)}A${R} ${R} 0 0 0 ${x1.toFixed(2)} ${y1.toFixed(2)}`, o: 0.35 + (i * 0.65) / 7 };
});

export function LogoMark({ size = 32, tone = 'light' }: { size?: number; tone?: 'light' | 'dark' }) {
  const arc = tone === 'dark' ? '#9FE3BC' : '#0E7A4F';
  const [bx, by] = pt(8, R);
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="logomark">
      {ARC.map((s, i) => <path key={i} d={s.d} stroke={arc} strokeOpacity={s.o} strokeWidth="3.6" strokeLinecap="round" fill="none" />)}
      <circle cx={bx} cy={by} r="3.4" fill="#E2552B" />
    </svg>
  );
}

export default function Logo({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <span className={`logo ${tone}`}>
      <LogoMark tone={tone} />
      <span className="wordmark">Cric<b>Coach</b></span>
    </span>
  );
}
