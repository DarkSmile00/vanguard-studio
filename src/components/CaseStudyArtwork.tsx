import { useEffect, useRef } from 'react';
import type { CaseStudyId } from '../data/studioData';

interface CaseStudyArtworkProps {
  studyId: CaseStudyId;
  active?: boolean;
  className?: string;
}

function drawSolstice(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  // Architectural limestone & obsidian light-plane composition
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#0c0c10');
  bg.addColorStop(0.55, '#15141a');
  bg.addColorStop(1, '#09090c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Warm solar aperture wash
  const sunX = w * (0.68 + Math.sin(t * 0.45) * 0.04);
  const sunY = h * (0.34 + Math.cos(t * 0.35) * 0.03);
  const radial = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, w * 0.56);
  radial.addColorStop(0, 'rgba(229, 192, 123, 0.36)');
  radial.addColorStop(0.45, 'rgba(229, 192, 123, 0.09)');
  radial.addColorStop(1, 'rgba(7, 7, 9, 0)');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, w, h);

  // Brutalist architectural slabs casting golden-ratio shadows
  ctx.save();
  for (let i = 0; i < 6; i++) {
    const progress = i / 5;
    const x = w * (0.12 + progress * 0.14);
    const y = h * (0.18 + progress * 0.075);
    const slabW = w * (0.58 - progress * 0.07);
    const slabH = h * (0.58 - progress * 0.06);

    ctx.strokeStyle =
      i === 2
        ? 'rgba(229, 192, 123, 0.58)'
        : `rgba(250, 250, 249, ${0.07 + progress * 0.09})`;
    ctx.lineWidth = i === 2 ? 1.4 : 0.9;
    ctx.strokeRect(
      x + Math.sin(t * 0.6 + i) * 3,
      y + Math.cos(t * 0.5 + i) * 2,
      slabW,
      slabH,
    );
  }
  ctx.restore();

  // Golden azimuth arc & solar horizon
  ctx.beginPath();
  ctx.arc(w * 0.66, h * 0.62, Math.min(w, h) * 0.34, Math.PI * 1.05, Math.PI * 1.92);
  ctx.strokeStyle = 'rgba(229, 192, 123, 0.62)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(w * 0.08, h * 0.62);
  ctx.lineTo(w * 0.92, h * 0.62);
  ctx.strokeStyle = 'rgba(250, 250, 249, 0.14)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Architectural zenith point
  ctx.beginPath();
  ctx.arc(sunX, sunY, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = '#e5c07b';
  ctx.fill();
}

