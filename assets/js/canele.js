/* The canelé on the home page: turns as the page scrolls, and by dragging.
   The still picture stays in place if WebGL is missing, data saving is on, or animations are turned off. */
const box = document.querySelector('.canele');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.min.js';

if (box && !still.matches && !(navigator.connection && navigator.connection.saveData)) {
  start().catch(() => {});   // the still picture is already showing
}

async function start() {
  const [T, data] = await Promise.all([
    import(THREE_URL),
    fetch(box.dataset.model).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
  ]);

  /* canele.bin: vertex count, index count, then int16 positions and uint16 indices (from Sarah's canele-mould.glb) */
  const [verts, count] = new Uint32Array(data, 0, 2);
  const shape = new T.BufferGeometry();
  shape.setAttribute('position', new T.BufferAttribute(new Int16Array(data, 8, verts * 3), 3, true));
  shape.setIndex(new T.BufferAttribute(new Uint16Array(data, 8 + 2 * (verts * 3 + (verts & 1)), count), 1));
  const smooth = new T.BufferGeometry();
  smooth.setAttribute('position', new T.Float32BufferAttribute(Array.from({ length: verts * 3 }, (_, i) =>
    shape.attributes.position.getComponent(Math.floor(i / 3), i % 3)), 3));
  smooth.setIndex(shape.index);
  smooth.computeVertexNormals();

  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');

  const scene = new T.Scene();
  scene.environment = studio(T, renderer);
  const sun = new T.DirectionalLight(0xffe6c8, 2.2);
  sun.position.set(-3, 4, 4);
  scene.add(sun);

  const cake = new T.Mesh(smooth, crust(T));
  scene.add(cake);
  const camera = new T.PerspectiveCamera(24, 1, 0.1, 50);
  camera.position.set(0, 1.15, 6.5);
  camera.lookAt(0, 0, 0);

  let from = 1.4, drag = 0, spin = 0, angle = 0, visible = true, frame = 0;
  const target = () => scrollY * 0.0065 + drag + from;
  const born = performance.now();

  function draw(now) {
    frame = 0;
    /* one slow turn as it arrives, then it only moves when the reader does */
    from = 1.4 * Math.min(1, (now - born) / 1600);
    drag += spin; spin *= 0.94;
    angle += (target() - angle) * 0.09;
    cake.rotation.y = angle;
    renderer.render(scene, camera);
    if (Math.abs(target() - angle) > 0.0005 || Math.abs(spin) > 0.0005 || from < 1.4) wake();
  }
  function wake() { if (!frame && visible && !still.matches) frame = requestAnimationFrame(draw); }

  function size() {
    const w = box.clientWidth, h = box.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    renderer.render(scene, camera);
  }
  angle = scrollY * 0.0065;
  cake.rotation.y = angle;
  box.append(canvas);
  size();
  box.classList.add('is-live');

  new ResizeObserver(size).observe(box);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }).observe(box);
  addEventListener('scroll', wake, { passive: true });
  still.addEventListener('change', wake);

  let last = null;
  canvas.addEventListener('pointerdown', e => { last = e.clientX; spin = 0; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (last === null) return;
    spin = (e.clientX - last) * 0.012;
    last = e.clientX;
    drag += spin;
    wake();
  });
  for (const end of ['pointerup', 'pointercancel']) canvas.addEventListener(end, () => { last = null; wake(); });
  wake();
}

/* Soft window light, so the ridges catch a highlight */
function studio(T, renderer) {
  const room = new T.Scene();
  room.background = new T.Color(0x6b5a4c);
  const panel = (colour, power, x, y, z, w, h) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(colour).multiplyScalar(power), side: T.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  panel(0xfff1de, 9, -6, 3, 3, 3, 8);
  panel(0xffd9b0, 4, 6, 2, 1, 2, 7);
  panel(0xffffff, 2.5, 0, 8, 0, 8, 8);
  return new T.PMREMGenerator(renderer).fromScene(room, 0.05).texture;
}

/* Burnt-sugar crust: darker towards the top and on the ridges, with a fine speckle that makes the turning visible */
function crust(T) {
  const material = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.4, clearcoat: 0.8, clearcoatRoughness: 0.24 });
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vCake;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCake = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vCake;
        float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float noise(vec3 x) {
          vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
          return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
        }
        float bake(vec3 p) { return noise(p * 2.6) * .3 + noise(p * 9.) * .3 + noise(p * 26.) * .4; }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float patchy = bake(vCake + 4.);
        float ridge = smoothstep(.8, 1., length(vCake.xz) / (.917 - .083 * vCake.y));
        float burnt = clamp(smoothstep(-1., 1.05, vCake.y) * .7 + ridge * .22 + (patchy - .5) * 1., 0., 1.);
        diffuseColor.rgb = mix(vec3(.3, .1, .028), vec3(.035, .012, .007), burnt);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        vec3 q = vCake * 24.; float e = .35, n0 = noise(q);
        vec3 bump = vec3(noise(q + vec3(e,0,0)) - n0, noise(q + vec3(0,e,0)) - n0, noise(q + vec3(0,0,e)) - n0);
        normal = normalize(normal - (viewMatrix * vec4(bump, 0.)).xyz * .3);`);
  };
  return material;
}
