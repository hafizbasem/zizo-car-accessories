import { useEffect, useRef } from 'react';

interface Ribbon {
  yRatio: number;
  amp: number;
  freq: number;
  speed: number;
  phase: number;
  color: string;
  width: number;
}

/**
 * Lightweight GPU-friendly 2D Canvas rendering aerodynamic wind-tunnel light ribbons
 * and subtle golden embers across the Hero backdrop.
 */
export function AmbientMotionCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      scrollBoost = Math.min(2.6, scrollBoost + dy * 0.015);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const ribbons: Ribbon[] = [
      { yRatio: 0.28, amp: 26, freq: 0.0045, speed: 0.016, phase: 0.2, color: 'rgba(245, 183, 0, 0.14)', width: 1.8 },
      { yRatio: 0.44, amp: 34, freq: 0.0038, speed: 0.012, phase: 1.9, color: 'rgba(37, 99, 235, 0.16)', width: 2.1 },
      { yRatio: 0.62, amp: 22, freq: 0.0052, speed: 0.02, phase: 3.4, color: 'rgba(255, 213, 79, 0.11)', width: 1.4 },
    ];

    const particles = Array.from({ length: 18 }, (_, i) => ({
      x: (i / 18) * 100,
      y: ((i * 37) % 100),
      r: (i % 3) + 1.1,
      vx: 0.05 + (i % 4) * 0.02,
      gold: i % 2 === 0,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      scrollBoost *= 0.94;
      const speedMult = 1 + scrollBoost;

      // Aerodynamic wind-tunnel light ribbons
      for (const r of ribbons) {
        r.phase += r.speed * speedMult;
        ctx.beginPath();
        const baseY = height * r.yRatio;
        for (let x = 0; x <= width; x += 14) {
          const y =
            baseY +
            Math.sin(x * r.freq + r.phase) * r.amp +
            Math.cos(x * r.freq * 0.5 - r.phase * 0.6) * (r.amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = r.color;
        ctx.lineWidth = r.width;
        ctx.stroke();
      }

      // Floating ember particles
      for (const p of particles) {
        p.x = (p.x + p.vx * speedMult) % 100;
        const px = (p.x / 100) * width;
        const py = (p.y / 100) * height;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? 'rgba(245, 183, 0, 0.25)' : 'rgba(96, 165, 250, 0.22)';
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
    />
  );
}
