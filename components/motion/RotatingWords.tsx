"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through a list of words with a soft slide-up. The first word is
 * rendered on the server, and every word stays in the DOM for screen readers
 * via the visually hidden list.
 */
export function RotatingWords({
  words,
  interval = 2400,
  className,
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="inline-block">
      <span aria-hidden="true" key={i} className={`inline-block animate-word-in ${className ?? ""}`}>
        {words[i]}
      </span>
      <span className="sr-only">{words.join(", ")}</span>
    </span>
  );
}
