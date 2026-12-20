'use client';

import { useEffect, useRef } from 'react';

export default function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting || done.current) return;
          done.current = true;
          io.unobserve(el);
          let t0: number | null = null;
          const tick = (ts: number) => {
            if (!t0) t0 = ts;
            const p = Math.min((ts - t0) / 1400, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(value * eased).toLocaleString('en-IN') + suffix;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, suffix]);

  return (
    <span ref={ref} data-count={value} data-suffix={suffix}>
      {value.toLocaleString('en-IN') + suffix}
    </span>
  );
}
