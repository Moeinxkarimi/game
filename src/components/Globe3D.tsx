import React, { useEffect, useRef } from 'react';
import { LAND_DOTS } from '../data/landdots';

const D2R = Math.PI / 180;

const vec = (la: number, lo: number): [number, number, number] => {
  const lat = la * D2R;
  const lon = lo * D2R;
  const c = Math.cos(lat);
  return [c * Math.sin(lon), Math.sin(lat), c * Math.cos(lon)];
};

const CITIES = [
  { n: 'TEHRAN', v: vec(35.69, 51.39) },
  { n: 'FRANKFURT', v: vec(50.11, 8.68) },
  { n: 'DUBAI', v: vec(25.2, 55.27) },
  { n: 'TOKYO', v: vec(35.68, 139.69) },
];

const ARCS = [
  [0, 1],
  [0, 2],
  [2, 3],
].map(([a, b]) => {
  const A = CITIES[a].v;
  const B = CITIES[b].v;
  const w = Math.acos(A[0] * B[0] + A[1] * B[1] + A[2] * B[2]);
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= 56; i++) {
    const t = i / 56;
    const s1 = Math.sin((1 - t) * w) / Math.sin(w);
    const s2 = Math.sin(t * w) / Math.sin(w);
    const h = 1 + (0.07 + (0.42 * w) / Math.PI) * Math.sin(Math.PI * t);
    pts.push([
      (A[0] * s1 + B[0] * s2) * h,
      (A[1] * s1 + B[1] * s2) * h,
      (A[2] * s1 + B[2] * s2) * h,
    ]);
  }
  return pts;
});

function buildDotsFloat32(): Float32Array {
  const n = LAND_DOTS.length / 2;
  const v = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const lo = (LAND_DOTS[2 * i] / 10) * D2R;
    const la = (LAND_DOTS[2 * i + 1] / 10) * D2R;
    const c = Math.cos(la);
    v[3 * i] = c * Math.sin(lo);
    v[3 * i + 1] = Math.sin(la);
    v[3 * i + 2] = c * Math.cos(lo);
  }
  return v;
}

const DOTS = buildDotsFloat32();

function rot(
  x: number,
  y: number,
  z: number,
  cl: number,
  sl: number,
  ct: number,
  st: number,
): [number, number, number] {
  const x1 = x * cl - z * sl;
  const z1 = z * cl + x * sl;
  return [x1, y * ct - z1 * st, y * st + z1 * ct];
}

