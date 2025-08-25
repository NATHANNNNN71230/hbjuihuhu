"use client";

import { useEffect, useRef, useState } from "react";

/**
 * RingCarousel displays a collection of panels arranged on a 3D ring.
 * The carousel gently rotates on its own and can be controlled via
 * next/prev buttons. Each child is positioned evenly around the
 * circumference of the ring using CSS 3D transforms. On hover, the
 * rotation pauses to allow the visitor to explore the content. This
 * component does not impose any specific styling on its children beyond
 * absolute positioning, so the caller should style the panels as
 * desired (e.g. add backgrounds, images, text). The ring effect adds
 * depth and a premium feel reminiscent of immersive showrooms.
 */
export default function RingCarousel({
  items,
  autoRotate = true,
  interval = 6000,
}: {
  /** Array of elements to render around the ring */
  items: React.ReactNode[];
  /** Whether the carousel should rotate automatically */
  autoRotate?: boolean;
  /** Time in ms between automatic rotations */
  interval?: number;
}) {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [angle, setAngle] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Position each panel evenly around the ring when mounted
  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;
    const panels = Array.from(ring.children) as HTMLDivElement[];
    const count = panels.length;
    const radius = 320; // radius of the ring in px
    panels.forEach((panel, i) => {
      const theta = (i * 360) / count;
      panel.style.transform = `rotateY(${theta}deg) translateZ(${radius}px)`;
    });
  }, [items.length]);

  // Automatically rotate the ring at a fixed interval
  useEffect(() => {
    if (!autoRotate) return;
    function start() {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setAngle((prev) => prev - 360 / items.length);
      }, interval);
    }
    start();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [autoRotate, interval, items.length]);

  function rotate(step: number) {
    setAngle((prev) => prev + step * (360 / items.length));
  }

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div
        className="relative h-[22rem] w-full [perspective:1000px]"
        onMouseEnter={() => {
          // Pause auto rotation on hover
          if (timerRef.current) clearInterval(timerRef.current);
        }}
        onMouseLeave={() => {
          // Resume auto rotation when leaving
          if (autoRotate) {
            timerRef.current = setInterval(() => {
              setAngle((prev) => prev - 360 / items.length);
            }, interval);
          }
        }}
      >
        <div
          ref={ringRef}
          className="absolute left-1/2 top-1/2 h-full w-full origin-center"
          style={{
            transformStyle: "preserve-3d",
            transform: `translate(-50%, -50%) rotateY(${angle}deg)`,
            transition: "transform 1s ease-in-out",
          }}
        >
          {items.map((item, idx) => (
            <div
              key={idx}
              className="absolute h-56 w-64"
              style={{ backfaceVisibility: "hidden" }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex gap-4">
          <button
            onClick={() => rotate(1)}
            className="rounded-full bg-white/10 px-4 py-2 text-sm text-white transition-colors hover:bg-white/20"
          >
            ◀
          </button>
          <button
            onClick={() => rotate(-1)}
            className="rounded-full bg-white/10 px-4 py-2 text-sm text-white transition-colors hover:bg-white/20"
          >
            ▶
          </button>
      </div>
    </div>
  );
}