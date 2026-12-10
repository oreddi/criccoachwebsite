/*
  Drives a rigged human (Mixamo-style skeleton) from the joint positions in shot.ts.
  Each frame: reset bones to rest, turn the hips and chest to match the hip and shoulder lines,
  then aim each limb bone along the line between two joints. Bone lengths stay the model's own,
  so the body keeps real proportions.
*/
import * as THREE from 'three';
import type { Pose, V3 } from './shot';

const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3();
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion();
const m0 = new THREE.Matrix4(), m1 = new THREE.Matrix4();
const V = (a: V3, out = new THREE.Vector3()) => out.set(a[0], a[1], a[2]);
/* swap left and right joint names (ls <-> rs, le <-> re ...) */
function swapLR<T>(p: Record<string, T>): Record<string, T> {
  const o: Record<string, T> = {};
  for (const k in p) o[k.length === 2 && (k[0] === 'l' || k[0] === 'r') ? (k[0] === 'l' ? 'r' : 'l') + k[1] : k] = p[k];
  return o;
}

const NAMES = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head', 'HeadTop_End', 'LeftShoulder', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightShoulder', 'RightArm', 'RightForeArm', 'RightHand', 'LeftUpLeg', 'LeftLeg', 'LeftFoot', 'LeftToeBase', 'RightUpLeg', 'RightLeg', 'RightFoot', 'RightToeBase'] as const;
type BoneName = typeof NAMES[number];

function frame(side: THREE.Vector3, up: THREE.Vector3, out: THREE.Matrix4) {
  const u = up.clone().normalize();
  const s = side.clone().addScaledVector(u, -side.dot(u)).normalize();
  const n = new THREE.Vector3().crossVectors(s, u);
  return out.makeBasis(s, u, n);
}

