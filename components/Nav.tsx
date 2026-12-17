"use client";
import { useEffect, useState } from "react";
import { EMAIL, NAV } from "@/lib/content";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(scrollY > 40);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", onKey); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <>
      <nav className={solid ? "solid" : undefined} aria-label="Main">
        <a className="mark" href="/#top">Manish S P</a>
        <div className="links">{NAV.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</div>
        <a className="avail" href="/#contact"><i />Open to work</a>
        <button className="mbtn" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </nav>
      <div className={open ? "menu open" : "menu"} id="menu" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
        {[...NAV, { href: "/#contact", label: "Contact" }].map((l, i) => (
          <a key={l.href} href={l.href} style={{ "--i": i } as React.CSSProperties}>{l.label}</a>
        ))}
        <p>{EMAIL}</p>
      </div>
    </>
  );
}
