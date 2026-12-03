"use client";
import { useEffect } from "react";

// Tilts each .project-card toward the pointer (desktop, motion allowed).
// The inline transform beats the reveal's `transform: none`; clearing it lets the reveal's
// transform transition ease the card back to flat.
export default function Tilt() {
  useEffect(() => {
    const ok = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const cards = document.querySelectorAll<HTMLElement>(".project-card");
    const move = (e: PointerEvent) => {
      if (!ok.matches) return;
      const el = e.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5; // -0.5 … 0.5
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${-y * 16}deg) rotateY(${x * 20}deg)`; // up to ±8° / ±10°
    };
    const leave = (e: PointerEvent) => { (e.currentTarget as HTMLElement).style.transform = ""; };
    cards.forEach((c) => { c.addEventListener("pointermove", move); c.addEventListener("pointerleave", leave); });
    return () => cards.forEach((c) => { c.removeEventListener("pointermove", move); c.removeEventListener("pointerleave", leave); });
  }, []);
  return null;
}
