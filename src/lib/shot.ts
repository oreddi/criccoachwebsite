/*
  The shot, ported from the first version (js/main.js) with the same poses, timing, camera path
  and layout. The batter faces +x with his front shoulder towards the bowler (+z), which makes him
  a left-hander: the rig is told so (Rig lefty), so the body stays anatomically correct.
*/
export type V3 = [number, number, number];
export type Pose = Record<string, V3>;

export const cl = (x: number) => Math.min(1, Math.max(0, x));
export const ease = (x: number) => x * x * (3 - 2 * x);
export const lerp = (a: number, b: number, f: number) => a + (b - a) * f;

export const J = ['hd', 'nk', 'ls', 'rs', 'le', 're', 'lw', 'rw', 'lh', 'rh', 'lk', 'rk', 'la', 'ra', 'bt'];
export const JB = J.slice(0, 14);

/* batter key poses (first version) */
const S0: Pose = { hd: [.05, 1.62, .06], nk: [0, 1.48, .02], ls: [0, 1.42, .18], rs: [0, 1.42, -.16], le: [.2, 1.16, .12], re: [.17, 1.12, -.08], lw: [.3, .96, .01], rw: [.29, .9, -.01], lh: [0, .95, .12], rh: [0, .95, -.12], lk: [.09, .5, .2], rk: [.09, .5, -.19], la: [0, .08, .27], ra: [0, .08, -.25], bt: [.34, .08, -.16] };
const mk = (o: Pose): Pose => ({ ...S0, ...o });
const TR0 = mk({ lw: [.27, 1.04, -.04], rw: [.26, .99, -.06], bt: [.22, .28, -.34], ra: [.04, .08, -.31], rk: [.12, .5, -.24], rh: [.01, .95, -.14], hd: [.05, 1.61, .03] });
const BL0 = mk({ lw: [.12, 1.36, -.24], rw: [.1, 1.41, -.29], le: [.24, 1.24, .02], re: [.07, 1.2, -.36], bt: [.02, 2.12, -.62], la: [.03, .17, .33], lk: [.13, .55, .25], ra: [.04, .08, -.31], rk: [.12, .5, -.24], rh: [.01, .95, -.14] });
const ST0 = mk({ hd: [.16, 1.5, .44], nk: [.11, 1.38, .37], ls: [.09, 1.32, .51], rs: [.03, 1.35, .17], le: [.3, 1.36, .36], re: [.15, 1.28, 0], lw: [.24, 1.36, .12], rw: [.2, 1.4, .07], bt: [.05, 1.92, -.6], lh: [.05, .9, .3], rh: [.01, .92, .05], lk: [.25, .5, .62], la: [.2, .08, .74], rk: [.07, .47, -.16], ra: [.04, .08, -.31] });
const CT0 = mk({ hd: [.2, 1.46, .56], nk: [.14, 1.35, .47], ls: [.13, 1.29, .6], rs: [.06, 1.33, .27], le: [.36, 1.17, .62], re: [.24, 1.06, .33], lw: [.4, .9, .62], rw: [.38, .83, .58], bt: [.47, .07, .72], lh: [.07, .88, .34], rh: [.02, .9, .09], lk: [.26, .49, .64], la: [.2, .08, .74], rk: [.08, .46, -.12], ra: [.04, .1, -.3] });
const FT0 = mk({ hd: [.21, 1.47, .57], nk: [.15, 1.36, .48], ls: [.16, 1.31, .6], rs: [.12, 1.34, .3], le: [.47, 1.52, .62], re: [.36, 1.43, .44], lw: [.33, 1.74, .58], rw: [.3, 1.72, .52], bt: [-.05, 1.94, -.08], lh: [.08, .88, .35], rh: [.05, .9, .12], lk: [.27, .49, .65], la: [.2, .08, .74], rk: [.1, .4, -.02], ra: [.05, .14, -.22] });
export const S = S0, TR = TR0, BL = BL0, ST = ST0, CT = CT0, FT = FT0;
export const BATTER_YAW = -Math.PI / 2; // forward is +x