function drawKinetix(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  // Aerodynamic wind-tunnel streamlines in obsidian + electric violet
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#07070c');
  bg.addColorStop(0.5, '#110f1d');
  bg.addColorStop(1, '#08080c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(w * 0.54, h * 0.48, 8, w * 0.54, h * 0.48, w * 0.52);
  glow.addColorStop(0, 'rgba(139, 92, 246, 0.34)');
  glow.addColorStop(0.55, 'rgba(139, 92, 246, 0.08)');
  glow.addColorStop(1, 'rgba(7, 7, 9, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Precision aerodynamic airflow curves
  const lineCount = 18;
  for (let i = 0; i < lineCount; i++) {
    const norm = i / (lineCount - 1);
    const baseY = h * (0.14 + norm * 0.72);
    const distFromCenter = Math.abs(norm - 0.52);
    const lift = Math.exp(-distFromCenter * 5.2) * h * 0.22;

    ctx.beginPath();
    for (let x = 0; x <= w; x += 12) {
      const nx = x / w;
      const bell = Math.exp(-Math.pow((nx - 0.52) / 0.24, 2));
      const wave = Math.sin(nx * 8 - t * 2.2 + i * 0.3) * 3.5 * (1 - distFromCenter);
      const y = baseY - lift * bell + wave;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    const isAccent = i === 7 || i === 8 || i === 9;
    ctx.strokeStyle = isAccent
      ? `rgba(167, 139, 250, ${0.72 - Math.abs(i - 8) * 0.14})`
      : `rgba(250, 250, 249, ${0.08 + (1 - distFromCenter) * 0.14})`;
    ctx.lineWidth = isAccent ? 1.7 : 0.9;
    ctx.stroke();
  }

  // Sculptural velocity silhouette ridge
  ctx.beginPath();
  ctx.moveTo(w * 0.18, h * 0.62);
  ctx.bezierCurveTo(w * 0.36, h * 0.38, w * 0.64, h * 0.36, w * 0.82, h * 0.58);
  ctx.strokeStyle = 'rgba(229, 192, 123, 0.72)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
}

function drawAura(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  // Refractive olfactory botanical light rings in champagne & deep plum
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#100d13');
  bg.addColorStop(0.5, '#19131c');
  bg.addColorStop(1, '#0b0a0e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const cy = h * 0.5;

  const warmOrb = ctx.createRadialGradient(
    cx - w * 0.08,
    cy - h * 0.06,
    6,
    cx,
    cy,
    w * 0.48,
  );
  warmOrb.addColorStop(0, 'rgba(229, 192, 123, 0.34)');
  warmOrb.addColorStop(0.45, 'rgba(139, 92, 246, 0.18)');
  warmOrb.addColorStop(1, 'rgba(11, 10, 14, 0)');
  ctx.fillStyle = warmOrb;
  ctx.fillRect(0, 0, w, h);

  // Harmonic interference rings (scent diffusion)
  for (let i = 1; i <= 9; i++) {
    const r = Math.min(w, h) * (0.075 * i) + Math.sin(t * 0.9 + i * 0.5) * 3;
    ctx.beginPath();
    ctx.ellipse(
      cx + Math.cos(t * 0.4 + i) * 4,
      cy + Math.sin(t * 0.35 + i) * 3,
      r * 1.18,
      r * 0.82,
      Math.PI / 9 + i * 0.06,
      0,
      Math.PI * 2,
    );
    ctx.strokeStyle =
      i % 3 === 0
        ? 'rgba(229, 192, 123, 0.5)'
        : i % 2 === 0
          ? 'rgba(167, 139, 250, 0.28)'
          : 'rgba(250, 250, 249, 0.12)';
    ctx.lineWidth = i === 3 || i === 6 ? 1.4 : 0.9;
    ctx.stroke();
  }

  // Refractive vertical flacon axis
  ctx.beginPath();
  ctx.moveTo(cx, h * 0.12);
  ctx.lineTo(cx, h * 0.88);
  ctx.strokeStyle = 'rgba(229, 192, 123, 0.28)';
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawMeridian(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  // Swiss topographic capital strata & meridian coordinate arcs
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#08090d');
  bg.addColorStop(0.55, '#101119');
  bg.addColorStop(1, '#08080b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle coordinate grid
  ctx.strokeStyle = 'rgba(250, 250, 249, 0.05)';
  ctx.lineWidth = 1;
  const cols = 8;
  const rows = 6;
  for (let c = 1; c < cols; c++) {
    const x = (w / cols) * c;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let r = 1; r < rows; r++) {
    const y = (h / rows) * r;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Topographic institutional yield ribbons
  for (let i = 0; i < 11; i++) {
    const base = h * (0.24 + i * 0.055);
    ctx.beginPath();
    for (let x = 0; x <= w; x += 14) {
      const nx = x / w;
      const y =
        base -
        nx * h * 0.12 +
        Math.sin(nx * Math.PI * 2.2 + i * 0.42 + t * 0.55) * 14 +
        Math.cos(nx * Math.PI * 4.5 - i * 0.25) * 5;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle =
      i === 4
        ? 'rgba(229, 192, 123, 0.72)'
        : i === 6
          ? 'rgba(139, 92, 246, 0.65)'
          : `rgba(250, 250, 249, ${0.07 + i * 0.014})`;
    ctx.lineWidth = i === 4 || i === 6 ? 1.6 : 0.9;
    ctx.stroke();
  }

  // Meridian focal node
  const nodeX = w * 0.625;
  const nodeY = h * 0.42;
  ctx.beginPath();
  ctx.arc(nodeX, nodeY, 24, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(229, 192, 123, 0.35)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(nodeX, nodeY, 4, 0, Math.PI * 2);
  ctx.fillStyle = '#e5c07b';
  ctx.fill();
}

export function CaseStudyArtwork({
  studyId,
  active = false,
  className = '',
}: CaseStudyArtworkProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let time = 0.8;

    const renderFrame = (t: number) => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(320, Math.round(rect.width || 640));
      const height = Math.max(200, Math.round(rect.height || 400));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      switch (studyId) {
        case 'solstice':
          drawSolstice(ctx, width, height, t);
          break;
        case 'kinetix':
          drawKinetix(ctx, width, height, t);
          break;
        case 'aura':
          drawAura(ctx, width, height, t);
          break;
        case 'meridian':
          drawMeridian(ctx, width, height, t);
          break;
      }
    };

    // Always draw crisp initial generative frame immediately
    renderFrame(time);

    if (active && !prefersReduced) {
      let last = performance.now();
      const loop = (now: number) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        time += dt;
        renderFrame(time);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    const handleResize = () => renderFrame(time);
    window.addEventListener('resize', handleResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [studyId, active]);

  return (
    <div
      className={`relative overflow-hidden bg-[#0c0c10] ${className}`}
      data-testid={`case-artwork-${studyId}`}
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        aria-hidden="true"
      />
      {/* Crisp vector architectural registration marks */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
        viewBox="0 0 600 380"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 20 32 L 20 20 L 32 20 M 568 20 L 580 20 L 580 32 M 20 348 L 20 360 L 32 360 M 568 360 L 580 360 L 580 348"
          fill="none"
          stroke="rgba(250, 250, 249, 0.28)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
