import * as THREE from "three";
import africa from "@/lib/africa.json";

type Options = {
  canvas: HTMLCanvasElement;
  photo: string;
  /** Shard indexes to report screen positions for, so labels can be tied to them. */
  anchors: number[];
  onFrame: (points: { x: number; y: number }[]) => void;
  still: boolean;
};

const HEIGHT = 5;
const SCALE = HEIGHT / africa.height;
const WIDTH = africa.width * SCALE;
const DEPTH = 0.32;
const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);

/** The logo's Africa, rebuilt as 3D slabs. Throws if WebGL is unavailable. */
export function createShardScene({ canvas, photo, anchors, onFrame, still }: Options) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  scene.add(new THREE.AmbientLight(0xffffff, 1.5));
  const sun = new THREE.DirectionalLight(0xffffff, 1.8);
  sun.position.set(-4, 5, 6);
  scene.add(sun);

  // the pieces assemble straight away in logo white; the photograph develops whenever it arrives
  let loadedAt = Infinity;
  const texture = new THREE.TextureLoader().load(photo, () => {
    loadedAt = still || !started ? 0 : (performance.now() - started) / 1000;
    render();
  });
  texture.colorSpace = THREE.SRGBColorSpace;
  // cap UVs are the shape's own x/y, so one photo runs continuously across all pieces
  texture.repeat.set(1 / WIDTH, 1 / HEIGHT);
  texture.offset.set(0.5, 0.5);

  const group = new THREE.Group();
  scene.add(group);
  const disposables: { dispose: () => void }[] = [renderer, texture];
  const keep = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

  const shards = africa.shards.map((s, i) => {
    const pts = s.points.map(([x, y]) => new THREE.Vector2((x - africa.width / 2) * SCALE, (africa.height / 2 - y) * SCALE));
    const shape = new THREE.Shape(pts);
    const geo = keep(new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.012, bevelSegments: 2 }));
    const face = keep(new THREE.MeshBasicMaterial(s.yellow ? { color: 0xffec00 } : { color: 0xffffff, map: texture }));
    const side = keep(new THREE.MeshStandardMaterial({ color: s.yellow ? 0xe6d200 : 0xf4f8f9, roughness: 0.55 }));
    const mesh = new THREE.Mesh(geo, [face, side]);
    // white lid: the pieces arrive looking like the logo, then reveal the photograph
    const lidMat = keep(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: s.yellow ? 0 : 1, depthWrite: false }));
    const lid = new THREE.Mesh(keep(new THREE.ShapeGeometry(shape)), lidMat);
    lid.position.z = DEPTH + 0.034;
    mesh.add(lid);
    group.add(mesh);

    const centre = pts.reduce((a, p) => a.add(p), new THREE.Vector2()).divideScalar(pts.length);
    const r = (n: number) => (((Math.sin(i * 91.7 + n * 47.3) * 43758.5) % 1) + 1) % 1; // repeatable scatter
    return {
      mesh, lidMat, centre, yellow: s.yellow,
      from: new THREE.Vector3(centre.x * 2.4 + (r(1) - 0.5) * 3, centre.y * 2 + (r(2) - 0.5) * 3, -7 + r(3) * 13),
      spin: new THREE.Euler((r(4) - 0.5) * 3, (r(5) - 0.5) * 3, (r(6) - 0.5) * 2),
      delay: s.yellow ? 1.5 : 0.1 + r(7) * 0.8,
      lift: 0,
    };
  });

  const pointer = new THREE.Vector2(9, 9);
  const tilt = new THREE.Vector2();
  const ray = new THREE.Raycaster();
  const spot = new THREE.Vector3();
  let started = 0, raf = 0, visible = true, spread = 0;

  function render(now = performance.now()) {
    started ||= now;
    const t = still ? 99 : Math.max(0, (now - started) / 1000);
    tilt.x += ((pointer.x > 5 ? 0 : pointer.x) - tilt.x) * 0.05;
    tilt.y += ((pointer.y > 5 ? 0 : pointer.y) - tilt.y) * 0.05;
    group.rotation.y = -0.28 + tilt.x * 0.32 + (still ? 0 : Math.sin(t * 0.35) * 0.09);
    group.rotation.x = 0.04 - tilt.y * 0.2;
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(shards.map((s) => s.mesh), false)[0]?.object;

    shards.forEach((s, i) => {
      const p = ease((t - s.delay) / 1.7);
      s.lift += ((hit === s.mesh ? 0.55 : 0) - s.lift) * 0.12;
      const rest = still ? 0 : Math.sin(t * 0.9 + i * 1.7) * 0.05;
      s.mesh.position.set(
        s.from.x * (1 - p) + s.centre.x * spread * 0.55,
        s.from.y * (1 - p) + s.centre.y * spread * 0.45,
        s.from.z * (1 - p) + (rest + (s.yellow ? 0.22 : 0) + s.lift) * p + spread * Math.sin(i * 2.1) * 1.4,
      );
      s.mesh.rotation.set(s.spin.x * (1 - p), s.spin.y * (1 - p), s.spin.z * (1 - p));
      s.mesh.visible = t >= s.delay || still;
      if (!s.yellow) s.lidMat.opacity = Math.max(1 - ease((t - Math.max(2.5, loadedAt) - i * 0.05) / 1.2), s.lift * 1.1);
    });
    renderer.render(scene, camera);

    onFrame(anchors.map((i) => {
      const s = shards[i];
      spot.set(s.centre.x, s.centre.y, DEPTH);
      s.mesh.localToWorld(spot).project(camera);
      return { x: ((spot.x + 1) / 2) * canvas.clientWidth, y: ((1 - spot.y) / 2) * canvas.clientHeight };
    }));
  }

  const loop = (now: number) => {
    render(now);
    raf = visible && !still ? requestAnimationFrame(loop) : 0;
  };
  const start = () => { if (!raf && !still) raf = requestAnimationFrame(loop); };

  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // back the camera off until the whole mark fits, with room for the tilt
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.z = Math.max((HEIGHT * 1.2) / 2 / tan, (WIDTH * 1.25) / 2 / (tan * camera.aspect));
    camera.updateProjectionMatrix();
    render();
    start();
  });
  resize.observe(canvas);
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
  seen.observe(canvas);

  const move = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    if (e.pointerType === "mouse") pointer.set(((e.clientX - box.left) / box.width) * 2 - 1, -(((e.clientY - box.top) / box.height) * 2 - 1));
  };
  const scroll = () => { spread = still ? 0 : Math.min(1, window.scrollY / (window.innerHeight * 0.9)); };
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("scroll", scroll, { passive: true });

  return () => {
    cancelAnimationFrame(raf);
    resize.disconnect();
    seen.disconnect();
    window.removeEventListener("pointermove", move);
    window.removeEventListener("scroll", scroll);
    disposables.forEach((d) => d.dispose());
    // browsers cap live WebGL contexts, so hand this one back once its canvas has left the page
    setTimeout(() => { if (!canvas.isConnected) renderer.forceContextLoss(); }, 0);
  };
}
