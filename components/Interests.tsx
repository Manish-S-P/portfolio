"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { INTERESTS } from "@/lib/content";
import { reducedMotion } from "@/lib/useClock";

const heading = "What keeps me curious.".split(" ");

export default function Interests() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const peek = useRef<HTMLDivElement>(null);

  // scroll choreography; content stays fully visible if motion is reduced
  useEffect(() => {
    if (reducedMotion() || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add("gs");
    const ctx = gsap.context(() => {
      const h = root.current!.querySelector("h2");
      gsap.from(".kick", { opacity: 0, y: 14, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: h, start: "top 88%", once: true } });
      gsap.from(".wd", { yPercent: 115, rotate: 5, duration: 1.2, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: h, start: "top 85%", once: true } });
      gsap.utils.toArray<HTMLLIElement>(".ilist li").forEach((li, i) => {
        const sw = li.querySelector(".sw"), ttl = li.querySelector(".ttl");
        gsap.timeline({ scrollTrigger: { trigger: li, start: "top 90%", once: true } })
          .from(li.querySelector(".rule"), { scaleX: 0, duration: 1.3, ease: "power3.inOut" })
          .from(ttl, { yPercent: 115, duration: 1.1, ease: "expo.out" }, 0.1)
          .from(sw, { scale: 0, rotate: -30, duration: 1, ease: "back.out(1.7)" }, 0.2)
          .from(li.querySelector("p"), { opacity: 0, y: 18, duration: 0.9, ease: "power2.out" }, 0.3);
        // pictures drift and tilt a little with the scroll (scrubbed, so it follows you both ways)
        gsap.to(sw, { y: -16, rotation: i % 2 ? 7 : -7, ease: "none", scrollTrigger: { trigger: li, start: "top bottom", end: "bottom top", scrub: 1.2 } });
        li.addEventListener("mouseenter", () => { gsap.to(ttl, { x: 16, duration: 0.6, ease: "power3.out" }); gsap.to(sw, { scale: 1.12, duration: 0.6, ease: "back.out(2)" }); });
        li.addEventListener("mouseleave", () => { gsap.to(ttl, { x: 0, duration: 0.6, ease: "power3.out" }); gsap.to(sw, { scale: 1, duration: 0.6, ease: "power3.out" }); });
      });
    }, root);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, []);

  // a photo card follows the mouse over the list (fine pointers only)
  useEffect(() => {
    const il = list.current, pk = peek.current;
    if (!il || !pk || reducedMotion() || !matchMedia("(pointer:fine)").matches) return;
    let layer = 0, shown = -1, lx = 0;
    const qx = gsap.quickTo(pk, "x", { duration: 0.7, ease: "power3" });
    const qy = gsap.quickTo(pk, "y", { duration: 0.7, ease: "power3" });
    const qr = gsap.quickTo(pk, "rotation", { duration: 0.9, ease: "power3" });
    const over = (e: MouseEvent) => {
      const li = (e.target as HTMLElement).closest("li");
      if (!li) return;
      pk.classList.add("on");
      const i = Number(li.dataset.i);
      if (i === shown) return;
      shown = i;
      const L = pk.children as HTMLCollectionOf<HTMLElement>;
      layer ^= 1;
      L[layer].style.backgroundImage = `url("${INTERESTS[i].img}")`;
      L[layer].classList.add("on");
      L[layer ^ 1].classList.remove("on");
      gsap.fromTo(L[layer], { scale: 1.18 }, { scale: 1, duration: 0.9, ease: "power3.out" });
    };
    const move = (e: MouseEvent) => { qx(e.clientX + 150); qy(e.clientY); qr(gsap.utils.clamp(-14, 14, (e.clientX - lx) * 0.8)); lx = e.clientX; };
    const leave = () => pk.classList.remove("on");
    il.addEventListener("mouseover", over);
    il.addEventListener("mousemove", move);
    il.addEventListener("mouseleave", leave);
    return () => { il.removeEventListener("mouseover", over); il.removeEventListener("mousemove", move); il.removeEventListener("mouseleave", leave); };
  }, []);

  return (
    <section className="play" id="play" ref={root}>
      <div className="wrap">
        <p className="kick">Off the keyboard</p>
        <h2>{heading.map((w, i) => (
          <span key={i}><span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: ".08em" }}><span className="wd" style={{ display: "inline-block" }}>{w}</span></span>{i < heading.length - 1 ? " " : ""}</span>
        ))}</h2>
        <ul className="ilist" ref={list}>
          {INTERESTS.map((x, i) => (
            <li key={x.title} data-i={i}>
              <span className="sw" style={{ background: `center/cover url('${x.img}')` }} aria-hidden="true" />
              <h3><span className="ttl">{x.title}</span></h3>
              <p>{x.text}</p>
              <i className="rule" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
      <div className="peek" ref={peek} aria-hidden="true"><i /><i /></div>
    </section>
  );
}
