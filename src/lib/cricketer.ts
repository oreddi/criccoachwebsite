/*
  Turns the rigged human model into a cricketer: whites, skin, shoes, and gear (helmet with grille,
  pads, gloves, cap or umpire's hat) fixed to the bones, so the gear follows every movement.
  Gear is built around the model in its rest pose and then attached to the bone it sits on.
*/
import * as THREE from 'three';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Rig } from './rig';

export type Role = 'batter' | 'keeper' | 'bowler' | 'fielder' | 'umpire';
export type Cricketer = { rig: Rig; root: THREE.Object3D; mats: THREE.MeshStandardMaterial[] };

const COL = {
  white: 0xf2efe6, cream: 0xe6e1d3, skin: 0xb07a55, shoe: 0xdedede, navy: 0x1d2d55,
  umpTrousers: 0x23262e, steel: 0x9aa3ad, orange: 0xf39a2e, glove: 0xf4f4f0,
};
type Palette = { shirt: number; sleeve: number; trousers: number; skin: number; shoe: number };
const PAL: Record<Role, Palette> = {
  batter: { shirt: COL.white, sleeve: COL.white, trousers: COL.cream, skin: COL.skin, shoe: COL.shoe },
  keeper: { shirt: COL.white, sleeve: COL.white, trousers: COL.cream, skin: COL.skin, shoe: COL.shoe },
  bowler: { shirt: COL.white, sleeve: COL.skin, trousers: COL.cream, skin: COL.skin, shoe: COL.shoe },
  fielder: { shirt: COL.white, sleeve: COL.skin, trousers: COL.cream, skin: COL.skin, shoe: COL.shoe },
  umpire: { shirt: COL.white, sleeve: COL.white, trousers: COL.umpTrousers, skin: COL.skin, shoe: 0x202020 },
};

/* which part of the outfit a bone belongs to */
function region(bone: string, p: Palette) {
  const n = bone.replace(/^mixamorig:?/, '');
  if (/Head|Neck|Eye|Hand/.test(n)) return p.skin;
  if (/Foot|Toe/.test(n)) return p.shoe;
  if (/ForeArm/.test(n)) return p.sleeve;
  if (/Hips|UpLeg|Leg/.test(n)) return p.trousers;
  return p.shirt;
}

/* one painted copy of each mesh geometry per palette, shared by everyone wearing it */
const painted = new Map<string, THREE.BufferGeometry>();
function paint(mesh: THREE.SkinnedMesh, role: Role) {
  const key = mesh.geometry.uuid + role;
  let geo = painted.get(key);
  if (!geo) {
    geo = mesh.geometry.clone();
    const si = geo.getAttribute('skinIndex'), sw = geo.getAttribute('skinWeight');
    const cols = new Float32Array(si.count * 3), c = new THREE.Color();
    const names = mesh.skeleton.bones.map(b => b.name);
    for (let i = 0; i < si.count; i++) {
      let best = 0, bw = -1;
      for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > bw) { bw = w; best = si.getComponent(i, k); } }
      c.setHex(region(names[best] ?? '', PAL[role]), THREE.SRGBColorSpace);
      cols.set([c.r, c.g, c.b], i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    reshape(geo, mesh);
    painted.set(key, geo);
  }
  mesh.geometry = geo;
}

