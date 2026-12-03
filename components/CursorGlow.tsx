"use client";
import { useEffect, useRef } from "react";

// A soft glow that trails the cursor across the whole page. Desktop pointers only, off for reduced motion.
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const glow = ref.current;
    if (!glow) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      glow.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
      glow.style.opacity = "1";
    };
    // relatedTarget is null only when the pointer leaves the window.
    const out = (e: PointerEvent) => { if (!e.relatedTarget) glow.style.opacity = "0"; };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerout", out);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerout", out); };
  }, []);
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}