const K: [number, Pose][] = [[0, S], [.8, S], [1.25, TR], [1.75, BL], [2.15, ST], [2.45, CT], [3, FT], [3.8, FT], [4.8, S]];
export const CYC = 4.8;
export const mix = (A: Pose, B: Pose, f: number, keys: string[]): Pose => {
  const o: Pose = {};
  for (const j of keys) o[j] = A[j].map((v, n) => v + (B[j][n] - v) * f) as V3;
  return o;
};
export function pose(t: number): Pose {
  let i = 0;
  while (i < K.length - 2 && t >= K[i + 1][0]) i++;
  const [a, A] = K[i], [b, B] = K[i + 1];
  return mix(A, B, ease(cl((t - a) / (b - a))), J);
}

/* bowler, fielders, keeper, umpire: local poses, forward is -z, anatomically correct */
const RA: Pose = { hd: [0, 1.7, -.12], nk: [0, 1.53, -.06], ls: [-.18, 1.47, -.04], rs: [.18, 1.47, -.04], le: [-.24, 1.22, -.22], re: [.24, 1.22, .14], lw: [-.2, 1.02, -.36], rw: [.22, 1, .3], lh: [-.1, .98, 0], rh: [.1, .98, 0], lk: [-.1, .6, -.3], rk: [.1, .56, .16], la: [-.1, .14, -.46], ra: [.1, .32, .36] };
const RB: Pose = { hd: [0, 1.7, -.12], nk: [0, 1.53, -.06], ls: [-.18, 1.47, -.04], rs: [.18, 1.47, -.04], le: [-.24, 1.22, .14], re: [.24, 1.22, -.22], lw: [-.22, 1, .3], rw: [.2, 1.02, -.36], lh: [-.1, .98, 0], rh: [.1, .98, 0], lk: [-.1, .56, .16], rk: [.1, .6, -.3], la: [-.1, .32, .36], ra: [.1, .14, -.46] };
const DL: Pose = { hd: [0, 1.7, -.15], nk: [0, 1.53, -.03], ls: [0, 1.5, -.2], rs: [0, 1.45, .18], le: [0, 1.8, -.26], re: [.05, 1.15, .35], lw: [0, 2.06, -.22], rw: [.05, .92, .46], lh: [0, 1, -.1], rh: [0, 1, .1], lk: [-.05, .76, -.26], rk: [.05, .55, .05], la: [-.05, .42, -.32], ra: [.05, .08, .1] };
const RL: Pose = { hd: [0, 1.62, -.5], nk: [0, 1.48, -.4], ls: [-.12, 1.42, -.45], rs: [.15, 1.5, -.32], le: [-.25, 1.15, -.45], re: [.18, 1.85, -.38], lw: [-.2, .92, -.25], rw: [.2, 2.2, -.42], lh: [-.02, .98, -.35], rh: [.05, .98, -.1], lk: [-.05, .52, -.6], rk: [.08, .55, .15], la: [-.05, .08, -.75], ra: [.1, .18, .35] };
const FL: Pose = { hd: [0, 1.52, -.78], nk: [0, 1.4, -.65], ls: [-.15, 1.36, -.6], rs: [.12, 1.38, -.68], le: [-.3, 1.2, -.35], re: [-.05, 1.15, -.65], lw: [-.3, 1, -.2], rw: [-.25, .85, -.75], lh: [-.03, .96, -.5], rh: [.07, .96, -.45], lk: [-.05, .5, -.75], rk: [.1, .6, -.35], la: [-.05, .08, -.8], ra: [.15, .35, -.3] };
export const CR: Pose = { hd: [0, 1.45, -.15], nk: [0, 1.3, -.1], ls: [-.18, 1.25, -.08], rs: [.18, 1.25, -.08], le: [-.22, 1, -.2], re: [.22, 1, -.2], lw: [-.12, .78, -.32], rw: [.12, .78, -.32], lh: [-.12, .85, .05], rh: [.12, .85, .05], lk: [-.2, .48, -.15], rk: [.2, .48, -.15], la: [-.22, .08, 0], ra: [.22, .08, 0] };
export const KP: Pose = { hd: [0, 1, -.2], nk: [0, .88, -.15], ls: [-.18, .85, -.1], rs: [.18, .85, -.1], le: [-.2, .62, -.28], re: [.2, .62, -.28], lw: [-.08, .45, -.42], rw: [.08, .45, -.42], lh: [-.15, .55, .05], rh: [.15, .55, .05], lk: [-.28, .38, -.25], rk: [.28, .38, -.25], la: [-.25, .06, 0], ra: [.25, .06, 0] };
export const UP: Pose = { hd: [0, 1.68, 0], nk: [0, 1.52, 0], ls: [-.19, 1.46, 0], rs: [.19, 1.46, 0], le: [-.23, 1.18, .02], re: [.23, 1.18, .02], lw: [-.2, .92, -.04], rw: [.2, .92, -.04], lh: [-.1, .97, 0], rh: [.1, .97, 0], lk: [-.11, .52, 0], rk: [.11, .52, 0], la: [-.11, .08, 0], ra: [.11, .08, 0] };

