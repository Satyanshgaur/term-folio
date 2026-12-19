import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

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

function drawPoster(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = INK;
  ctx.textBaseline = 'alphabetic';

  ctx.font = `500 30px ${SANS}`;
  ['Satyansh Gaur', 'Inference & systems', 'New Delhi, IN'].forEach((t, i) => ctx.fillText(t, PAD, 110 + i * 38));

  // Name, fitted to the sheet width.
  let size = 250;
  ctx.font = `600 ${size}px ${SANS}`;
  const fit = ((W - PAD * 2) / ctx.measureText('SATYANSH').width) * size;
  size = Math.floor(fit * 0.985);
  ctx.font = `600 ${size}px ${SANS}`;
  ctx.fillText('SATYANSH', PAD - 6, 440);
  ctx.fillText('GAUR', PAD - 6, 440 + size * 0.86);

  // Outline pills, like the "PLEASURE" tag on bpco.kr.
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

  // About rows: what I do, experience, Kaggle, competitions.
  const top = 800;
  ctx.fillStyle = 'rgba(20,20,20,.25)';
  ctx.fillRect(PAD, top - 40, W - PAD * 2, 2);
  const wrap = (text: string, maxW: number) => {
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
  };
  let cy = top + 20;
  ABOUT.forEach(([label, text]) => {
    ctx.font = `400 21px ${MONO}`;
    const lw = ctx.measureText(label).width;
    ctx.fillStyle = 'rgba(255,222,89,.9)';
    ctx.fillRect(PAD - 6, cy - 20, lw + 12, 30);
    ctx.fillStyle = INK;
    ctx.fillText(label, PAD, cy);
    ctx.font = `500 29px ${SANS}`;
    wrap(text, W - PAD * 2).forEach((ln, i) => ctx.fillText(ln, PAD, cy + 42 + i * 37));
    cy += 42 + wrap(text, W - PAD * 2).length * 37 + 34;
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

function shadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(0,0,0,.32)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

const PaperHero: React.FC = () => {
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
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);

    scene.add(new THREE.AmbientLight(0xffffff, 1.9));
    const key = new THREE.DirectionalLight(0xffffff, 0.9);
    key.position.set(-3, 4, 5);
    scene.add(key);

    const group = new THREE.Group();
    scene.add(group);

    // Gently curved sheet, like the poster wrapped on the kiosk.
    const PW = 3;
    const PH = PW * (H / W);
    const geo = new THREE.PlaneGeometry(PW, PH, 80, 1);
    const pos = geo.attributes.position;
    const R = 7;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      pos.setZ(i, R - Math.sqrt(R * R - x * x));
    }
    geo.computeVertexNormals();
    const bump = noiseTexture();
    bump.repeat.set(3, 4);
    const paperMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, bumpMap: bump, bumpScale: 0.6 });
    const sheet = new THREE.Mesh(geo, paperMat);
    group.add(sheet);

    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(PW + 0.12, 0.16, 0.34),
      new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.55 }),
    );
    cap.position.set(0, PH / 2 + 0.06, 0.1);
    group.add(cap);

    const shadowTex = shadowTexture();
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(PW * 1.5, PH * 0.9),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
    );
    shadow.position.set(0.1, -0.2, -0.5);
    scene.add(shadow);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      const need = (PH + 1.0) / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const needW = (PW + 0.6) / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / camera.aspect;
      camera.position.set(0, 0, Math.max(need, needW));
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
    const loop = () => {
      const t = (performance.now() - start) / 1000;
      const intro = reduce ? 1 : 1 - Math.pow(1 - Math.min(t / 1.4, 1), 3);
      const idle = reduce ? 0 : Math.sin(t * 0.6);
      const ty = target.x * 0.38 + (1 - intro) * -0.9 + idle * 0.04;
      const tx = target.y * 0.16 + (1 - intro) * 0.25;
      group.rotation.y += (ty - group.rotation.y) * 0.07;
      group.rotation.x += (tx - group.rotation.x) * 0.07;
      group.position.y = (reduce ? 0 : Math.sin(t * 0.9) * 0.03) + (1 - intro) * -0.4;
      renderer.domElement.style.opacity = String(intro);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };

    const fontsReady = document.fonts
      ? Promise.all([document.fonts.load(`600 100px "Inter Tight"`), document.fonts.load(`400 20px "JetBrains Mono"`)]).catch(() => undefined)
      : Promise.resolve();
    fontsReady.then(() => {
      if (disposed) return;
      const tex = new THREE.CanvasTexture(drawPoster());
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      paperMat.map = tex;
      paperMat.needsUpdate = true;
      loop();
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      ro.disconnect();
      renderer.dispose();
      geo.dispose();
      paperMat.map?.dispose();
      bump.dispose();
      shadowTex.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={host} className="lp-hero-canvas" aria-hidden="true" />;
};

export default PaperHero;
