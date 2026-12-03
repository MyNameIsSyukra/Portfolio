"use client";
import { useEffect } from "react";

// Feeds the pointer position (--mx / --my) to every card in #skills; CSS draws the spotlight.
export default function Spotlight() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const section = document.getElementById("skills");
    if (!section) return;
    const cards = [...section.querySelectorAll<HTMLElement>(".card")];
    const move = (e: PointerEvent) => {
      const rects = cards.map((c) => c.getBoundingClientRect()); // read all first, then write: no layout thrash
      cards.forEach((c, i) => {
        c.style.setProperty("--mx", `${e.clientX - rects[i].left}px`);
        c.style.setProperty("--my", `${e.clientY - rects[i].top}px`);
      });
    };
    section.addEventListener("pointermove", move);
    return () => section.removeEventListener("pointermove", move);
  }, []);
  return null;
}