/*
  A more masculine build: broader chest and shoulders, slimmer hips and thighs, thicker arms and neck.
  Each vertex is moved in the bind pose by every bone that moves it, weighted the same way the
  skin is, so the body stays smooth.
*/
const sstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function reshape(geo: THREE.BufferGeometry, mesh: THREE.SkinnedMesh) {
  const bones = mesh.skeleton.bones.map(b => b.name.replace(/^mixamorig:?/, ''));
  const at = mesh.skeleton.boneInverses.map(m => new THREE.Vector3().setFromMatrixPosition(m.clone().invert()));
  const B = (n: string) => at[bones.indexOf(n)];
  const hips = B('Hips'), head = B('Head'), lArm = B('LeftArm'), rArm = B('RightArm');
  if (!hips || !head || !lArm || !rArm) return;
  const up = head.clone().sub(hips).normalize();
  const lat = lArm.clone().sub(rArm); lat.addScaledVector(up, -lat.dot(up)).normalize();
  const fwd = new THREE.Vector3().crossVectors(lat, up);
  const shoulderH = lArm.clone().sub(hips).dot(up);
  const child: Record<string, string> = { LeftArm: 'LeftForeArm', RightArm: 'RightForeArm', LeftForeArm: 'LeftHand', RightForeArm: 'RightHand', LeftUpLeg: 'LeftLeg', RightUpLeg: 'RightLeg', Neck: 'Head' };
  const pos = geo.getAttribute('position'), si = geo.getAttribute('skinIndex'), sw = geo.getAttribute('skinWeight');
  const bind = mesh.bindMatrix, unbind = mesh.bindMatrixInverse;
  const v = new THREE.Vector3(), d = new THREE.Vector3(), out = new THREE.Vector3(), r = new THREE.Vector3();
  /* radial scale around a bone's axis, f0 at the bone's start, f1 at its end */
  const radial = (n: string, f0: number, f1: number) => {
    const a = B(n), b = B(child[n]); const ax = b.clone().sub(a); const L = ax.length(); ax.normalize();
    const s = Math.min(1, Math.max(0, v.clone().sub(a).dot(ax) / L));
    const p = a.clone().addScaledVector(ax, s * L);
    return r.copy(v).sub(p).multiplyScalar(f0 + (f1 - f0) * s).add(p);
  };
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).applyMatrix4(bind);
    out.set(0, 0, 0);
    for (let k = 0; k < 4; k++) {
      const w = sw.getComponent(i, k); if (w <= 0) continue;
      const n = bones[si.getComponent(i, k)] ?? '';
      if (/^(Hips|Spine\d?|LeftShoulder|RightShoulder)$/.test(n)) {
        /* torso: narrow at the hips, wide at the chest and shoulders */
        d.copy(v).sub(hips); const h = d.dot(up), x = d.dot(lat), z = d.dot(fwd);
        const t = sstep(.05 * shoulderH, .8 * shoulderH, h), top = sstep(.85 * shoulderH, 1.1 * shoulderH, h);
        const fx = .8 + .35 * t - .08 * top, fz = .76 + .32 * t - .06 * top; // flat seat, deep chest, rounded shoulder tops
        r.copy(hips).addScaledVector(up, h).addScaledVector(lat, x * fx).addScaledVector(fwd, z * fz);
      } else if (/^(Left|Right)UpLeg$/.test(n)) radial(n, .78, 1.0);
      else if (/^(Left|Right)Arm$/.test(n)) radial(n, 1.24, 1.12);
      else if (/^(Left|Right)ForeArm$/.test(n)) radial(n, 1.14, 1.04);
      else if (n === 'Neck') radial(n, 1.2, 1.1);
      else r.copy(v);
      out.addScaledVector(r, w);
    }
    out.applyMatrix4(unbind);
    pos.setXYZ(i, out.x, out.y, out.z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
}

const std = (color: number, o: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: .7, metalness: 0, transparent: true, ...o });

