import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { mainProjects, now, links } from '../prerender/facts';

const PAPER = '#efece6';
const INK = '#141414';
const SANS = '"Inter Tight", "Helvetica Neue", Arial, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';
const W = 1024;
const H = 1440;
const PAD = 64;

const ABOUT: [string, string][] = [
  ['WHAT I DO', 'Inference and systems: LLM serving, GPUs, C++ and CUDA, small models on a laptop RTX 3050.'],
  ['EXPERIENCE', 'AI/ML intern at Cimplifie, building a C++20 retrieval engine. Shipped makaar, an offline handwriting-to-LaTeX app.'],
  ['KAGGLE', 'Two bronze medals, three published datasets.'],
  ['COMPETITIONS', 'Winner: Elastic × Google Cloud, Paytm GenAI. Finalist: NASA Space Apps. Amazon ML Challenge 2026.'],
];

type Row = [label: string, text: string];

const WORK: Row[] = mainProjects.map((p) => [p.name.toUpperCase(), p.text]);
const NOW: Row[] = now.items.map(([label, text]) => [label.toUpperCase(), text]);
const bare = (u: string) => u.replace(/^https?:\/\/(www\.)?/, '');
const CONTACT: Row[] = [
  ['EMAIL', links.email],
  ['GITHUB', bare(links.github)],
  ['LINKEDIN', bare(links.linkedin)],
  ['X', bare(links.x)],
  ['KAGGLE', bare(links.kaggle)],
];

function sheet(): { c: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = INK;
  ctx.textBaseline = 'alphabetic';
  return { c, ctx };
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const lines: string[] = [];
  let line = '';
  text.split(' ').forEach((w) => {
    const next = line ? `${line} ${w}` : w;
    if (ctx.measureText(next).width > maxW && line) {
      lines.push(line);
      line = w;
    } else line = next;
  });
  return [...lines, line];
}

function marker(ctx: CanvasRenderingContext2D, label: string, x: number, y: number) {
  const lw = ctx.measureText(label).width;
  ctx.fillStyle = 'rgba(255,222,89,.9)';
  ctx.fillRect(x - 6, y - 20, lw + 12, 30);
  ctx.fillStyle = INK;
  ctx.fillText(label, x, y);
}

function drawAbout(): HTMLCanvasElement {
  const { c, ctx } = sheet();
  ctx.font = `500 30px ${SANS}`;
  ['Satyansh Gaur', 'Inference & systems', 'New Delhi, IN'].forEach((t, i) => ctx.fillText(t, PAD, 110 + i * 38));

  let size = 250;
  ctx.font = `600 ${size}px ${SANS}`;
  size = Math.floor(((W - PAD * 2) / ctx.measureText('SATYANSH').width) * size * 0.985);
  ctx.font = `600 ${size}px ${SANS}`;
  ctx.fillText('SATYANSH', PAD - 6, 440);
  ctx.fillText('GAUR', PAD - 6, 440 + size * 0.86);

  ctx.font = `400 26px ${MONO}`;
  ctx.lineWidth = 2;
  ctx.strokeStyle = INK;
  let x = PAD;
  const y = 440 + size * 0.86 + 70;
  ['LLM inference', 'C++ / CUDA', 'systems'].forEach((label) => {
    const w = ctx.measureText(label).width + 56;
    ctx.beginPath();
    ctx.roundRect(x, y, w, 56, 28);
    ctx.stroke();
    ctx.fillText(label, x + 28, y + 37);
    x += w + 16;
  });

  const top = 800;
  ctx.fillStyle = 'rgba(20,20,20,.25)';
  ctx.fillRect(PAD, top - 40, W - PAD * 2, 2);
  let cy = top + 20;
  ABOUT.forEach(([label, text]) => {
    ctx.font = `400 21px ${MONO}`;
    marker(ctx, label, PAD, cy);
    ctx.font = `500 29px ${SANS}`;
    const lines = wrap(ctx, text, W - PAD * 2);
    lines.forEach((ln, i) => ctx.fillText(ln, PAD, cy + 42 + i * 37));
    cy += 42 + lines.length * 37 + 34;
  });
  return c;
}

