"use client";

import TiltedCard from "@/components/ui/TiltedCard";
import { useRef, useCallback } from "react";

/**
 * Profile card for team members.  This component draws inspiration
 * from ReactBits’ Profile Card by layering a glass‑like panel over
 * a subtle glow and animating it on hover.  The card contains the
 * member’s name and role; images are intentionally omitted per the
 * latest brief.  On hover, the card scales slightly and the
 * background glow intensifies.
 */
export default function TeamCard({ name, role, img }: { name: string; role: string; img?: string }) {
  // Generate a pseudo handle for the footer by removing spaces and lowercasing
  const handle = name.toLowerCase().replace(/\s+/g, "");
  // Ref for the hover glow overlay
  const glowRef = useRef<HTMLDivElement>(null);
  // Handler to update the radial gradient based on mouse position within the card
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!glowRef.current) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    // Update the radial gradient: brighter at pointer, fading outwards
    glowRef.current.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 60%)`;
  }, []);
  // When leaving the card, fade out the glow
  const handleMouseLeave = useCallback(() => {
    if (!glowRef.current) return;
    glowRef.current.style.background = "transparent";
  }, []);
  return (
    <TiltedCard
      className="group relative rounded-3xl p-px overflow-hidden bg-gradient-to-br from-brand-500 via-brand-400 to-brand-600"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Hover glow overlay.  It responds to pointer position and fades in on hover. */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "transparent" }}
      />
      {/* Glass panel that holds the content */}
      <div className="relative rounded-[inherit] overflow-hidden bg-black/40 backdrop-blur-lg">
        {/* Optional header image; show placeholder gradient if none provided */}
        {img ? (
          <div className="relative h-40 w-full overflow-hidden rounded-t-[inherit]">
            <img
              src={img}
              alt={name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        ) : (
          <div className="h-40 w-full overflow-hidden rounded-t-[inherit] bg-gradient-to-br from-brand-500/30 via-brand-400/15 to-brand-700/30" />
        )}
        {/* Name and role */}
        <div className="p-6 text-center space-y-1">
          <h3 className="text-xl md:text-2xl font-playfair font-semibold text-white">
            {name}
          </h3>
          <p className="text-sm md:text-base text-zinc-300 italic">{role}</p>
        </div>
        {/* Action bar */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 bg-black/40 backdrop-blur-md">
          <span className="text-xs md:text-sm text-zinc-400">@{handle}</span>
          <a
            href="/contact"
            className="rounded-full bg-brand-500/50 px-3 py-1 text-xs md:text-sm text-white font-semibold transition-colors duration-300 hover:bg-brand-500"
          >
            Contactez‑nous
          </a>
        </div>
      </div>
    </TiltedCard>
  );
}