'use client';
/* three.js objects are built once and then moved every frame inside useFrame, which is how
   react-three-fiber is meant to be used; the React Compiler rules do not apply to them. */
/* eslint-disable react-hooks/immutability */
import * as THREE from 'three';
import { useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import {
  BATTER_YAW, CR, CYC, FIELD, GP, GZ, KP, MOM, UMPIRE, UP, WK, CHART_X, bz,
  ballAt, bowler, camAt, cl, ease, lerp, pose, store, world, type Pose, type V3,
} from '@/lib/shot';
import { scanMaterial } from '@/lib/materials';
import { gripPoint, makeBat, makeCricketer, placeBat } from '@/lib/cricketer';

export const MODEL_URL = '/models/cricketer.glb';
/* the bat face looks towards the bowler */
const FACE = new THREE.Vector3(.35, 0, 1).normalize();
const ORANGE = 0xf39a2e;
let sd = 7;
const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const up = new THREE.Vector3(0, 1, 0);
function place(m: THREE.Object3D, a: THREE.Vector3 | V3, b: THREE.Vector3 | V3, rad: number) {
  const va = Array.isArray(a) ? new THREE.Vector3(...a) : a.clone();
  const vb = Array.isArray(b) ? new THREE.Vector3(...b) : b.clone();
  const d = vb.sub(va); const L = d.length() || 1e-4;
  m.position.copy(va).addScaledVector(d, .5);
  m.quaternion.setFromUnitVectors(up, d.normalize());
  m.scale.set(rad, L, rad);
}

/* ---------------- stadium ---------------- */
const NEAR_STUMPS = -1.05;
const nearStumps = new THREE.Group();
function Stadium({ small }: { small: boolean }) {
  const group = useMemo(() => {
    const g = new THREE.Group();
    const lam = (c: number) => new THREE.MeshLambertMaterial({ color: c });
    const flat = (c: number) => new THREE.MeshBasicMaterial({ color: c });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false,
      vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 p;void main(){float h=normalize(p).y;vec3 c=mix(vec3(.09,.13,.27),vec3(.01,.02,.06),smoothstep(0.,.6,h));c+=vec3(.25,.12,.05)*exp(-abs(h)*14.);gl_FragColor=vec4(c,1.);}',
    }));
    g.add(sky);
    const sv = document.createElement('canvas'); sv.width = sv.height = 256; const sx = sv.getContext('2d')!;
    for (let i = 0; i < 8; i++) { sx.fillStyle = i % 2 ? '#0f3320' : '#123a25'; sx.fillRect(i * 32, 0, 32, 256); }
    const stx = new THREE.CanvasTexture(sv); stx.wrapS = stx.wrapT = THREE.RepeatWrapping; stx.repeat.set(4, 4); stx.colorSpace = THREE.SRGBColorSpace;
    const of = new THREE.Mesh(new THREE.CircleGeometry(66, 72), new THREE.MeshLambertMaterial({ map: stx })); of.rotation.x = -Math.PI / 2; of.position.set(0, 0, 9); of.receiveShadow = true; g.add(of);
    const pitch = new THREE.Mesh(new THREE.PlaneGeometry(3.05, 23), lam(0x6e5d3e)); pitch.rotation.x = -Math.PI / 2; pitch.position.set(0, .01, 9.76); pitch.receiveShadow = true; g.add(pitch);
    const strip = (w: number, d: number, x: number, z: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), flat(0xcfd6e6)); m.rotation.x = -Math.PI / 2; m.position.set(x, .015, z); g.add(m); };
    /* batting end: the stumps stand behind the batter, his back foot inside the crease */
    for (const [bzz, dir] of [[NEAR_STUMPS, 1], [19.82, -1]]) {
      strip(3.66, .04, 0, bzz + dir * 1.22); strip(2.64, .04, 0, bzz); strip(.04, 2.44, 1.32, bzz + dir * .6); strip(.04, 2.44, -1.32, bzz + dir * .6);
      const st = bzz === NEAR_STUMPS ? nearStumps : g;
      const wood = new THREE.MeshStandardMaterial({ color: 0xf1e6c8, roughness: .5 });
      for (const x of [-.11, 0, .11]) { const s = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .71, 10), wood); s.position.set(x, .355, bzz); s.castShadow = true; st.add(s); }
      for (const x of [-.055, .055]) { const bl = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .11, 6), wood); bl.rotation.z = Math.PI / 2; bl.position.set(x, .715, bzz); st.add(bl); }
    }
    g.add(nearStumps);
    const rope = new THREE.Mesh(new THREE.TorusGeometry(58, .08, 6, 160), flat(0xcfd6e6)); rope.rotation.x = Math.PI / 2; rope.position.set(0, .08, 9); g.add(rope);
    const av = document.createElement('canvas'); av.width = 1024; av.height = 64; const ax = av.getContext('2d')!;
    ax.fillStyle = '#0b1633'; ax.fillRect(0, 0, 1024, 64); ax.fillStyle = '#f39a2e'; ax.fillRect(512, 0, 512, 64);
    ax.font = '700 40px "Arial Narrow",Arial'; ax.textBaseline = 'middle'; ax.fillStyle = '#eef2f8'; ax.fillText('CRICCOACH', 150, 34); ax.fillStyle = '#0b1633'; ax.fillText('EVERY MOMENT SCORED', 580, 34);
    const atx = new THREE.CanvasTexture(av); atx.wrapS = THREE.RepeatWrapping; atx.repeat.set(-14, 1); atx.colorSpace = THREE.SRGBColorSpace;
    const ads = new THREE.Mesh(new THREE.CylinderGeometry(61, 61, 1, 120, 1, true), new THREE.MeshBasicMaterial({ map: atx, side: THREE.DoubleSide })); ads.position.set(0, .5, 9); g.add(ads);
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(86, 64, 17, 96, 1, true), new THREE.MeshLambertMaterial({ color: 0x18213a, side: THREE.DoubleSide })); stand.position.set(0, 9, 9); g.add(stand);
    /* phones: a fuller, softer crowd, so the stands read as people and not as scattered dots */
    const N = small ? 5200 : 3600, crowd = new THREE.InstancedMesh(small ? new THREE.BoxGeometry(.75, .85, .45) : new THREE.BoxGeometry(.55, .7, .45), new THREE.MeshLambertMaterial(), N);
    const stand0 = new THREE.Color(0x18213a);
    const pal = [0xf39a2e, 0xeef2f8, 0x2d6bd1, 0xc8102e, 0x2f8f5b, 0xf2c94c, 0x9fb3d1, 0x6b4128].map(c => small ? new THREE.Color(c).lerp(stand0, .5) : new THREE.Color(c));
    const dm = new THREE.Object3D();
    for (let i = 0; i < N; i++) {
      let a; do { a = rnd() * Math.PI * 2; } while (Math.abs(Math.sin(a)) < .16);
      const u = Math.floor(rnd() * 14) / 14, rr = 65.5 + 20 * u;
      dm.position.set(rr * Math.sin(a), 1.3 + 16 * u, 9 + rr * Math.cos(a)); dm.rotation.y = a; dm.updateMatrix();
      crowd.setMatrixAt(i, dm.matrix); crowd.setColorAt(i, pal[Math.floor(rnd() * pal.length)]);
    }
    g.add(crowd);
    for (const z of [72, -54]) { const s = new THREE.Mesh(new THREE.BoxGeometry(16, 8, .6), lam(0x4a5674)); s.position.set(0, 4, z); g.add(s); }
    const cyl = new THREE.CylinderGeometry(1, 1, 1, 14), cone = new THREE.ConeGeometry(1, 1, 28, 1, true);
    const beamM = new THREE.MeshBasicMaterial({ color: 0xcfe0ff, transparent: true, opacity: .05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + i * Math.PI / 2, x = 92 * Math.sin(a), z = 9 + 92 * Math.cos(a);
      const pole = new THREE.Mesh(cyl, lam(0x2a3552)); place(pole, [x, 0, z], [x, 52, z], .7); g.add(pole);
      const hd = new THREE.Mesh(new THREE.BoxGeometry(9, 5, 1), flat(0xf4f7ff)); hd.position.set(x, 54, z); hd.lookAt(0, 0, 9); g.add(hd);
      const beam = new THREE.Mesh(cone, beamM); place(beam, [x * .3, 0, 9 + (z - 9) * .3], [x, 54, z], 18); g.add(beam);
    }
    return g;
  }, [small]);
  return <primitive object={group} />;
}