// A numbered page: mono index, huge all-caps title, hairline, then rows that are shrunk until they fit.
function drawPage(index: string, title: string, rows: Row[], twoLine: boolean, labelW = 210): HTMLCanvasElement {
  const { c, ctx } = sheet();
  ctx.font = `400 24px ${MONO}`;
  ctx.fillText(`(${index})`, PAD, 100);

  let size = 200;
  ctx.font = `600 ${size}px ${SANS}`;
  size = Math.min(size, Math.floor(((W - PAD * 2) / ctx.measureText(title).width) * size * 0.985));
  ctx.font = `600 ${size}px ${SANS}`;
  ctx.fillText(title, PAD - 6, 100 + size * 0.9);

  const top = 100 + size * 0.9 + 60;
  ctx.fillStyle = 'rgba(20,20,20,.25)';
  ctx.fillRect(PAD, top - 30, W - PAD * 2, 2);

  const room = H - top - PAD;
  let s = 2.2;
  const measure = (k: number) => {
    let h = 0;
    rows.forEach(([, text]) => {
      ctx.font = `500 ${Math.round(28 * k)}px ${SANS}`;
      const avail = W - PAD - (twoLine ? PAD : PAD + labelW * k);
      // A single unbreakable word wider than the sheet (a long URL) forces a smaller scale.
      if (text.split(' ').some((w) => ctx.measureText(w).width > avail)) h += 1e6;
      h += (twoLine ? 34 * k : 0) + wrap(ctx, text, W - PAD * 2).length * 36 * k + 26 * k;
    });
    return h;
  };
  while (s > 0.4 && measure(s) > room) s -= 0.03;

  let y = top + 20 * s;
  rows.forEach(([label, text]) => {
    ctx.fillStyle = INK;
    ctx.font = `400 ${Math.round(20 * s)}px ${MONO}`;
    if (twoLine) {
      marker(ctx, label, PAD, y);
      y += 40 * s;
    } else {
      ctx.fillStyle = 'rgba(20,20,20,.55)';
      ctx.fillText(label, PAD, y);
      ctx.fillStyle = INK;
    }
    ctx.font = `500 ${Math.round(28 * s)}px ${SANS}`;
    const x = twoLine ? PAD : PAD + labelW * s;
    wrap(ctx, text, W - PAD - x).forEach((ln, i, a) => {
      ctx.fillText(ln, x, y + (twoLine ? 0 : 0) + i * 36 * s);
      if (i === a.length - 1) y += i * 36 * s;
    });
    y += 44 * s;
  });
  return c;
}

function noiseTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(512, 512);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 128 + (Math.random() - 0.5) * 70;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function blobTexture(alpha: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, `rgba(0,0,0,${alpha})`);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

// The LED strip under the cap throws a soft white wash down the face, like on bpco.kr.
function ledTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, 'rgba(255,255,255,.95)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 128);
  return new THREE.CanvasTexture(c);
}

// Eased face index: dwells on each face, then turns to the next one.
function faceIndex(p: number): number {
  const u = Math.min(Math.max(p, 0), 1) * 3;
  const base = Math.min(Math.floor(u), 3);
  const f = u - base;
  const s = Math.min(Math.max((f - 0.3) / 0.4, 0), 1);
  return base + s * s * (3 - 2 * s) * (base < 3 ? 1 : 0);
}

interface PaperHeroProps {
  progress: React.MutableRefObject<number>;
}

