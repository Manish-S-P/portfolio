"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { reducedMotion } from "@/lib/useClock";

const REVEAL = "main h2,section h2:not(#play h2),.work-head p,.bento .cell,.contact .lede,.mail,.acts";

/** Site-wide effects: custom cursor, magnetic buttons and reveal-on-scroll. Re-runs on each page. */
export default function Cursor() {
  const cur = useRef<HTMLDivElement>(null);
  const path = usePathname();

  // reveal headings and cards once as they scroll into view
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(REVEAL)];
    document.querySelectorAll<HTMLElement>(".bento .cell").forEach((c, i) => c.style.setProperty("--d", i * 70 + "ms"));
    els.forEach((el) => el.classList.add("rv"));
    if (reducedMotion() || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);

  // custom cursor and magnetic buttons, fine pointers only
  useEffect(() => {
    const c = cur.current;
    if (!c || reducedMotion() || !matchMedia("(pointer:fine)").matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: MouseEvent) => { x = e.clientX; y = e.clientY; };
    const over = (e: MouseEvent) => c.classList.toggle("big", !!(e.target as HTMLElement).closest("a,button,.pc"));
    const loop = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; c.style.transform = `translate(${cx}px,${cy}px)`; raf = requestAnimationFrame(loop); };
    loop();
    addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    const mags = [...document.querySelectorAll<HTMLElement>(".mag")];
    const offs = mags.map((b) => {
      const m = (e: MouseEvent) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px,${(e.clientY - r.top - r.height / 2) * 0.4}px)`; };
      const l = () => { b.style.transform = ""; };
      b.addEventListener("mousemove", m); b.addEventListener("mouseleave", l);
      return () => { b.removeEventListener("mousemove", m); b.removeEventListener("mouseleave", l); };
    });
    return () => { cancelAnimationFrame(raf); removeEventListener("mousemove", move); document.removeEventListener("mouseover", over); offs.forEach((f) => f()); };
  }, [path]);

  return <div className="cur" ref={cur} aria-hidden="true" />;
}
