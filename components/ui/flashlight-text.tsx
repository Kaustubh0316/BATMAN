"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface FlashlightTextProps {
  paragraphs: string[];
  className?: string;
  paragraphClassName?: string;
  radius?: number;
}

/**
 * FlashlightText
 *
 * Cursor-tracked radial spotlight text effect that cleanly activates ONLY when
 * the cursor is hovering directly over the text, and ends completely when the
 * cursor leaves the text, restoring uniform, crystal-clear readability.
 */
export function FlashlightText({
  paragraphs,
  className,
  paragraphClassName,
  radius = 165,
}: FlashlightTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [spot, setSpot] = useState({ x: -999, y: -999 });

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setIsHovered(true);
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (!isHovered) setIsHovered(true);
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handlePointerLeave = () => {
    // When the cursor is off the text, end the hover effect completely
    setIsHovered(false);
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("relative space-y-5 cursor-default select-text", className)}
    >
      {/* BASE LAYER: Uniform, legible resting text (active when cursor is off text) */}
      <div className="space-y-5">
        {paragraphs.map((paragraph, index) => (
          <p
            key={`base-${index}`}
            className={cn(
              "font-sans text-base sm:text-lg md:text-[19px] font-normal leading-[1.68] tracking-[-0.005em] text-[#dce2ec]/85 transition-colors duration-200 break-words",
              paragraphClassName
            )}
          >
            {paragraph}
          </p>
        ))}
      </div>

      {/* HOVER SPOTLIGHT LAYER: Only active when cursor is directly ON the text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 space-y-5 pointer-events-none select-none transition-opacity duration-200 ease-out"
        style={{
          opacity: isHovered ? 1 : 0,
          WebkitMaskImage: isHovered
            ? `radial-gradient(circle ${radius}px at ${spot.x}px ${spot.y}px, #000 0%, rgba(0,0,0,0.5) 55%, transparent 100%)`
            : "none",
          maskImage: isHovered
            ? `radial-gradient(circle ${radius}px at ${spot.x}px ${spot.y}px, #000 0%, rgba(0,0,0,0.5) 55%, transparent 100%)`
            : "none",
        }}
      >
        {paragraphs.map((paragraph, index) => (
          <p
            key={`spot-${index}`}
            className={cn(
              "font-sans text-base sm:text-lg md:text-[19px] font-medium leading-[1.68] tracking-[-0.005em] text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.45)] break-words",
              paragraphClassName
            )}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}

export default FlashlightText;