const PaperHero: React.FC<PaperHeroProps> = ({ progress }) => {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;
    let raf = 0;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);

    scene.add(new THREE.AmbientLight(0xffffff, 1.9));
    const key = new THREE.DirectionalLight(0xffffff, 0.9);
    key.position.set(-3, 4, 5);
    scene.add(key);

    const group = new THREE.Group();
    scene.add(group);

    // Square column: each of the four faces carries one section.
    const PW = 2.3;
    const PH = PW * (H / W);
    const dark = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.55 });
    const bump = noiseTexture();
    bump.repeat.set(3, 4);
    const faceMat = () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, bumpMap: bump, bumpScale: 0.6 });
    const faces = [faceMat(), faceMat(), faceMat(), faceMat()]; // about, work, now, contact
    // BoxGeometry order: +x, -x, +y, -y, +z, -z
    const body = new THREE.Mesh(new THREE.BoxGeometry(PW, PH, PW), [faces[1], faces[3], dark, dark, faces[0], faces[2]]);
    group.add(body);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(PW + 0.16, 0.18, PW + 0.16), dark);
    cap.position.y = PH / 2 + 0.09;
    group.add(cap);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(PW + 0.2, 0.22, PW + 0.2), dark);
    plinth.position.y = -PH / 2 - 0.11;
    group.add(plinth);

    const ledTex = ledTexture();
    const ledMat = new THREE.MeshBasicMaterial({ map: ledTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.3 });
    const ledGeo = new THREE.PlaneGeometry(PW, 0.5);
    ([[0, 1], [Math.PI / 2, 1], [Math.PI, 1], [-Math.PI / 2, 1]] as const).forEach(([ry]) => {
      const led = new THREE.Mesh(ledGeo, ledMat);
      led.rotation.y = ry;
      const off = PW / 2 + 0.004;
      led.position.set(Math.sin(ry) * off, PH / 2 - 0.25, Math.cos(ry) * off);
      group.add(led);
    });

    const floorTex = blobTexture(0.38);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(PW * 2.6, PW * 2.6),
      new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, depthWrite: false }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -PH / 2 - 0.23;
    scene.add(floor);

    const fov = THREE.MathUtils.degToRad(camera.fov / 2);
    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      const needH = (PH + 0.9) / 2 / Math.tan(fov);
      const needW = (PW * 1.04 + 0.15) / 2 / Math.tan(fov) / camera.aspect;
      const d = Math.max(needH, needW) + PW / 2;
      camera.position.set(0, 0.35, d);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const target = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove);

    const start = performance.now();
    let spin = 0;
    const loop = () => {
      const t = (performance.now() - start) / 1000;
      const intro = reduce ? 1 : 1 - Math.pow(1 - Math.min(t / 1.6, 1), 3);
      const idle = reduce ? 0 : Math.sin(t * 0.6);
      const want = -faceIndex(progress.current) * (Math.PI / 2) + target.x * 0.28 + (1 - intro) * -1.1 + idle * 0.03;
      spin += (want - spin) * 0.085;
      group.rotation.y = spin;
      group.rotation.x += (target.y * 0.1 + (1 - intro) * 0.2 - group.rotation.x) * 0.07;
      group.position.y = (reduce ? 0 : Math.sin(t * 0.9) * 0.03) + (1 - intro) * -0.5;
      renderer.domElement.style.opacity = String(intro);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };

    const fontsReady = document.fonts
      ? Promise.all([document.fonts.load(`600 100px "Inter Tight"`), document.fonts.load(`400 20px "JetBrains Mono"`)]).catch(() => undefined)
      : Promise.resolve();
    fontsReady.then(() => {
      if (disposed) return;
      const pages = [drawAbout(), drawPage('03', 'WORK', WORK, true), drawPage('04', 'NOW', NOW, true), drawPage('07', 'CONTACT', CONTACT, true)];
      pages.forEach((page, i) => {
        const tex = new THREE.CanvasTexture(page);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        faces[i].map = tex;
        faces[i].needsUpdate = true;
      });
      loop();
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      ro.disconnect();
      faces.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      dark.dispose();
      body.geometry.dispose();
      cap.geometry.dispose();
      plinth.geometry.dispose();
      ledGeo.dispose();
      ledMat.dispose();
      ledTex.dispose();
      floor.geometry.dispose();
      (floor.material as THREE.Material).dispose();
      floorTex.dispose();
      bump.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [progress]);

  return <div ref={host} className="lp-hero-canvas" aria-hidden="true" />;
};

export default PaperHero;
