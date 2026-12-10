"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Ukuran orbit relatif terhadap radius kanvas (R). rot dalam radian.
const ORBITS = [
  { a: 0.96, b: 0.56, rot: -0.35 },
  { a: 0.84, b: 0.72, rot: 0.9 },
  { a: 0.98, b: 0.42, rot: 0.3 },
  { a: 0.66, b: 0.52, rot: -1.1 },
  { a: 0.5, b: 0.36, rot: 0.6 },
];

const NODES = [
  { label: ["AI", "Marketing"], orbit: 4, angle: 3.3, speed: 0.028, r: 11 },
  { label: ["Website", "SEO & GEO"], orbit: 0, angle: 0.35, speed: 0.025, r: 11 },
  { label: ["Custom", "Web App"], orbit: 1, angle: 1.55, speed: 0.026, r: 12 },
  { label: ["Mobile", "App"], orbit: 3, angle: 4.5, speed: 0.029, r: 12 },
  { label: ["Agentic", "AI"], orbit: 2, angle: 5.7, speed: 0.024, r: 11 },
];

// Pseudo-random deterministik supaya tampilan konsisten tiap load.
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function OrbitField() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const rand = rng(7);
    const nodes = NODES.map((n) => ({ ...n, label: [...n.label] }));
    const particles = Array.from({ length: 70 }, () => ({
      orbit: Math.floor(rand() * ORBITS.length),
      angle: rand() * Math.PI * 2,
      speed: (rand() - 0.5) * 0.12,
      size: 0.6 + rand() * 1.4,
      alpha: 0.22 + rand() * 0.55,
    }));

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let fg = "9 9 11";
    let bg = "255 255 255";
    const tilt = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const col = (rgb: string, a: number) => `rgb(${rgb} / ${a})`;
    const readTheme = () => {
      const isDark = document.documentElement.classList.contains("dark");
      fg = isDark ? "250 250 250" : "9 9 11";
      bg = isDark ? "9 9 11" : "255 255 255";
    };

    const pointOn = (o: (typeof ORBITS)[number], ang: number, R: number) => {
      const x = Math.cos(ang) * o.a * R;
      const y = Math.sin(ang) * o.b * R;
      const c = Math.cos(o.rot);
      const s = Math.sin(o.rot);
      return [x * c - y * s, x * s + y * c] as const;
    };

    const draw = () => {
      if (w <= 0 || h <= 0) return;
      ctx.clearRect(0, 0, w, h);
      const R = (Math.min(w, h) / 2) * 0.86;
      const cx = w / 2;
      const cy = h / 2;

      // Orbit elips
      ORBITS.forEach((o, i) => {
        const ox = tilt.x * R * 0.02 * (i + 1);
        const oy = tilt.y * R * 0.02 * (i + 1);
        ctx.beginPath();
        ctx.ellipse(cx + ox, cy + oy, o.a * R, o.b * R, o.rot, 0, Math.PI * 2);
        ctx.strokeStyle = col(fg, 0.14);
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Partikel
      particles.forEach((p) => {
        const [x, y] = pointOn(ORBITS[p.orbit], p.angle, R);
        ctx.beginPath();
        ctx.arc(
          cx + x + tilt.x * R * 0.03,
          cy + y + tilt.y * R * 0.03,
          p.size,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = col(fg, p.alpha);
        ctx.fill();
      });

      // Garis dari pusat ke node
      const pts = nodes.map((n) => {
        const [x, y] = pointOn(ORBITS[n.orbit], n.angle, R);
        return {
          n,
          x: cx + x + tilt.x * R * 0.05,
          y: cy + y + tilt.y * R * 0.05,
        };
      });
      pts.forEach(({ x, y }) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = col(fg, 0.1);
        ctx.stroke();
      });

      // Inti radial glow
      const cr = R * 0.22;
      const glow = ctx.createRadialGradient(cx, cy, cr * 0.5, cx, cy, cr * 2.5);
      glow.addColorStop(0, col(fg, 0.16));
      glow.addColorStop(1, col(fg, 0));
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, cr * 2.5, 0, Math.PI * 2);
      ctx.fill();

      const core = ctx.createRadialGradient(
        cx - cr * 0.35,
        cy - cr * 0.5,
        cr * 0.05,
        cx,
        cy,
        cr
      );
      core.addColorStop(0, col(fg, 0.25));
      core.addColorStop(0.55, col(bg, 0.94));
      core.addColorStop(1, col(bg, 1));
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fillStyle = core;
      ctx.fill();
      ctx.strokeStyle = col(fg, 0.35);
      ctx.stroke();

      // Node berlabel dengan anti-tabrakan label
      ctx.font = '12px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textBaseline = "middle";
      const placedBoxes: Array<{
        x1: number;
        y1: number;
        x2: number;
        y2: number;
      }> = [];

      pts.forEach(({ n, x, y }) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, n.r);
        g.addColorStop(0, col(fg, 0.95));
        g.addColorStop(0.35, col(fg, 0.52));
        g.addColorStop(1, col(fg, 0.12));
        ctx.beginPath();
        ctx.arc(x, y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, n.r * 1.8, 0, Math.PI * 2);
        ctx.strokeStyle = col(fg, 0.22);
        ctx.stroke();

        const textW = Math.max(...n.label.map((l) => ctx.measureText(l).width));
        const textH = n.label.length * 14 + 6;
        const gap = n.r * 1.8 + 10;
        let right = x >= cx;
        if (right && x + gap + textW > w - 6) right = false;
        if (!right && x - gap - textW < 6) right = true;

        const boxX1 = right ? x + gap : x - gap - textW;
        const boxX2 = boxX1 + textW;
        let labelCenterY = y;

        const overlaps = (cyTest: number) => {
          const y1 = cyTest - textH / 2;
          const y2 = cyTest + textH / 2;
          return placedBoxes.some(
            (b) => boxX1 < b.x2 + 6 && boxX2 + 6 > b.x1 && y1 < b.y2 + 4 && y2 + 4 > b.y1
          );
        };

        for (let step = 1; step <= 4 && overlaps(labelCenterY); step++) {
          const dir = step % 2 === 1 ? 1 : -1;
          const shift = Math.ceil(step / 2) * 22 * dir;
          const candidate = y + shift;
          if (candidate - textH / 2 >= 8 && candidate + textH / 2 <= h - 8) {
            labelCenterY = candidate;
          }
        }

        placedBoxes.push({
          x1: boxX1,
          y1: labelCenterY - textH / 2,
          x2: boxX2,
          y2: labelCenterY + textH / 2,
        });

        ctx.textAlign = right ? "left" : "right";
        ctx.fillStyle = col(fg, 0.78);
        n.label.forEach((line, i) => {
          ctx.fillText(
            line,
            x + (right ? gap : -gap),
            labelCenterY + (i - (n.label.length - 1) / 2) * 14
          );
        });
      });
    };

    const resize = () => {
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible && !document.hidden) {
        nodes.forEach((n) => (n.angle += n.speed * dt));
        particles.forEach((p) => (p.angle += p.speed * dt));
        const k = Math.min(1, dt * 3);
        tilt.x += (target.x - tilt.x) * k;
        tilt.y += (target.y - tilt.y) * k;
        draw();
      }
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    readTheme();
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const themeObserver = new MutationObserver(() => {
      readTheme();
      draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const io = new IntersectionObserver(([entry]) => {
      if (entry) visible = entry.isIntersecting;
    });
    io.observe(host);

    if (!reduce) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className="relative w-full h-full select-none"
      role="img"
      aria-label="Diagram orbit sistem RidleyLab: AI Marketing, Website SEO dan GEO, Custom Web App, Mobile App, dan Agentic AI"
    >
      <canvas ref={canvasRef} className="h-full w-full block" />
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="relative h-16 w-16 sm:h-20 sm:w-20 rounded-full overflow-hidden ring-1 ring-zinc-900/15 dark:ring-white/25 shadow-lg bg-zinc-950">
          <Image
            src="/images/brand/icon.png"
            alt="RidleyLab Logo"
            fill
            sizes="80px"
            priority
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
