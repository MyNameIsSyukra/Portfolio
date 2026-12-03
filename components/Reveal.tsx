"use client";
import { useEffect } from "react";

// Marks .reveal / .reveal-group elements visible once as they scroll into view. CSS does the motion.
export default function Reveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-group");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.setAttribute("data-visible", ""); io.unobserve(e.target); }
      }
    }, { rootMargin: "0px 0px -80px 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
