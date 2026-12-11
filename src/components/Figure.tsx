import type { PoseKey } from '@/content/site';

/* Pictogram-style batter, one pose per moment, facing right (towards the bowler).
   Drawn in a 120 x 140 box with the ground at y = 132. The thin lines and dots on top are the body lines. */

export type P = readonly [number, number];
export type Pose = { head: P; sh: P; el: P; hd: P; hip: P; fk: P; fa: P; bk: P; ba: P; bt: P; ball?: P };

const FRONT_LEGS = { fk: [82, 100], fa: [92, 128], bk: [52, 103], ba: [42, 128] } as const;

export const POSES: Record<PoseKey, Pose> = {
  stance: { head: [66, 26], sh: [63, 43], el: [72, 60], hd: [68, 77], hip: [55, 77], fk: [68, 102], fa: [70, 128], bk: [50, 102], ba: [48, 128], bt: [76, 124] },
  head: { head: [69, 25], sh: [64, 43], el: [73, 60], hd: [69, 77], hip: [55, 77], fk: [68, 102], fa: [70, 128], bk: [50, 102], ba: [48, 128], bt: [77, 124] },
  trigger: { head: [65, 26], sh: [62, 43], el: [71, 57], hd: [66, 72], hip: [53, 77], fk: [66, 102], fa: [69, 128], bk: [46, 102], ba: [42, 128], bt: [72, 114] },
  backlift: { head: [66, 26], sh: [62, 43], el: [67, 54], hd: [56, 50], hip: [54, 77], fk: [66, 102], fa: [69, 128], bk: [46, 102], ba: [42, 128], bt: [36, 20] },
  footwork: { head: [75, 29], sh: [70, 45], el: [69, 56], hd: [58, 51], hip: [60, 79], fk: [80, 101], fa: [90, 128], bk: [50, 103], ba: [42, 128], bt: [40, 19] },
  contact: { head: [83, 33], sh: [76, 49], el: [87, 60], hd: [85, 80], hip: [62, 81], ...FRONT_LEGS, bt: [101, 123], ball: [108, 119] },
  follow: { head: [79, 29], sh: [72, 45], el: [85, 41], hd: [81, 27], hip: [62, 79], ...FRONT_LEGS, bt: [60, 7] },
  balance: { head: [75, 26], sh: [70, 42], el: [81, 38], hd: [77, 25], hip: [64, 77], fk: [82, 101], fa: [90, 128], bk: [57, 102], ba: [51, 124], bt: [52, 10] },
};

export const lerp = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

export default function Figure({ pose, shape, tone = 'light', lines = true, ground = true, focus, className }: {
  pose: PoseKey;
  /** A pose given point by point, used while the figure is moving between poses. */
  shape?: Pose; tone?: 'light' | 'dark'; lines?: boolean; ground?: boolean;
  /** Draws a ring round the part of the body this moment is about. */
  focus?: 'head' | 'feet' | 'hands';
  className?: string;
}) {
  const p = shape ?? POSES[pose];
  const near = tone === 'dark' ? '#E9F0EC' : '#1B3352';
  const far = tone === 'dark' ? '#9DB5A9' : '#5B7598';
  const bat = tone === 'dark' ? '#E2C48E' : '#C59A5B';
  const ov = tone === 'dark' ? '#0E7A4F' : '#9FE3BC';
  const el2 = [(p.sh[0] + p.hd[0]) / 2 - 6, (p.sh[1] + p.hd[1]) / 2 + 5] as const;
  const L = (a: P, b: P, w: number, c: string) => <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  const blade0 = lerp(p.hd, p.bt, 0.3);
  const joints: P[] = [p.sh, p.el, p.hd, p.hip, p.fk, p.fa, p.bk, p.ba];
  const ring = focus === 'head' ? p.head : focus === 'feet' ? lerp(p.fa, p.ba, 0.5) : focus === 'hands' ? p.hd : undefined;
  return (
    <svg className={className ? `figure ${className}` : 'figure'} viewBox="0 0 120 140" aria-hidden="true">
      {ground && <line x1="14" y1="132.5" x2="112" y2="132.5" stroke={tone === 'dark' ? 'rgba(255,255,255,.14)' : 'rgba(21,34,56,.12)'} strokeWidth="1.5" />}
      {/* far side of the body */}
      {L(p.hip, p.bk, 10.5, far)}{L(p.bk, p.ba, 9, far)}{L(p.ba, [p.ba[0] - 2, p.ba[1] + 2], 6, far)}{L(p.ba, [p.ba[0] + 7, p.ba[1] + 2.5], 5.5, far)}
      {L(p.sh, el2, 7, far)}{L(el2, p.hd, 6, far)}
      {/* bat */}
      {L(p.hd, blade0, 3.4, '#6B4F2A')}{L(blade0, p.bt, 6.5, bat)}
      {/* near side */}
      {L(p.hip, p.fk, 11, near)}{L(p.fk, p.fa, 9.5, near)}{L(p.fa, [p.fa[0] + 7.5, p.fa[1] + 2.5], 5.5, near)}
      {L(p.sh, p.hip, 15, near)}
      {L(p.sh, p.el, 7.5, near)}{L(p.el, p.hd, 6.5, near)}
      <circle cx={p.hd[0]} cy={p.hd[1]} r="4" fill={near} />
      <circle cx={p.head[0]} cy={p.head[1]} r="9.5" fill={near} />
      {L([p.head[0] + 3, p.head[1] + 1.5], [p.head[0] + 11.5, p.head[1] + 2.5], 2.6, near)}
      {p.ball && <circle cx={p.ball[0]} cy={p.ball[1]} r="3.4" fill="#E2552B" />}
      {lines && (
        <g className="ov" stroke={ov} strokeWidth="1.6" strokeLinecap="round" fill="none">
          {[[p.sh, p.el], [p.el, p.hd], [p.sh, p.hip], [p.hip, p.fk], [p.fk, p.fa], [p.hip, p.bk], [p.bk, p.ba]].map(([a, b], i) => (
            <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} pathLength={1} />
          ))}
          {joints.map((j, i) => <circle key={i} cx={j[0]} cy={j[1]} r="2" fill="#fff" stroke={ov} strokeWidth="1.2" />)}
        </g>
      )}
      {ring && <circle className="focus" cx={ring[0]} cy={ring[1]} r={focus === 'feet' ? 16 : 14} fill="none" stroke="#E2552B" strokeWidth="1.6" strokeDasharray="3 3" />}
    </svg>
  );
}