/* shared gear shapes */
const G = {
  shell: new THREE.SphereGeometry(1, 32, 18, 0, Math.PI * 2, 0, Math.PI * .6),
  peak: new THREE.CylinderGeometry(1, 1, 1, 24, 1, false, -Math.PI * .32, Math.PI * .64),
  ear: new THREE.CylinderGeometry(1, 1, 1, 18),
  roll: new THREE.CylinderGeometry(1, 1, 1, 16),
  rib: new THREE.CylinderGeometry(1, 1, 1, 6),
  brim: new THREE.CylinderGeometry(1, 1, 1, 28),
};
function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, shadow = true) {
  const m = new THREE.Mesh(geo, mat); m.castShadow = shadow; m.frustumCulled = false; return m;
}
/* orient y along dir, z towards face */
function orient(o: THREE.Object3D, dir: THREE.Vector3, face: THREE.Vector3) {
  const y = dir.clone().normalize(), z = face.clone().addScaledVector(y, -face.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}

export function makeCricketer(src: THREE.Object3D, role: Role, parent: THREE.Object3D, opts: { lefty?: boolean; tint?: number } = {}): Cricketer {
  const root = cloneSkinned(src);
  const body = std(0xffffff, { vertexColors: true, roughness: .82 });
  if (opts.tint) { body.emissive.setHex(opts.tint); body.emissiveIntensity = .35; }
  root.traverse(o => {
    const m = o as THREE.SkinnedMesh;
    if (m.isSkinnedMesh) { paint(m, role); m.material = body; m.castShadow = true; m.frustumCulled = false; }
  });
  parent.add(root);
  root.updateMatrixWorld(true);
  const rig = new Rig(root, role === 'umpire' ? 1.76 : 1.8, opts.lefty);
  root.updateMatrixWorld(true);
  const mats = [body];
  const P = (n: Parameters<Rig['pos']>[0]) => rig.pos(n);
  const upV = new THREE.Vector3(0, 1, 0);
  const side = P('RightUpLeg').sub(P('LeftUpLeg')).normalize();
  const fwd = new THREE.Vector3().crossVectors(upV, side).normalize();
  const head = P('Head').lerp(P('HeadTop_End'), .5);
  const attach = (bone: Parameters<Rig['pos']>[0], o: THREE.Object3D) => { o.updateMatrixWorld(true); rig.b[bone].attach(o); };
  const add = (o: THREE.Object3D) => { root.parent!.add(o); return o; };

  const helmet = () => {
    const navy = std(COL.navy, { roughness: .35, metalness: .25 }), steel = std(COL.steel, { roughness: .3, metalness: .8 });
    mats.push(navy, steel);
    const g = add(new THREE.Group());
    const c = head.clone().addScaledVector(upV, .02).addScaledVector(fwd, -.005);
    const shell = mesh(G.shell, navy); shell.scale.set(.13, .14, .145); shell.position.copy(c).addScaledVector(upV, -.025); orient(shell, upV, fwd); g.add(shell);
    const peak = mesh(G.peak, navy); peak.scale.set(.15, .012, .17); peak.position.copy(c).addScaledVector(upV, -.03).addScaledVector(fwd, .015); orient(peak, upV, fwd); g.add(peak);
    /* grille: three bars curving round the face, one down the middle */
    for (const [dy, r] of [[-.065, .15], [-.105, .14], [-.145, .12]] as const) {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 12; i++) { const a = Math.PI * (.12 + .76 * i / 12); pts.push(c.clone().addScaledVector(upV, dy).addScaledVector(side, Math.cos(a) * r * .95).addScaledVector(fwd, Math.sin(a) * r)); }
      g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .0055, 6), steel));
    }
    const v = mesh(G.rib, steel); v.scale.set(.006, .1, .006); v.position.copy(c).addScaledVector(upV, -.105).addScaledVector(fwd, .148); g.add(v);
    for (const s of [-1, 1]) { const e = mesh(G.ear, navy); e.scale.set(.05, .02, .05); e.position.copy(c).addScaledVector(side, s * .132).addScaledVector(upV, -.07); orient(e, side, upV); g.add(e); }
    attach('Head', g);
  };
  const pads = () => {
    const white = std(COL.white, { roughness: .6 }), rim = std(COL.cream, { roughness: .7 });
    mats.push(white, rim);
    for (const s of ['Left', 'Right'] as const) {
      const knee = P(`${s}Leg`), ank = P(`${s}Foot`), dir = knee.clone().sub(ank), L = dir.length();
      const g = add(new THREE.Group());
      const H = L + .12, dn = dir.clone().normalize();
      const sh = mesh(new RoundedBoxGeometry(.16, H, .09, 3, .035), white); sh.position.copy(ank).addScaledVector(dn, H / 2 - .02).addScaledVector(fwd, .045); orient(sh, dir, fwd); g.add(sh);
      for (const dx of [-.035, 0, .035]) {
        const r = mesh(G.rib, rim, false); r.scale.set(.008, L + .02, .008);
        r.position.copy(sh.position).addScaledVector(fwd, .046).addScaledVector(new THREE.Vector3().crossVectors(dir, fwd).normalize(), dx); orient(r, dir, fwd); g.add(r);
      }
      const roll = mesh(G.roll, white); roll.scale.set(.04, .15, .04); roll.position.copy(knee).addScaledVector(dir.clone().normalize(), .09).addScaledVector(fwd, .05); orient(roll, side, fwd); g.add(roll);
      attach(`${s}Leg`, g);
    }
  };
  const gloves = (big = false) => {
    const w = std(COL.glove, { roughness: .65 }), band = std(COL.orange, { roughness: .5 });
    mats.push(w, band);
    for (const s of ['Left', 'Right'] as const) {
      const hand = P(`${s}Hand`), arm = hand.clone().sub(P(`${s}ForeArm`)).normalize();
      const g = add(new THREE.Group()), k = big ? 1.35 : 1;
      const gl = mesh(new RoundedBoxGeometry(.1 * k, .15 * k, .085 * k, 3, .03 * k), w); gl.position.copy(hand).addScaledVector(arm, .065 * k); orient(gl, arm, fwd); g.add(gl);
      const b = mesh(G.roll, band); b.scale.set(.046 * k, .03, .046 * k); b.position.copy(hand).addScaledVector(arm, -.005); orient(b, arm, fwd); g.add(b);
      attach(`${s}Hand`, g);
    }
  };
  const cap = (umpire = false) => {
    const m = std(umpire ? COL.white : COL.navy, { roughness: .8 }); mats.push(m);
    const g = add(new THREE.Group());
    const c = head.clone().addScaledVector(upV, .015);
    const crown = mesh(G.shell, m); crown.scale.set(.118, .1, .125); crown.position.copy(c).addScaledVector(upV, -.01); orient(crown, upV, fwd); g.add(crown);
    const brim = mesh(umpire ? G.brim : G.peak, m);
    if (umpire) { brim.scale.set(.2, .008, .2); brim.position.copy(c).addScaledVector(upV, -.01); }
    else { brim.scale.set(.13, .01, .17); brim.position.copy(c).addScaledVector(upV, -.01).addScaledVector(fwd, .04); orient(brim, upV, fwd); }
    g.add(brim);
    attach('Head', g);
  };

  /* gloved hands: fold the fingers into the glove so the hand reads as a fist round the handle */
  if (role === 'batter' || role === 'keeper') root.traverse(o => { if (/Hand(Thumb|Index|Middle|Ring|Pinky)1$/.test(o.name)) o.scale.setScalar(.3); });
  if (role === 'batter') { helmet(); pads(); gloves(); }
  else if (role === 'keeper') { helmet(); pads(); gloves(true); }
  else if (role === 'umpire') cap(true);
  else cap();
  return { rig, root, mats };
}

