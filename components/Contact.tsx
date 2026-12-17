"use client";
import { useState } from "react";
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/content";
import { useClock } from "@/lib/useClock";

export default function Contact() {
  const [label, setLabel] = useState("Copy email");
  const clock = useClock();
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setLabel("Copied"); }
    catch { setLabel("Select the address to copy"); }
    setTimeout(() => setLabel("Copy email"), 2000);
  };
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <h2>Let&apos;s build something.</h2>
        <p className="lede">Graduating in 2027 and looking for software engineering roles. If your team ships things people love, I want in.</p>
        <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <div className="acts">
          <button className="pill solid mag" type="button" onClick={copy}>{label}</button>
          <a className="pill mag" href={GITHUB}>GitHub</a>
          <a className="pill mag" href={LINKEDIN}>LinkedIn</a>
        </div>
      </div>
      <footer><span>Manish S P, 2026</span><span>Bengaluru, <b>{clock}</b></span></footer>
    </section>
  );
}