/* ---------------- people ---------------- */
function Players({ small }: { small: boolean }) {
  const { scene } = useGLTF(MODEL_URL);
  const world3 = useMemo(() => new THREE.Group(), []);
  const parts = useMemo(() => {
    const bat = makeCricketer(scene, 'batter', world3, { lefty: true });
    const batBat = makeBat(world3);
    const bowl = makeCricketer(scene, 'bowler', world3);
    const fielders = FIELD.map(([x, z, p], i) => {
      const per = makeCricketer(scene, p === 'KP' ? 'keeper' : 'fielder', world3);
      const yaw = Math.atan2(x - .2, z - .3);
      per.rig.set(world(p === 'KP' ? KP : CR, [0, 0, 0], yaw), yaw);
      per.root.position.set(x, 0, z);
      /* only the people near the camera cast shadows */
      if (Math.hypot(x, z) > 6) per.root.traverse(o => (o.castShadow = false));
      return { per, x, z, yaw, i, walks: p === 'CR' };
    });
    const ump = makeCricketer(scene, 'umpire', world3); ump.rig.set(world(UP, [0, 0, 0], 0), 0); ump.root.position.set(...UMPIRE);
    ump.root.traverse(o => (o.castShadow = false));
    if (small) fielders.slice(6).forEach(f => (f.per.root.visible = false));
    /* the row of score poses: same batter, same kit; the low score glows orange */
    const ghosts = GP.map(([P, , v], i) => {
      const per = makeCricketer(scene, 'batter', world3, { lefty: true, tint: v < 3 ? 0xff5a2a : undefined });
      const cz = (P.lh[2] + P.rh[2]) / 2; const o: Pose = {};
      for (const k in P) o[k] = [P[k][0], P[k][1], P[k][2] - cz + GZ[i]];
      per.rig.set(o, BATTER_YAW);
      const bb = makeBat(world3); per.mats.push(...bb.mats);
      const j = per.rig.joints();
      placeBat(bb.group, gripPoint(j), new THREE.Vector3(...o.bt), FACE);
      per.root.visible = bb.group.visible = false;
      return { per, bat: bb.group, top: j.hd.clone().add(new THREE.Vector3(0, .42, 0)) };
    });
    const mk = (geo: THREE.BufferGeometry, m: THREE.Material) => { const x = new THREE.Mesh(geo, m); x.frustumCulled = false; world3.add(x); return x; };
    const ball = mk(new THREE.SphereGeometry(.036, 16, 12), new THREE.MeshStandardMaterial({ color: 0xc8102e, roughness: .35 }));
    /* body lines from the skeleton */
    const B = [['hd', 'nk'], ['nk', 'ls'], ['nk', 'rs'], ['ls', 'le'], ['le', 'lw'], ['rs', 're'], ['re', 'rw'], ['nk', 'pv'], ['lh', 'rh'], ['lh', 'lk'], ['lk', 'la'], ['rh', 'rk'], ['rk', 'ra']];
    const lp = new Float32Array(B.length * 6), lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(lp, 3));
    const lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: ORANGE, depthTest: false, transparent: true, toneMapped: false })); lines.renderOrder = 10; lines.frustumCulled = false; world3.add(lines);
    const JP = ['hd', 'ls', 'rs', 'le', 're', 'lw', 'rw', 'lh', 'rh', 'lk', 'rk', 'la', 'ra'], pp = new Float32Array(JP.length * 3), pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
    const dots = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffffff, size: .045, depthTest: false, transparent: true, toneMapped: false })); dots.renderOrder = 11; dots.frustumCulled = false; world3.add(dots);
    /* rings under the batter */
    const ringG = new THREE.Group(); ringG.position.set(.1, .02, .25); world3.add(ringG);
    const rm = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: .55, side: THREE.DoubleSide, depthWrite: false });
    const r1 = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.18, 96), rm); r1.rotation.x = -Math.PI / 2; ringG.add(r1);
    const spin = new THREE.Group(); ringG.add(spin);
    for (let i = 0; i < 6; i++) { const s2 = new THREE.Mesh(new THREE.RingGeometry(1.32, 1.38, 24, 1, i * Math.PI / 3, Math.PI / 5), rm); s2.rotation.x = -Math.PI / 2; spin.add(s2); }
    /* progress chart */
    const chart = new THREE.Group(); world3.add(chart);
    const barM = scanMaterial(ORANGE, .9);
    const bars = WK.map((v, i) => { const b2 = new THREE.Mesh(new THREE.BoxGeometry(.5, 1, .5), barM); b2.position.set(CHART_X, 0, bz(i)); chart.add(b2); return b2; });
    const grid = new THREE.GridHelper(10, 20, 0x3a5a8a, 0x1d3050); grid.position.set(CHART_X, .02, 4.85); grid.scale.set(.25, 1, 1); chart.add(grid);
    const tl = new Float32Array(WK.length * 3), tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(tl, 3));
    chart.add(new THREE.Line(tg, new THREE.LineBasicMaterial({ color: 0xffd9a8 })));
    return { bat, batBat, bowl, fielders, ump, ghosts, ball, B, lp, lg, lines, JP, pp, pg, dots, ringG, spin, chart, barM, bars, tl, tg };
  }, [scene, world3, small]);

  const clock = useRef(0), tAuto = useRef(0);
  const fade = (mats: THREE.Material[], o: number) => { for (const m of mats) m.opacity = o; };

  useFrame((_, dtRaw) => {
    const dt = Math.min(.05, dtRaw); clock.current += dt;
    const g = store.g, reduce = store.reduce;
    if (!reduce || g >= 1) tAuto.current = (tAuto.current + dt * .42) % CYC;
    let t: number;
    if (g < 1) t = reduce ? 2.45 : tAuto.current; else if (g < 2) t = cl((g - 1) / .92) * 3.55; else t = tAuto.current;
    store.t = t;
    const p = pose(t);
    parts.bat.rig.set(p, BATTER_YAW);
    const j = parts.bat.rig.joints(); store.joints = j;
    placeBat(parts.batBat.group, gripPoint(j), new THREE.Vector3(...p.bt), FACE);
    const showB = g < 2.05 ? 1 : g < 2.9 ? 0 : cl((g - 2.9) / .15);
    fade(parts.bat.mats, showB); fade(parts.batBat.mats, showB);
    parts.bat.root.visible = parts.batBat.group.visible = showB > .01;
    const gO = g > 2.1 && g < 3.05 ? Math.min(cl((g - 2.1) / .2), cl((3.05 - g) / .12)) : 0;
    parts.ghosts.forEach(gh => { fade(gh.per.mats, gO); gh.per.root.visible = gh.bat.visible = gO > .01; });
    nearStumps.visible = gO < .01; // the row of score poses stands where the stumps are
    for (const f of parts.fielders.slice(0, 3)) f.per.root.visible = gO < .01; // keeper and slips step out of the score row's view
    parts.B.forEach(([a, b], i) => { parts.lp.set(j[a].toArray(), i * 6); parts.lp.set(j[b].toArray(), i * 6 + 3); }); parts.lg.attributes.position.needsUpdate = true;
    parts.JP.forEach((k, i) => parts.pp.set(j[k].toArray(), i * 3)); parts.pg.attributes.position.needsUpdate = true;
    parts.lines.visible = parts.dots.visible = g < 2.05;
    const b = bowler(t), bw = world(b.off, b.root, b.yaw); parts.bowl.rig.set(bw, b.yaw);
    const bp = ballAt(t); parts.ball.visible = g < 2.05 || g > 2.9;
    if (bp) parts.ball.position.set(...bp); else if (t < 1.62 || t > 3.6) parts.ball.position.copy(parts.bowl.rig.pos('RightHand')); else parts.ball.visible = false;
    for (const f of parts.fielders) {
      const walk = f.walks ? cl((t - 1) / .6) * .6 * (1 - cl((t - 3.9) / .8)) : 0;
      f.per.root.position.set(f.x - Math.sin(f.yaw) * walk, 0, f.z - Math.cos(f.yaw) * walk);
    }
    parts.barM.uniforms.tm.value = clock.current;
    parts.spin.rotation.z = clock.current * .3; parts.ringG.visible = g < 2.1;
    const grow = ease(cl((g - 3) / .45)); parts.chart.visible = g > 2.8 && g < 4.25;
    parts.bars.forEach((bb, i) => { const h = Math.max(.001, WK[i] * .55 * cl(grow * 1.3 - i * .04)); bb.scale.y = h; bb.position.y = h / 2; parts.tl.set([CHART_X, h + .04, bz(i)], i * 3); });
    parts.tg.attributes.position.needsUpdate = true;
    store.bars = parts.bars.map(bb => bb.scale.y);
    store.ghostTops = parts.ghosts.map(gh => gh.top);
  });
  return <primitive object={world3} />;
}
useGLTF.preload(MODEL_URL);