/* the bat, placed every frame from the hands towards the bat toe */
export function makeBat(parent: THREE.Object3D) {
  const willow = std(0xe2c48f, { roughness: .55 }), grip = std(0x1b1b1f, { roughness: .9 }), label = std(COL.orange, { roughness: .5 });
  const g = new THREE.Group(); parent.add(g);
  const blade = mesh(new THREE.BoxGeometry(.108, .56, .038), willow); blade.position.y = .5; g.add(blade);
  const spine = mesh(new THREE.BoxGeometry(.05, .44, .03), willow); spine.position.set(0, .52, -.025); g.add(spine);
  const logo = mesh(new THREE.BoxGeometry(.09, .09, .002), label, false); logo.position.set(0, .7, .02); g.add(logo);
  const handle = mesh(new THREE.CylinderGeometry(.017, .017, .3, 12), grip); handle.position.y = .07; g.add(handle);
  return { group: g, mats: [willow, grip, label] };
}
const tmpA = new THREE.Vector3();
/** the grip: the middle of the two gloved palms (each palm sits a little past the wrist, along the forearm) */
export function gripPoint(j: Record<string, THREE.Vector3>) {
  const palm = (w: THREE.Vector3, e: THREE.Vector3) => w.clone().addScaledVector(w.clone().sub(e).normalize(), .065);
  return palm(j.lw, j.le).add(palm(j.rw, j.re)).multiplyScalar(.5);
}
/** grip: where the hands hold the handle; toe: where the bat's toe should point; face: direction the bat face looks */
export function placeBat(bat: THREE.Object3D, grip: THREE.Vector3, toe: THREE.Vector3, face: THREE.Vector3) {
  const dir = tmpA.copy(toe).sub(grip).normalize();
  bat.position.copy(grip).addScaledVector(dir, -.07); // the handle's middle sits in the hands
  orient(bat, dir, face);
}
