"use client";
import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

/** Decorative timer on the StashIT card. Loops so it never sits at zero. */
export default function Countdown({ from = 6 * 3600 + 42 * 60 + 10 }: { from?: number }) {
  const [left, setLeft] = useState(from);
  useEffect(() => {
    const id = setInterval(() => setLeft((l) => (l > 0 ? l - 1 : 24180)), 1000);
    return () => clearInterval(id);
  }, []);
  return <b>{pad((left / 3600) | 0)}:{pad(((left % 3600) / 60) | 0)}:{pad(left % 60)}</b>;
}