/* ---------------- camera ---------------- */
/* frame shift per chapter (+ moves the scene right, - left); eases in at each chapter start */
const SHIFT = [0, 0, -.5, .5, 0, 0, 0, 0];
/* lens zoom per chapter (1 = normal): widens the view so a whole row fits beside its panel */
const ZOOM = [1, 1, .68, .62, 1, 1, 1, 1];
function perChapter(arr: number[], g: number) {
  const i = Math.min(7, Math.floor(g)), f = g - i;
  return f < .15 ? lerp(arr[Math.max(0, i - 1)], arr[i], ease(f / .15)) : arr[i];
}
const frameShift = (g: number) => perChapter(SHIFT, g);
/* phones: lift the picture so the batter sits above the text card at the bottom (fraction of screen height) */
const LIFT = [0, .3, .42, .22, 0, 0, 0, 0];
/* phones: lens zoom per chapter, so all eight weeks of the chart fit the narrow screen */
const ZOOM_PHONE = [1, 1, 1, .68, 1, 1, 1, 1];
function CameraRig() {
  const { camera, size } = useThree();
  const cp = useRef(new THREE.Vector3(...camAt(0)[0])), cl3 = useRef(new THREE.Vector3(...camAt(0)[1]));
  const yawOff = useRef(0), first = useRef(true), shiftR = useRef(.4), liftR = useRef(0);
  useFrame((_, dtRaw) => {
    const dt = Math.min(.05, dtRaw), g = store.g;
    const cam = camera as THREE.PerspectiveCamera;
    const [P, L] = camAt(g), W = size.width, H = size.height, fit = W / H < 1 ? Math.min(2.4, 1.1 / (W / H)) : 1;
    const tmp = new THREE.Vector3(P[0] - L[0], P[1] - L[1], P[2] - L[2]).multiplyScalar(fit);
    yawOff.current += (store.drag - yawOff.current) * .12; tmp.applyAxisAngle(up, yawOff.current);
    const tl3 = new THREE.Vector3(...L); tmp.add(tl3);
    const k = first.current ? 1 : 1 - Math.exp(-dt * 5); first.current = false;
    cp.current.lerp(tmp, k); cl3.current.lerp(tl3, k);
    cam.position.copy(cp.current); cam.lookAt(cl3.current);
    /* slide the picture away from the text panel: right of the hero text, left of the
       Scores panel, right of the Progress panel. The camera itself does not move. */
    const target = W <= 900 ? 0 : g < 1 ? (1 - g) * .4 : frameShift(g);
    shiftR.current += (target - shiftR.current) * (g < 1 ? 1 : 1 - Math.exp(-dt * 6));
    const shift = shiftR.current;
    liftR.current += ((W <= 640 && g >= .5 ? perChapter(LIFT, g) : 0) - liftR.current) * (1 - Math.exp(-dt * 6));
    const a = Math.abs(shift) > .005 ? Math.abs(shift) : 0, b = liftR.current > .005 ? liftR.current : 0;
    /* a bigger virtual frame, of which the screen shows one part: widen the aspect and ease the zoom
       by the same amounts so the picture only moves, without stretching or zooming */
    cam.zoom = (g < 1 ? 1 : W > 900 ? perChapter(ZOOM, g) : W <= 640 ? perChapter(ZOOM_PHONE, g) : 1) / (1 + b);
    cam.aspect = W * (1 + a) / (H * (1 + b));
    if (a || b) cam.setViewOffset(W * (1 + a), H * (1 + b), shift < 0 ? W * a : 0, H * b, W, H); else cam.clearViewOffset();
    store.camera = cam;
  });
  return null;
}

