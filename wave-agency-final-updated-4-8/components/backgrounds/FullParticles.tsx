"use client";
import { useEffect, useRef } from "react";

/**
 * FullParticles renders a canvas that fills the entire viewport and draws
 * small points that gently float around. It is inspired by the existing
 * ParticlesBg component but stretches to the full screen height to
 * create a subtle star‑field effect across the page. The animation
 * respects the `prefers-reduced-motion` media query and will not run
 * if the user prefers reduced motion. You can adjust the density to
 * control how many points are drawn (value between 0 and 1 recommended).
 */
export default function FullParticles({ density = 0.7 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  /**
   * Inspired by the ReactBits particles demo, this implementation
   * generates a number of particles that orbit around a moving centre
   * point. The centre follows the user's pointer with a spring-like
   * motion, giving the impression that the stars are being dragged
   * behind the cursor. Each particle has its own radius, angle and
   * angular velocity, resulting in a beautiful swirling pattern.
   */
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (prefersReduced.matches) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    // handle resize
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    // compute particle count proportional to area. dividing by 2500
    // yields roughly the same density as the ReactBits demo.
    const count = Math.floor((width * height) / 2500 * density);
    const maxRadius = Math.sqrt(width * width + height * height) * 0.5;
    // initial centre (target and current) start at centre of screen
    let targetX = width / 2;
    let targetY = height / 2;
    let cx = targetX;
    let cy = targetY;
    // track pointer movements
    const handleMove = (e: MouseEvent) => {
      // Use clientX/Y because canvas is fixed relative to viewport
      targetX = e.clientX;
      targetY = e.clientY;
    };
    window.addEventListener("mousemove", handleMove);
    // create particles with random starting positions and speeds
    const particles = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * maxRadius;
      // slower velocities for larger radii to produce layering
      const speed = 0.0003 + Math.random() * 0.0005;
      const size = 0.5 + Math.random() * 2.5;
      return { angle, radius, speed, size };
    });
    const animate = () => {
      // ease the centre toward the pointer (simple spring)
      cx += (targetX - cx) * 0.05;
      cy += (targetY - cy) * 0.05;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      for (const p of particles) {
        p.angle += p.speed;
        if (p.angle > Math.PI * 2) p.angle -= Math.PI * 2;
        const x = cx + Math.cos(p.angle) * p.radius;
        const y = cy + Math.sin(p.angle) * p.radius;
        // Only draw visible particles to improve performance
        if (x >= -10 && x <= width + 10 && y >= -10 && y <= height + 10) {
          ctx.beginPath();
          ctx.arc(x, y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(animate);
    };
    animate();
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMove);
    };
  }, [density]);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-90"
    />
  );
}