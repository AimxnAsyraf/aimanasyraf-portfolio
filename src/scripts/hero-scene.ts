// The hero's 3D scene: a point-cloud core with one orbit ring per project category.
// Every project is a satellite on its category's ring, so the picture is the portfolio.
// Loaded lazily from index.astro; everything readable on the page stays HTML.
import * as THREE from 'three';

export interface SceneOptions {
  reducedMotion: boolean;
  /** Satellites per ring, in ring order (inner to outer). */
  counts: number[];
}

/** Reads a CSS custom property as a THREE.Color. */
function cssColor(name: string): THREE.Color {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return new THREE.Color(value || '#ffffff');
}

/** A soft round sprite, so points render as dots rather than squares. */
function dotTexture(): THREE.Texture {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.4, 'rgba(255,255,255,0.6)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Points spread evenly over a sphere (Fibonacci lattice), with a little noise. */
function spherePoints(count: number, radius: number): Float32Array {
  const pos = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const jitter = radius * (1 + (Math.random() - 0.5) * 0.06);
    pos[i * 3] = Math.cos(theta) * r * jitter;
    pos[i * 3 + 1] = y * jitter;
    pos[i * 3 + 2] = Math.sin(theta) * r * jitter;
  }
  return pos;
}

export function mountHeroScene(canvas: HTMLCanvasElement, opts: SceneOptions): () => void {
  const lowPower = innerWidth < 700 || (navigator.hardwareConcurrency ?? 8) <= 4;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !lowPower, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, lowPower ? 1.5 : 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  const world = new THREE.Group();
  scene.add(world);
  const sprite = dotTexture();

  // Core: a sphere of points.
  const coreGeo = new THREE.BufferGeometry();
  coreGeo.setAttribute('position', new THREE.BufferAttribute(spherePoints(lowPower ? 1400 : 3200, 1.7), 3));
  const coreMat = new THREE.PointsMaterial({
    size: lowPower ? 0.06 : 0.05,
    map: sprite,
    transparent: true,
    depthWrite: false,
    opacity: 0.9,
  });
  const core = new THREE.Points(coreGeo, coreMat);
  world.add(core);

  // Wireframe shell for depth.
  const shellMat = new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.08 });
  const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(2.15, 1), shellMat);
  world.add(shell);

  // Rings: one per category, each tilted differently, each with its satellites.
  const ringVars = ['--cat-product', '--cat-hackathon', '--cat-tool'];
  const radii = [2.9, 3.6, 4.3];
  const tilts: [number, number][] = [
    [1.2, 0.2],
    [1.75, -0.5],
    [0.9, 0.9],
  ];
  const speeds = [0.16, -0.11, 0.08];
  const rings: { pivot: THREE.Group; line: THREE.LineLoop; sats: THREE.Mesh[]; colorVar: string }[] = [];

  opts.counts.forEach((count, i) => {
    const pivot = new THREE.Group();
    pivot.rotation.set(tilts[i][0], tilts[i][1], 0);
    world.add(pivot);

    const pts: THREE.Vector3[] = [];
    for (let a = 0; a < 128; a++) {
      const t = (a / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(t) * radii[i], Math.sin(t) * radii[i], 0));
    }
    const line = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ transparent: true, opacity: 0.35 }),
    );
    pivot.add(line);

    const sats: THREE.Mesh[] = [];
    const satGeo = new THREE.SphereGeometry(0.085, 16, 16);
    for (let s = 0; s < count; s++) {
      const t = (s / count) * Math.PI * 2 + i;
      const sat = new THREE.Mesh(satGeo, new THREE.MeshBasicMaterial());
      sat.position.set(Math.cos(t) * radii[i], Math.sin(t) * radii[i], 0);
      // A halo sprite around each satellite.
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: sprite, transparent: true, opacity: 0.55, depthWrite: false }),
      );
      halo.scale.setScalar(0.55);
      sat.add(halo);
      pivot.add(sat);
      sats.push(sat);
    }
    rings.push({ pivot, line, sats, colorVar: ringVars[i] });
  });

  // Distant dust.
  const dustCount = lowPower ? 250 : 600;
  const dust = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dust[i * 3] = (Math.random() - 0.5) * 30;
    dust[i * 3 + 1] = (Math.random() - 0.5) * 18;
    dust[i * 3 + 2] = -4 - Math.random() * 12;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dust, 3));
  const dustMat = new THREE.PointsMaterial({ size: 0.05, map: sprite, transparent: true, depthWrite: false, opacity: 0.5 });
  scene.add(new THREE.Points(dustGeo, dustMat));

  function applyTheme() {
    coreMat.color = cssColor('--scene-core');
    shellMat.color = cssColor('--scene-core');
    dustMat.color = cssColor('--scene-core');
    const dark = matchMedia('(prefers-color-scheme: dark)').matches;
    const blend = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    for (const m of [coreMat, dustMat]) {
      m.blending = blend;
      m.needsUpdate = true;
    }
    for (const r of rings) {
      const c = cssColor(r.colorVar);
      (r.line.material as THREE.LineBasicMaterial).color = c;
      for (const sat of r.sats) {
        (sat.material as THREE.MeshBasicMaterial).color = c;
        ((sat.children[0] as THREE.Sprite).material as THREE.SpriteMaterial).color = c;
      }
    }
  }
  applyTheme();
  const schemeQuery = matchMedia('(prefers-color-scheme: dark)');
  const onScheme = () => {
    applyTheme();
    if (opts.reducedMotion) render(0);
  };
  schemeQuery.addEventListener('change', onScheme);

  // Layout: sit to the right of the text on wide screens, behind it (and further back) on narrow ones.
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const wide = w / h > 1.1;
    world.position.x = wide ? Math.min(4.2, (w / h) * 2.2) : 0;
    world.position.y = wide ? 0 : -0.6;
    camera.position.z = wide ? 11 : 16;
    if (opts.reducedMotion) render(0);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  // Input: lean toward the pointer, tilt with scroll.
  const target = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    target.x = (e.clientX / innerWidth - 0.5) * 2;
    target.y = (e.clientY / innerHeight - 0.5) * 2;
  };
  if (!opts.reducedMotion) addEventListener('pointermove', onPointer, { passive: true });

  function render(time: number) {
    const t = time / 1000;
    const scroll = Math.min(scrollY / innerHeight, 1.5);
    core.rotation.y = t * 0.08;
    shell.rotation.y = -t * 0.05;
    shell.rotation.x = t * 0.03;
    rings.forEach((r, i) => (r.pivot.rotation.z = t * speeds[i]));
    world.rotation.y += (target.x * 0.35 - world.rotation.y) * 0.04;
    world.rotation.x += (target.y * 0.25 + scroll * 0.6 - world.rotation.x) * 0.04;
    renderer.render(scene, camera);
  }

  // Run only while the hero is on screen and the tab is visible.
  let frame = 0;
  let onScreen = true;
  const loop = (time: number) => {
    render(time);
    frame = requestAnimationFrame(loop);
  };
  const start = () => {
    if (!frame && onScreen && !document.hidden && !opts.reducedMotion) frame = requestAnimationFrame(loop);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  const io = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    onScreen ? start() : stop();
  });
  io.observe(canvas);
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVisibility);

  resize();
  render(opts.reducedMotion ? 4000 : 0);
  start();

  return () => {
    stop();
    io.disconnect();
    ro.disconnect();
    removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', onVisibility);
    schemeQuery.removeEventListener('change', onScheme);
    renderer.dispose();
  };
}