/* ---------------- labels on top of the 3D ---------------- */
function Labels() {
  const { size } = useThree();
  const els = useRef<{ call: HTMLDivElement; callB: HTMLElement; callS: HTMLElement; ln: SVGLineElement; rg: SVGCircleElement; g: HTMLDivElement[]; v: HTMLDivElement[]; w: HTMLDivElement[] } | null>(null);
  useEffect(() => {
    const hud = document.getElementById('hud')!, hs = document.getElementById('hs')!;
    const lab = (cls: string, html: string) => { const d = document.createElement('div'); d.className = 'lab ' + cls; d.innerHTML = html; hud.appendChild(d); return d; };
    const call = lab('cl', '<b></b><span></span>');
    hs.innerHTML = '<line id="ln" stroke="#f39a2e" stroke-width="1.5"/><circle id="rg" r="9" fill="none" stroke="#f39a2e" stroke-width="2"/>';
    const g = GP.map(([, n, v]) => lab('gh' + (v < 3 ? ' low' : ''), `<b>${v} / 5</b>${n}`));
    const v = WK.map(x => lab('val', x.toFixed(1))), w = WK.map((x, i) => lab('wk', 'Week ' + (i + 1)));
    els.current = { call, callB: call.querySelector('b')!, callS: call.querySelector('span')!, ln: hs.querySelector('#ln')!, rg: hs.querySelector('#rg')!, g, v, w };
    return () => { [call, ...g, ...v, ...w].forEach(e => e.remove()); hs.innerHTML = ''; };
  }, []);
  const mName = useRef<HTMLElement | null>(null), mNo = useRef<HTMLElement | null>(null), mDesc = useRef<HTMLElement | null>(null), mLi = useRef<HTMLElement[]>([]), idx = useRef<HTMLElement[]>([]);
  const cur = useRef({ m: -1, ci: -1 });
  useEffect(() => {
    mName.current = document.getElementById('mName'); mNo.current = document.getElementById('mNo'); mDesc.current = document.getElementById('mDesc');
    mLi.current = Array.from(document.querySelectorAll('#mList li')); idx.current = Array.from(document.querySelectorAll('#idx a'));
  }, []);
  const pr = new THREE.Vector3();
  const show = (el: Element, on: boolean) => { (el as HTMLElement).style.opacity = on ? '1' : '0'; };
  const at = (el: HTMLElement, x: number, y: number) => { el.style.transform = `translate(${x}px,${y}px)`; };
  useFrame(() => {
    const E = els.current, cam = store.camera, j = store.joints; if (!E || !cam || !j) return;
    const W = size.width, H = size.height, g = store.g, t = store.t;
    const proj = (a: THREE.Vector3 | V3): [number, number, boolean] => { if (Array.isArray(a)) pr.set(...a); else pr.copy(a); pr.project(cam); return [(pr.x + 1) / 2 * W, (1 - pr.y) / 2 * H, pr.z < 1]; };
    const ci = Math.min(7, Math.floor(g));
    if (ci !== cur.current.ci) { cur.current.ci = ci; idx.current.forEach((a, i) => a.classList.toggle('on', i === ci)); }
    if (g >= 1 && g < 2) {
      let mi = MOM.findIndex(m => t >= m[1] && t < m[2]); if (mi < 0) mi = t < .1 ? 0 : 7;
      if (mi !== cur.current.m) {
        cur.current.m = mi; const m = MOM[mi];
        if (mName.current) mName.current.textContent = m[0]; if (mNo.current) mNo.current.textContent = `${mi + 1} of 8`; if (mDesc.current) mDesc.current.textContent = m[5];
        mLi.current.forEach((li, n) => { li.classList.toggle('on', n === mi); li.classList.toggle('done', n < mi); });
      }
    }
    if (g >= 1 && g < 2.02 && cur.current.m >= 0) {
      const m = MOM[cur.current.m];
      const a = m[3] === 'bt' ? new THREE.Vector3(...pose(t).bt) : j[m[3]];
      const [x, y, ok] = proj(a), [cx] = proj(j.pv);
      const narrow = W < 640, right = narrow || W > 900 || x >= cx, // on wide screens the text panel is on the left, so the callout goes right
        ax = narrow ? Math.min(W - 180, x + 40) : right ? x + 110 : x - 110, ay = Math.max(80, y - 70);
      E.callB.textContent = m[0]; E.callS.textContent = `Score ${m[4]} / 5`;
      at(E.call, right ? ax : ax - E.call.offsetWidth, ay - 24); show(E.call, ok);
      E.ln.setAttribute('x1', String(x)); E.ln.setAttribute('y1', String(y)); E.ln.setAttribute('x2', String(ax)); E.ln.setAttribute('y2', String(ay));
      E.rg.setAttribute('cx', String(x)); E.rg.setAttribute('cy', String(y));
      E.ln.style.opacity = E.rg.style.opacity = ok ? '1' : '0';
    } else { show(E.call, false); E.ln.style.opacity = E.rg.style.opacity = '0'; }
    const gOn = g > 2.3 && g < 2.98;
    (store.ghostTops || []).forEach((top, i) => { const [x, y, ok] = proj(top); const el = E.g[i]; at(el, x - el.offsetWidth / 2, y - el.offsetHeight); show(el, gOn && ok); });
    const cOn = g > 3.25 && g < 4.15;
    (store.bars || []).forEach((h, i) => {
      let [x, y, ok] = proj([CHART_X, h + .12, bz(i)]); at(E.v[i], x - E.v[i].offsetWidth / 2, y - E.v[i].offsetHeight); show(E.v[i], cOn && ok);
      [x, y, ok] = proj([CHART_X, 0, bz(i)]); at(E.w[i], x - E.w[i].offsetWidth / 2, y + 6); show(E.w[i], cOn && ok && (W > 640 || i % 2 === 0));
    });
  });
  return null;
}

