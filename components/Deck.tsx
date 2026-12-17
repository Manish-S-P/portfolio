"use client";
import { useEffect, useRef } from "react";
import { clamp, reducedMotion } from "@/lib/useClock";

/** Sticky project cards: each one shrinks and dims a little as the next card slides over it. */
export default function Deck({ children }: { children: React.ReactNode }) {
  const deck = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reducedMotion()) return;
    let tick = false;
    const frame = () => {
      tick = false;
      const cards = [...(deck.current?.children ?? [])] as HTMLElement[];
      const wide = innerWidth > 860;
      cards.forEach((c, i) => {
        const nx = cards[i + 1];
        if (!nx) return;
        const p = wide ? clamp(1 - (nx.getBoundingClientRect().top - 88) / c.offsetHeight) : 0;
        c.style.transform = p ? `scale(${1 - p * 0.06})` : "";
        c.style.setProperty("--o", (p * 0.4).toFixed(3));
      });
    };
    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(frame); } };
    frame();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, []);
  return <div className="deck" ref={deck}>{children}</div>;
}
