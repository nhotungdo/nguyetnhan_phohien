"use client";

import { useEffect, useRef } from "react";

interface SnowParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmplitude: number;
  driftPhase: number;
  driftSpeed: number;
  opacity: number;
  isGolden: boolean;
}

/**
 * Hiệu ứng Tuyết Kem & Đốm Kim Sa (Golden Ivory Snowfall) siêu nhẹ bằng HTML5 Canvas.
 * - Tôn trọng prefers-reduced-motion.
 * - Tự giảm mật độ trên mobile để đảm bảo 60fps.
 * - Không cản trở thao tác chuột/chạm (pointer-events-none).
 */
export function ChristmasSnowfall() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particleCount = width < 768 ? 22 : 42;
    const particles: SnowParticle[] = Array.from({ length: particleCount }, (_, i) => {
      const isGolden = i % 4 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: isGolden ? 1.4 + Math.random() * 1.8 : 1.6 + Math.random() * 2.6,
        speedY: 0.35 + Math.random() * 0.65,
        driftAmplitude: 0.25 + Math.random() * 0.55,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: 0.008 + Math.random() * 0.012,
        opacity: isGolden ? 0.3 + Math.random() * 0.32 : 0.28 + Math.random() * 0.35,
        isGolden,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y += p.speedY;
        p.driftPhase += p.driftSpeed;
        p.x += Math.sin(p.driftPhase) * p.driftAmplitude;

        if (p.y > height + 8) {
          p.y = -8;
          p.x = Math.random() * width;
        }
        if (p.x > width + 8) p.x = -8;
        if (p.x < -8) p.x = width + 8;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        if (p.isGolden) {
          // Đốm kim sa ánh vàng mật nhãn
          ctx.fillStyle = `rgba(243, 212, 152, ${p.opacity})`;
          ctx.shadowColor = "rgba(217, 119, 6, 0.35)";
          ctx.shadowBlur = 6;
        } else {
          // Bông tuyết kem lụa ấm áp
          ctx.fillStyle = `rgba(255, 253, 248, ${p.opacity})`;
          ctx.shadowColor = "rgba(15, 62, 48, 0.12)";
          ctx.shadowBlur = 3;
        }
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrameId);
      } else {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40 select-none"
    />
  );
}