export default function Scene({ small }: { small: boolean }) {
  return (
    <>
      <fog attach="fog" args={[0x08122a, 40, 240]} />
      {/* floodlit night: soft sky fill, one main floodlight with shadows, a cool rim from behind */}
      <hemisphereLight args={[0xc4d4ff, 0x1c3322, 1.1]} />
      <directionalLight position={[9, 16, 12]} intensity={2.6} color={0xfff4e6} castShadow
        shadow-mapSize={[2048, 2048]} shadow-bias={-.0004} shadow-normalBias={.02}
        shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-camera-near={1} shadow-camera-far={45} />
      <directionalLight position={[-10, 9, -8]} intensity={.9} color={0x9ab8ff} />
      <directionalLight position={[2, 6, 30]} intensity={.6} color={0xdfe8ff} />
      <Stadium small={small} />
      <Players small={small} />
      <CameraRig />
      <Labels />
      {/* phones: sharp edges and no film grain, so the picture stays crisp on a small screen */}
      <EffectComposer multisampling={small ? 2 : 4}>
        <Bloom intensity={small ? .45 : .6} luminanceThreshold={.82} luminanceSmoothing={.15} mipmapBlur />
        <Vignette eskil={false} offset={.25} darkness={.6} />
        {small ? <></> : <Noise opacity={.035} />}
      </EffectComposer>
    </>
  );
}
