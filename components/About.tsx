"use client";
import { useEffect, useRef } from "react";
import { STATEMENT, TIMELINE } from "@/lib/content";
import { clamp } from "@/lib/useClock";

const words = STATEMENT.split(" ");

/** Words light up as you read; the timeline fills as you scroll past it. */
export default function About() {
  const st = useRef<HTMLParagraphElement>(null);
  const tl = useRef<HTMLOListElement>(null);

  useEffect(() => {
    let tick = false;
    const frame = () => {
      tick = false;
      const vh = innerHeight, s = st.current, t = tl.current;
      if (!s || !t) return;
      const r = s.getBoundingClientRect();
      const n = Math.round(clamp((vh * 0.8 - r.top) / (r.height + vh * 0.35)) * words.length);
      [...s.children].forEach((w, i) => w.classList.toggle("on", i < n));
      const tr = t.getBoundingClientRect(), tp = clamp((vh * 0.85 - tr.top) / (tr.height + vh * 0.25));
      t.style.setProperty("--prog", String(tp));
      [...t.children].forEach((li, i) => li.classList.toggle("on", i / (t.children.length - 1) <= tp + 0.001));
    };
    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(frame); } };
    frame();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, []);

  return (
    <section className="about" id="about">
      <div className="wrap">
        <p className="kick">About</p>
        <p className="statement" ref={st}>
          {words.map((w, i) => <span className="w" key={i}>{w}{i < words.length - 1 ? " " : ""}</span>)}
        </p>
        <ol className="tl" ref={tl}>
          {TIMELINE.map((t) => (
            <li key={t.title} className={t.now ? "now" : undefined}><span className="when">{t.when}</span><b>{t.title}</b><p>{t.text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
