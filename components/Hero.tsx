"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { clamp, reducedMotion, useClock } from "@/lib/useClock";

export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const nm = useRef<HTMLDivElement>(null);
  const nameEl = useRef<HTMLHeadingElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [lines, setLines] = useState<string[]>(["Manish S P"]);
  const [lit, setLit] = useState(false);
  const clock = useClock();

  // one line on wide screens, two on phones, sized to fit the screen
  useLayoutEffect(() => {
    const fit = () => {
      const next = innerWidth < 600 ? ["Manish", "S P"] : ["Manish S P"];
      setLines((cur) => (cur.length === next.length ? cur : next));
      const n = nameEl.current, g = glow.current;
      if (!n || !g) return;
      n.style.fontSize = g.style.fontSize = "100px";
      const w = Math.max(...[...n.querySelectorAll(".ln>span")].map((x) => x.getBoundingClientRect().width));
      const k = n.querySelectorAll(".ln").length;
      const fs = Math.min((100 * (innerWidth * 0.9 - 16)) / w, (innerHeight * (k > 1 ? 0.36 : 0.3)) / (0.9 * k), 260);
      n.style.fontSize = g.style.fontSize = fs.toFixed(1) + "px";
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, [lines.length]);

  useEffect(() => {
    const reduce = reducedMotion();
    const pre = document.documentElement.classList.contains("pre");

    // intro counter (the curtain itself is timed in CSS so it can never get stuck)
    if (pre && counter.current) {
      const t0 = performance.now();
      const up = (t: number) => {
        const k = Math.min(1, (t - t0) / 1000);
        counter.current!.textContent = String(Math.round(100 * (1 - (1 - k) ** 3)));
        if (k < 1) requestAnimationFrame(up);
      };
      requestAnimationFrame(up);
    }
    const litTimer = setTimeout(() => setLit(true), pre ? 2300 : 1100);

    // a soft light follows the cursor (or drifts on its own); the name tilts with a real mouse and fades as you scroll
    let tx = 0.5, ty = 0.42, sx = 0.5, sy = 0.42, mouse = false, raf = 0;
    const t0 = performance.now();
    const onMove = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; mouse = true; tx = e.clientX / innerWidth; ty = e.clientY / innerHeight; };
    addEventListener("pointermove", onMove, { passive: true });
    const loop = (now: number) => {
      const h = hero.current, inn = inner.current, g = glow.current, box = nm.current;
      if (h && inn && g && box && scrollY < h.offsetHeight) {
        const p = clamp(scrollY / (h.offsetHeight - innerHeight));
        if (!mouse && !reduce) { const t = (now - t0) / 1000; tx = 0.5 + Math.sin(t * 0.55) * 0.3; ty = 0.45 + Math.sin(t * 0.8) * 0.12; }
        sx += (tx - sx) * 0.07; sy += (ty - sy) * 0.07;
        const r = box.getBoundingClientRect();
        g.style.setProperty("--mx", (sx * innerWidth - r.left).toFixed(1) + "px");
        g.style.setProperty("--my", (sy * innerHeight - r.top).toFixed(1) + "px");
        const base = `translateY(${(-p * 40).toFixed(1)}px) scale(${(1 + p * 0.22).toFixed(4)})`;
        // stay 2D (crisp text) unless the mouse is tilting it
        inn.style.transform = mouse && !reduce
          ? `perspective(1400px) ${base} rotateX(${((0.5 - sy) * 7).toFixed(2)}deg) rotateY(${((sx - 0.5) * 9).toFixed(2)}deg)`
          : p ? base : "none";
        inn.style.opacity = Math.max(0, 1 - p * 1.3).toFixed(3);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { clearTimeout(litTimer); cancelAnimationFrame(raf); removeEventListener("pointermove", onMove); };
  }, []);

  const name = lines.map((l, i) => (
    <span className="ln" key={l}><span style={{ "--d": `${i * 0.12}s` } as React.CSSProperties}>{l}</span></span>
  ));

  return (
    <>
      <div className="intro" aria-hidden="true"><span className="ic" ref={counter}>0</span><span className="in">Manish S P, portfolio</span></div>
      <header className={lit ? "hero lit" : "hero"} id="top" ref={hero}>
        <div className="pin">
          <div className="grid-fade" aria-hidden="true" />
          <div className="inner" ref={inner}>
            <div className="nm" ref={nm}>
              <h1 className="word" id="name" aria-label="Manish S P" ref={nameEl}>{name}</h1>
              <div className="word glow" aria-hidden="true" ref={glow}>{name}</div>
            </div>
            <p className="sub">I love building software, from the first idea <em>to production.</em></p>
            <div className="hbtns"><a className="hb solid" href="#work">See my work</a><a className="hb" href="#contact">Get in touch</a></div>
          </div>
          <div className="hbar">
            <span>Software engineer in Bengaluru<b>{clock}</b></span>
            <div className="cue" aria-hidden="true" />
            <div className="badge" aria-hidden="true">
              <svg viewBox="0 0 120 120"><defs><path id="circ" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" /></defs><text fontSize="11.5" fontWeight="600" letterSpacing="2.4" fill="currentColor"><textPath href="#circ">OPEN TO WORK ✦ CLASS OF 2027 ✦ </textPath></text></svg>
              <b>↓</b>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