export class Rig {
  root: THREE.Object3D;
  b = {} as Record<BoneName, THREE.Bone>;
  rest = new Map<THREE.Bone, THREE.Quaternion>();
  restHips = new THREE.Vector3();
  /** lefty: the pose data's 'l' side is the body's right side (a left-handed batter) */
  lefty: boolean;
  constructor(root: THREE.Object3D, height = 1.78, lefty = false) {
    this.root = root; this.lefty = lefty;
    root.traverse(o => {
      /* end points such as HeadTop_End are not skin joints, so they load as plain nodes */
      const key = o.name.replace(/^mixamorig:?/, '') as BoneName;
      const known = (NAMES as readonly string[]).includes(key);
      if (!(o as THREE.Bone).isBone && !known) return;
      if (known && !this.b[key]) this.b[key] = o as THREE.Bone;
      this.rest.set(o as THREE.Bone, o.quaternion.clone());
    });
    for (const n of NAMES) if (!this.b[n]) throw new Error('Model is missing bone ' + n);
    this.restHips.copy(this.b.Hips.position);
    root.updateMatrixWorld(true);
    const top = this.b.HeadTop_End.getWorldPosition(v1).y;
    const foot = Math.min(this.b.LeftToeBase.getWorldPosition(v2).y, this.b.RightToeBase.getWorldPosition(v3).y);
    const s = height / Math.max(.01, top - foot + .06);
    root.scale.multiplyScalar(s);
    root.updateMatrixWorld(true);
  }
  pos(n: BoneName, out = new THREE.Vector3()) { return this.b[n].getWorldPosition(out); }
  private setWorldQuat(bone: THREE.Bone, wq: THREE.Quaternion) {
    bone.parent!.getWorldQuaternion(q3);
    bone.quaternion.copy(q3.invert().multiply(wq));
    bone.updateMatrixWorld(true);
  }
  private aim(bone: BoneName, child: BoneName, dir: THREE.Vector3) {
    const b = this.b[bone];
    const cur = this.pos(child, v1).sub(this.pos(bone, v2)).normalize();
    q1.setFromUnitVectors(cur, dir.clone().normalize());
    b.getWorldQuaternion(q2);
    this.setWorldQuat(b, q1.multiply(q2));
  }
  private turn(bone: BoneName, s0: THREE.Vector3, u0: THREE.Vector3, s1: THREE.Vector3, u1: THREE.Vector3) {
    frame(s0, u0, m0); frame(s1, u1, m1);
    const R = m1.multiply(m0.transpose());
    q1.setFromRotationMatrix(R);
    this.b[bone].getWorldQuaternion(q2);
    this.setWorldQuat(this.b[bone], q1.multiply(q2));
  }
  /** pose: joint positions (hd, nk, ls, rs, le, re, lw, rw, lh, rh, lk, rk, la, ra); yaw: facing (forward = (-sin, 0, -cos)) */
  set(pose: Pose, yaw: number) {
    const p = this.lefty ? swapLR(pose) : pose;
    for (const [bone, q] of this.rest) bone.quaternion.copy(q);
    this.b.Hips.position.copy(this.restHips);
    this.root.updateMatrixWorld(true);
    const lh = V(p.lh), rh = V(p.rh), ls = V(p.ls), rs = V(p.rs);
    const pv = lh.clone().add(rh).multiplyScalar(.5), sh = ls.clone().add(rs).multiplyScalar(.5);
    /* hips: hip line and spine direction */
    this.turn('Hips',
      this.pos('RightUpLeg').sub(this.pos('LeftUpLeg')), this.pos('Spine2').sub(this.pos('Hips')),
      rh.clone().sub(lh), sh.clone().sub(pv));
    /* put the hip joints where the pose says */
    const mid = this.pos('LeftUpLeg').add(this.pos('RightUpLeg')).multiplyScalar(.5);
    const hipsW = this.pos('Hips').add(pv.clone().sub(mid));
    this.b.Hips.position.copy(this.b.Hips.parent!.worldToLocal(hipsW));
    this.b.Hips.updateMatrixWorld(true);
    /* chest: shoulder line, then neck and head */
    this.turn('Spine1',
      this.pos('RightArm').sub(this.pos('LeftArm')), this.pos('Neck').sub(this.pos('Spine1')),
      rs.clone().sub(ls), V(p.nk).sub(pv));
    this.aim('Neck', 'Head', V(p.hd).sub(V(p.nk)));
    /* arms and legs */
    this.aim('LeftArm', 'LeftForeArm', V(p.le).sub(ls));
    this.aim('LeftForeArm', 'LeftHand', V(p.lw).sub(V(p.le)));
    this.aim('RightArm', 'RightForeArm', V(p.re).sub(rs));
    this.aim('RightForeArm', 'RightHand', V(p.rw).sub(V(p.re)));
    this.aim('LeftUpLeg', 'LeftLeg', V(p.lk).sub(lh));
    this.aim('LeftLeg', 'LeftFoot', V(p.la).sub(V(p.lk)));
    this.aim('RightUpLeg', 'RightLeg', V(p.rk).sub(rh));
    this.aim('RightLeg', 'RightFoot', V(p.ra).sub(V(p.rk)));
    /* feet point forward and a little down */
    const fwd = new THREE.Vector3(-Math.sin(yaw), -.35, -Math.cos(yaw));
    this.aim('LeftFoot', 'LeftToeBase', fwd);
    this.aim('RightFoot', 'RightToeBase', fwd);
  }
  /** joint positions read back from the skeleton, for body lines and labels */
  joints(): Record<string, THREE.Vector3> {
    const P = (n: BoneName) => this.pos(n);
    const head = P('Head').lerp(P('HeadTop_End'), .45);
    const j: Record<string, THREE.Vector3> = {
      hd: head, nk: P('Neck'), ls: P('LeftArm'), rs: P('RightArm'), le: P('LeftForeArm'), re: P('RightForeArm'),
      lw: P('LeftHand'), rw: P('RightHand'), lh: P('LeftUpLeg'), rh: P('RightUpLeg'), lk: P('LeftLeg'), rk: P('RightLeg'),
      la: P('LeftFoot'), ra: P('RightFoot'), pv: P('Hips'),
    };
    return this.lefty ? swapLR(j) : j;
  }
}
