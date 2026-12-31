import { useEffect, useRef } from 'react';

type ParticleCanvasProps = {
  className?: string;
  density?: number;
  maxParticles?: number;
  palette?: string[];
  connect?: boolean;
  interactive?: boolean;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  alpha: number;
  phase: number;
  wobble: number;
};

function seededRandom(seed: number) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

/** Organic, lightly glowing particles for microscopic and water-inspired backdrops. */
export function ParticleCanvas({
  className = '',
  density = 0.00005,
  maxParticles = 90,
  palette = ['#7be9ff', '#ffffff', '#3aa4ff', '#d5b37a'],
  connect = false,
  interactive = false,
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const random = seededRandom(4242);
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let raf = 0;
    let running = true;
    let time = 0;
    let pointer = { x: -9999, y: -9999 };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(maxParticles, Math.max(26, width * height * density)));
      particles = Array.from({ length: count }, () => {
        const depth = random();
        return {
          x: random() * width,
          y: random() * height,
          vx: (random() - 0.5) * (0.12 + depth * 0.3),
          vy: (random() - 0.5) * (0.1 + depth * 0.22),
          r: 1 + depth * 5.5,
          color: palette[Math.floor(random() * palette.length)],
          alpha: 0.16 + random() * 0.55,
          phase: random() * Math.PI * 2,
          wobble: 0.3 + random() * 1.1,
        };
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      time += reduced ? 0 : 0.008;

      if (connect) {
        ctx.lineWidth = 0.6;
        for (let i = 0; i < particles.length; i += 1) {
          for (let j = i + 1; j < particles.length; j += 1) {
            const a = particles[i];
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
              ctx.strokeStyle = `rgba(112, 220, 255, ${(1 - dist / 120) * 0.09})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      particles.forEach((particle) => {
        if (!reduced) {
          particle.x += particle.vx + Math.cos(time * particle.wobble + particle.phase) * 0.16;
          particle.y += particle.vy + Math.sin(time * particle.wobble * 1.3 + particle.phase) * 0.14;
          if (interactive) {
            const dx = particle.x - pointer.x;
            const dy = particle.y - pointer.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 110 && dist > 0.1) {
              particle.x += (dx / dist) * (1 - dist / 110) * 0.9;
              particle.y += (dy / dist) * (1 - dist / 110) * 0.9;
            }
          }
          if (particle.x < -20) particle.x = width + 20;
          if (particle.x > width + 20) particle.x = -20;
          if (particle.y < -20) particle.y = height + 20;
          if (particle.y > height + 20) particle.y = -20;
        }

        const pulse = 0.78 + Math.sin(time * 1.6 + particle.phase) * 0.22;
        const glowRadius = particle.r * (interactive ? 5.5 : 4.2);
        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          glowRadius,
        );
        gradient.addColorStop(0, particle.color);
        ctx.globalAlpha = Math.min(1, particle.alpha * pulse);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = Math.min(1, particle.alpha * 1.25);
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      if (!reduced && running) raf = requestAnimationFrame(draw);
    };

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const onLeave = () => {
      pointer = { x: -9999, y: -9999 };
    };

    const resizeObserver = new ResizeObserver(() => {
      build();
      if (reduced) draw();
    });
    resizeObserver.observe(canvas);
    build();
    draw();

    const io = new IntersectionObserver(
      ([entry]) => {
        running = entry.isIntersecting;
        if (running && !reduced) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(draw);
        }
      },
      { rootMargin: '120px' },
    );
    io.observe(canvas);
    if (interactive) {
      canvas.addEventListener('pointermove', onPointer, { passive: true });
      canvas.addEventListener('pointerleave', onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      running = false;
      resizeObserver.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onPointer);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, [connect, density, interactive, maxParticles, palette]);

  return <canvas ref={canvasRef} className={`particle-canvas ${className}`} aria-hidden="true" />;
}