export function Globe3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const cv = canvasRef.current;
    if (!stage || !cv) return;
    const gx = cv.getContext('2d');
    if (!gx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let lonOffset = -45 * D2R;
    let tilt = 12 * D2R;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;
    const t0 = performance.now();

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let renderFrame: (now: number) => void = () => {};

    const sizeGlobe = () => {
      w = stage.clientWidth;
      h = stage.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      if (prefersReducedMotion) renderFrame(performance.now());
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      stage.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      lonOffset -= (e.clientX - lastX) * 0.008;
      tilt = Math.max(-0.6, Math.min(0.6, tilt + (e.clientY - lastY) * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
      if (prefersReducedMotion) renderFrame(performance.now());
    };

    const onPointerUp = () => {
      dragging = false;
    };

    const drawGlobe = (now: number) => {
      if (w > 0 && h > 0) {
        const t = (now - t0) / 1000;
        const autoSpin = prefersReducedMotion || dragging ? 0 : t * 3.2 * D2R;
        const lon0 = lonOffset - autoSpin;
        const cl = Math.cos(lon0);
        const sl = Math.sin(lon0);
        const ct = Math.cos(tilt);
        const st = Math.sin(tilt);
        const cx = w / 2;
        const cy = h / 2;
        const R = Math.min(w, h) * 0.4;

        const g = gx;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, w, h);

        let gr = g.createRadialGradient(cx, cy, R * 0.82, cx, cy, R * 1.32);
        gr.addColorStop(0, 'rgba(47,99,255,.32)');
        gr.addColorStop(0.5, 'rgba(90,128,255,.14)');
        gr.addColorStop(1, 'rgba(238,242,255,0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, w, h);

        gr = g.createRadialGradient(
          cx - 0.28 * R,
          cy - 0.38 * R,
          R * 0.05,
          cx - 0.1 * R,
          cy - 0.1 * R,
          R * 1.2,
        );
        gr.addColorStop(0, '#ffffff');
        gr.addColorStop(0.55, '#f4f7ff');
        gr.addColorStop(0.85, '#e5ecff');
        gr.addColorStop(1, '#cedaff');
        g.beginPath();
        g.arc(cx, cy, R, 0, Math.PI * 2);
        g.fillStyle = gr;
        g.fill();

        g.save();
        g.clip();
        gr = g.createRadialGradient(cx, cy, R * 0.78, cx, cy, R);
        gr.addColorStop(0, 'rgba(47,99,255,0)');
        gr.addColorStop(0.75, 'rgba(47,99,255,.12)');
        gr.addColorStop(1, 'rgba(47,99,255,.45)');
        g.fillStyle = gr;
        g.fillRect(cx - R, cy - R, 2 * R, 2 * R);

        const buckets: number[][] = [[], [], [], [], []];
        const dr = Math.max(1.1, R / 220);
        for (let i = 0; i < DOTS.length; i += 3) {
          const p = rot(DOTS[i], DOTS[i + 1], DOTS[i + 2], cl, sl, ct, st);
          if (p[2] <= 0.02) continue;
          const idx = Math.min(4, Math.floor(p[2] * 5.5));
          buckets[idx].push(
            cx + R * p[0],
            cy - R * p[1],
            dr * (0.55 + 0.5 * Math.sqrt(p[2])),
          );
        }

        g.fillStyle = '#111';
        buckets.forEach((b, k) => {
          if (!b.length) return;
          g.globalAlpha = 0.25 + k * 0.18;
          g.beginPath();
          for (let i = 0; i < b.length; i += 3) {
            g.moveTo(b[i] + b[i + 2], b[i + 1]);
            g.arc(b[i], b[i + 1], b[i + 2], 0, Math.PI * 2);
          }
          g.fill();
        });
        g.restore();
        g.globalAlpha = 1;

        g.lineWidth = 1.4;
        g.beginPath();
        g.arc(cx, cy, R, 0, Math.PI * 2);
        g.strokeStyle = 'rgba(47,99,255,.42)';
        g.stroke();

        g.lineWidth = 1.6;
        g.strokeStyle = 'rgba(47,99,255,.85)';
        ARCS.forEach((pts) => {
          g.beginPath();
          let pen = false;
          for (let i = 0; i < pts.length; i++) {
            const p = rot(pts[i][0], pts[i][1], pts[i][2], cl, sl, ct, st);
            const vis = p[2] > 0 || p[0] * p[0] + p[1] * p[1] > 1;
            if (!vis) {
              pen = false;
              continue;
            }
            const X = cx + R * p[0];
            const Y = cy - R * p[1];
            if (pen) g.lineTo(X, Y);
            else g.moveTo(X, Y);
            pen = true;
          }
          g.stroke();
        });

        g.font = '500 11px "JetBrains Mono", monospace';
        g.textAlign = 'center';
        CITIES.forEach((c) => {
          const p = rot(c.v[0], c.v[1], c.v[2], cl, sl, ct, st);
          if (p[2] <= 0.05) return;
          const X = cx + R * p[0];
          const Y = cy - R * p[1];
          g.globalAlpha = Math.min(1, p[2] * 4);
          g.beginPath();
          g.arc(X, Y, 4.5, 0, Math.PI * 2);
          g.fillStyle = '#2f63ff';
          g.fill();
          g.lineWidth = 1.5;
          g.strokeStyle = '#fff';
          g.stroke();
          g.fillStyle = '#111';
          g.fillText(c.n, X, Y - 9);
        });
        g.globalAlpha = 1;
      }
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawGlobe);
      }
    };
    renderFrame = drawGlobe;

    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerup', onPointerUp);
    stage.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('resize', sizeGlobe);

    sizeGlobe();
    rafId = requestAnimationFrame(drawGlobe);

    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', onPointerUp);
      stage.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', sizeGlobe);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      title="برای چرخش کره سه‌بعدی بکشید"
      className="relative aspect-square max-w-[340px] md:max-w-[520px] w-full mx-auto rounded-[20px] md:rounded-[24px] border border-[var(--border)] overflow-hidden cursor-grab active:cursor-grabbing select-none touch-none"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #eef2ff 0%, #f7f8fc 58%, #ffffff 100%)',
      }}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="کره سه‌بعدی شبکه سرورهای معین"
        className="w-full h-full block"
      />
      <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 inline-flex items-center gap-1.5 md:gap-2 px-2.5 md:px-[13px] py-1.5 md:py-[7px] rounded-full bg-[#111111]/86 text-white font-mono-code text-[10px] md:text-[11px] tracking-[0.05em] backdrop-blur-md pointer-events-none">
        <span className="w-[6px] h-[6px] md:w-[7px] md:h-[7px] rounded-full bg-[#3b82f6] block" />
        <span>3D GLOBAL SERVERS · 12MS</span>
      </div>
    </div>
  );
}
