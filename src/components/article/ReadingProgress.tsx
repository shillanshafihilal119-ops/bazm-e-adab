"use client";

import { useEffect, useState } from "react";

/**
 * A hairline beneath the sticky header that fills as the essay is read.
 * It is decorative, so it stays out of the accessibility tree.
 */
export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const distance = doc.scrollHeight - window.innerHeight;
      const next = distance > 0 ? window.scrollY / distance : 0;
      setProgress(Math.min(1, Math.max(0, next)));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-[4.6rem] z-30 h-[2px] bg-ink/5 lg:top-[5.35rem]"
    >
      <div
        className="reading-progress-fill h-full bg-gold transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
