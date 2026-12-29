import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  tint: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  width: number;
  hue: 'cyan' | 'cobalt' | 'white' | 'crimson';
}

/**
 * Full-screen ambient realtime twinkling starfield with smooth diagonal shooting stars.
 * Respects prefers-reduced-motion and renders strictly on a non-interactive canvas behind content.
 */
export function ShootingStarsBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const stars: Star[] = [];
    const meteors: ShootingStar[] = [];

    const createStars = () => {
      stars.length = 0;
      const count = Math.min(130, Math.floor((width * height) / 11500));
      const tints = ['#F5F7FF', '#DCE4FF', '#9FE6FF', '#C4CEFF'];
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.6 + Math.random() * 1.45,
          baseAlpha: 0.25 + Math.random() * 0.6,
          twinkleSpeed: 0.008 + Math.random() * 0.02,
          phase: Math.random() * Math.PI * 2,
          tint: tints[Math.floor(Math.random() * tints.length)],
        });
      }
    };

    const spawnMeteor = () => {
      const startFromTop = Math.random() < 0.65;
      const x = startFromTop
        ? Math.random() * width * 0.95
        : width + 40;
      const y = startFromTop ? -30 : Math.random() * height * 0.5;
      const speed = 7 + Math.random() * 6.5;
      const angle = (Math.PI * (128 + Math.random() * 16)) / 180; // diagonal bottom-left

      const hues: ShootingStar['hue'][] = ['cyan', 'cobalt', 'white', 'cyan', 'crimson'];
      meteors.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 110 + Math.random() * 130,
        life: 0,
        maxLife: 65 + Math.random() * 55,
        width: 1.2 + Math.random() * 1.3,
        hue: hues[Math.floor(Math.random() * hues.length)],
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Seed a couple shooting stars immediately so the sky looks alive on arrival
    if (!reduceMotion) {
      spawnMeteor();
      spawnMeteor();
    }

    let rafId = 0;
    let tick = 0;
    let spawnCooldown = 55;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      // Subtle twinkling distant stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const alpha = reduceMotion
          ? s.baseAlpha * 0.7
          : s.baseAlpha *
            (0.55 + 0.45 * Math.sin(tick * s.twinkleSpeed + s.phase));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.tint;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!reduceMotion) {
        spawnCooldown -= 1;
        if (spawnCooldown <= 0 && meteors.length < 5) {
          spawnMeteor();
          spawnCooldown = 48 + Math.random() * 65;
        }

        // Render active shooting stars (meteors)
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.life += 1;

          const progress = m.life / m.maxLife;
          const fade =
            progress < 0.15
              ? progress / 0.15
              : progress > 0.72
              ? (1 - progress) / 0.28
              : 1;

          const norm = Math.hypot(m.vx, m.vy) || 1;
          const tailX = m.x - (m.vx / norm) * m.length;
          const tailY = m.y - (m.vy / norm) * m.length;

          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          const colorCore =
            m.hue === 'cyan'
              ? `rgba(0, 194, 255, ${0.9 * fade})`
              : m.hue === 'cobalt'
              ? `rgba(66, 99, 255, ${0.9 * fade})`
              : m.hue === 'crimson'
              ? `rgba(255, 51, 78, ${0.75 * fade})`
              : `rgba(245, 247, 255, ${0.9 * fade})`;

          grad.addColorStop(0, `rgba(255, 255, 255, ${0.98 * fade})`);
          grad.addColorStop(0.22, colorCore);
          grad.addColorStop(1, 'rgba(8, 11, 20, 0)');

          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.strokeStyle = grad;
          ctx.lineWidth = m.width;
          ctx.lineCap = 'round';
          ctx.stroke();

          // Luminous meteor head spark
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.width * 1.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * fade})`;
          ctx.shadowColor =
            m.hue === 'crimson'
              ? 'rgba(255, 51, 78, 0.85)'
              : 'rgba(0, 194, 255, 0.9)';
          ctx.shadowBlur = 12;
          ctx.fill();
          ctx.shadowBlur = 0;

          if (
            m.life >= m.maxLife ||
            m.x < -m.length - 60 ||
            m.y > height + m.length + 60
          ) {
            meteors.splice(i, 1);
          }
        }
      }

      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