export const world = (off: Pose, root: V3, yaw: number): Pose => {
  const c = Math.cos(yaw), s = Math.sin(yaw), o: Pose = {};
  for (const k in off) { const p = off[k]; o[k] = [root[0] + p[0] * c + p[2] * s, root[1] + p[1], root[2] - p[0] * s + p[2] * c]; }
  return o;
};
const BOWLER_X = .35;
export function bowler(t: number): { off: Pose; root: V3; yaw: number } {
  let z: number, off: Pose, yaw = 0;
  const run = (f: number) => mix(RA, RB, (1 - Math.cos(f * 2 * Math.PI)) / 2, JB);
  if (t < 1.25) { z = 31 - t / 1.25 * 10.3; off = run(t * 2.4); }
  else if (t < 1.5) { const u = (t - 1.25) / .25; z = 20.7 - u * .8; off = mix(RA, DL, ease(u), JB); }
  else if (t < 1.62) { const u = (t - 1.5) / .12; z = 19.9 - u * .4; off = mix(DL, RL, ease(u), JB); }
  else if (t < 2.3) { const u = (t - 1.62) / .68; z = 19.5 - u * 1.4; off = mix(RL, FL, ease(u), JB); }
  else if (t < 3) { z = 18.1; off = mix(FL, UP, ease(cl((t - 2.6) / .4)), JB); }
  else { const u = (t - 3) / 1.8; z = 18.1 + 12.9 * u; off = run(t * 1.9); yaw = Math.PI * ease(cl((t - 3) / .25)) + Math.PI * ease(cl((t - 4.55) / .25)); }
  return { off, root: [BOWLER_X, 0, z], yaw };
}
const REL = (() => { const b = bowler(1.62); return world(b.off, b.root, b.yaw).rw; })();
export const CON: V3 = [.47, .3, .72];
export function ballAt(t: number): V3 | null {
  if (t >= 1.62 && t < 2.45) {
    const u = (t - 1.62) / .83, z = REL[2] + (CON[2] - REL[2]) * u, bz = 4.6, x = REL[0] + (CON[0] - REL[0]) * u;
    return [x, z > bz ? .04 + (REL[1] - .04) * (z - bz) / (REL[2] - bz) : .04 + (CON[1] - .04) * (bz - z) / (bz - CON[2]), z];
  }
  if (t >= 2.45 && t < 3.45) { const k = t - 2.45; return [CON[0] + k * 14.5, Math.max(.04, CON[1] + k * 1.4 - k * k * 3), CON[2] + k * 10.5]; }
  return null;
}

/* fielders [x, z, pose], keeper first */
export const FIELD: [number, number, 'KP' | 'CR'][] = [[0, -2.9, 'KP'], [1.4, -3.9, 'CR'], [3.4, -3.4, 'CR'], [13, 1.5, 'CR'], [15.3, 11.8, 'CR'], [5.5, 18, 'CR'], [-5.5, 18, 'CR'], [-14, 2, 'CR'], [-13, -13, 'CR'], [17, -17, 'CR']];
export const UMPIRE: V3 = [-1.1, 0, 22.2];

