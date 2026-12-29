import { useEffect, useRef } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

/**
 * Fluid electric cobalt-to-cyan spline cursor trail (desktop fine-pointer only).
 * Respects prefers-reduced-motion and renders on a lightweight transparent canvas.
 */
export function FluidCursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const points: TrailPoint[] = [];
    const MAX_POINTS = 26;
    let rafId = 0;

    const handleMove = (event: MouseEvent) => {
      points.push({
        x: event.clientX,
        y: event.clientY,
        life: 1,
      });
      if (points.length > MAX_POINTS) {
        points.shift();
      }
    };

    const handleLeave = () => {
      points.length = 0;
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('resize', resize, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Decay trail point lifetimes smoothly
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].life -= 0.042;
        if (points[i].life <= 0) {
          points.splice(i, 1);
        }
      }

      if (points.length > 2) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Outer electric blue glow ribbon
        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const t = i / points.length;
          const alpha = Math.max(0, p1.life * t * 0.55);

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle =
            i > points.length * 0.65
              ? `rgba(0, 194, 255, ${alpha})`
              : `rgba(66, 99, 255, ${alpha})`;
          ctx.lineWidth = Math.max(1, t * 11 * p1.life);
          ctx.shadowColor = 'rgba(0, 194, 255, 0.55)';
          ctx.shadowBlur = 16;
          ctx.stroke();
        }

        // Crisp inner bright filament core
        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const t = i / points.length;
          const alpha = Math.max(0, p1.life * t * 0.72);

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(220, 240, 255, ${alpha})`;
          ctx.lineWidth = Math.max(0.6, t * 2.6 * p1.life);
          ctx.shadowBlur = 0;
          ctx.stroke();
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95] hidden lg:block"
    />
  );
}