/* the eight moments: name, from, to, joint, sample score, words */
export type Moment = [string, number, number, string, number, string];
export const MOM: Moment[] = [
  ['Stance', 0, .6, 'ra', 4, 'Feet shoulder-width apart, knees soft, weight on the balls of the feet.'],
  ['Head position', .6, .85, 'hd', 4, 'Eyes level and head still, over the off stump as the bowler runs in.'],
  ['Trigger', .85, 1.3, 'ra', 3, 'A small back-and-across step that gets you set before the ball.'],
  ['Backlift', 1.3, 1.85, 'bt', 3, 'The bat goes up straight as the bowler lets go.'],
  ['Footwork', 1.85, 2.3, 'la', 2, 'The front foot strides to the line of the ball, head leading.'],
  ['Contact', 2.3, 2.75, 'bt', 4, 'Head over the ball, front elbow high, full face of the bat.'],
  ['Follow-through', 2.75, 3.1, 'lw', 4, 'Hands finish high and the bat follows the line of the ball.'],
  ['Balance', 3.1, 3.6, 'pv', 3, 'Weight stays forward and the finish holds still.'],
];

/* row of score poses: Stance on the left as seen from the camera at +x */
export const GP: [Pose, string, number][] = [[S, 'Stance', 4], [BL, 'Backlift', 3], [ST, 'Footwork', 2], [CT, 'Contact', 4], [FT, 'Follow-through', 4]];
export const GZ = [3.2, 2, .8, -.4, -1.6];

/* progress chart: Week 1 on the left as seen from the camera at +x */
export const WK = [2.6, 2.8, 2.7, 3.0, 3.2, 3.1, 3.5, 3.8];
export const CHART_X = -4.2;
export const bz = (i: number) => 1 + (7 - i) * 1.1;

/* camera path: [chapter progress, position, look-at] */
const CAM0: [number, V3, V3][] = [
  [0, [2.1, 1.35, 2.5], [.12, 1.12, .3]],
  [1, [3.7, 1.3, .45], [.15, 1.02, .35]],
  [1.5, [3.6, 1.45, 1.4], [.15, 1.02, .35]],
  [2, [3.2, 1.5, 2.4], [.15, 1.05, .4]],
  [2.35, [7.4, 1.65, 1.0], [0, 1.0, 1.0]],
  [2.85, [7.0, 1.6, 1.0], [0, 1.0, 1.0]],
  [3.2, [4.8, 2.3, 4.85], [-4.2, 1.05, 4.85]],
  [3.85, [4.3, 2.9, 4.85], [-4.2, 1.15, 4.85]],
  [4.3, [-5.5, 3.2, -5.5], [0, 1.1, 3]],
  [5, [46, 52, -40], [0, 0, 9]],
  [6, [62, 58, 8], [0, 0, 9]],
  [7, [-34, 16, 46], [0, 1.5, 9]],
  [8, [-12, 4.5, -22], [0, 1.2, 4]],
  [9, [6, 3, -14], [0, 1.2, 2]],
];
export const CAM = CAM0;
export function camAt(g: number): [V3, V3] {
  let i = 0;
  while (i < CAM.length - 2 && g >= CAM[i + 1][0]) i++;
  const [a, P, L] = CAM[i], [b, P2, L2] = CAM[i + 1], f = ease(cl((g - a) / (b - a)));
  return [P.map((v, n) => lerp(v, P2[n], f)) as V3, L.map((v, n) => lerp(v, L2[n], f)) as V3];
}

/* shared, per-frame state (written by scroll, read by the 3D scene and labels) */
import type { PerspectiveCamera, Vector3 } from 'three';
export const store: {
  g: number; drag: number; reduce: boolean; t: number;
  joints?: Record<string, Vector3>; camera?: PerspectiveCamera; bars?: number[]; ghostTops?: Vector3[];
} = { g: 0, drag: 0, reduce: false, t: 0 };
