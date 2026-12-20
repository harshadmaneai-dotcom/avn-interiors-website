'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { processGroups, processSteps } from '@/content/site';

function readTime(i: number) {
  const s = processSteps[i];
  const t = `${s.title} ${s.text} ${s.receive}`.replace(/\s+/g, ' ').trim();
  return Math.min(13000, Math.max(6500, 1500 + t.length * 32));
}

export default function ProcessTabs() {
  const [cur, setCur] = useState(0);
  const [inView, setInView] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const holdRef = useRef(0);
  const count = processSteps.length;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setInView(e.isIntersecting)),
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const extra = Math.max(0, holdRef.current - Date.now());
    const t = window.setTimeout(() => {
      holdRef.current = 0;
      setCur((c) => (c + 1) % count);
    }, readTime(cur) + extra);
    return () => window.clearTimeout(t);
  }, [cur, inView, count]);

  const show = useCallback(
    (i: number, hold = 12000) => {
      holdRef.current = Date.now() + hold;
      setCur(((i % count) + count) % count);
    },
    [count]
  );

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || rail.scrollWidth <= rail.clientWidth) return;
    const node = rail.querySelectorAll<HTMLElement>('.pnode')[cur];
    if (node) {
      rail.scrollTo({
        left: node.offsetLeft - rail.clientWidth / 2 + node.offsetWidth / 2,
        behavior: 'smooth',
      });
    }
  }, [cur]);

  let stepIndex = 0;

  return (
    <div ref={wrapRef}>
      <div className="process__rail rv" role="tablist" aria-label="Our process in ten steps" ref={railRef}>
        {processGroups.map((g) => {
          const nodes = [];
          for (let k = 0; k < g.count; k++) {
            const i = stepIndex;
            stepIndex++;
            nodes.push(
              <button
                key={i}
                type="button"
                className={`pnode${i === cur ? ' is-active' : ''}${i < cur ? ' is-past' : ''}`}
                role="tab"
                aria-selected={i === cur}
                aria-controls={`pp-${i + 1}`}
                data-i={i}
                onClick={() => show(i)}
              >
                <span>{String(i + 1).padStart(2, '0')}</span>
              </button>
            );
          }
          return (
            <div className="pgroup" style={{ ['--c' as string]: g.count }} key={g.label}>
              <span className="eyebrow pgroup__label">{g.label}</span>
              <div className="pgroup__nodes">{nodes}</div>
            </div>
          );
        })}
      </div>
      <div className="process__panels rv">
        {processSteps.map((s, i) => (
          <article key={s.n} className={`ppanel${i === cur ? ' is-active' : ''}`} id={`pp-${i + 1}`} role="tabpanel">
            <div className="ppanel__num display">{s.n}</div>
            <div className="ppanel__body">
              <span className="eyebrow">
                {s.group} · Step {i + 1} of {count}
              </span>
              <h3 className="display">{s.title}</h3>
              <p>{s.text}</p>
              <p className="ppanel__get">
                <span className="eyebrow">You receive</span>
                {s.receive}
              </p>
            </div>
          </article>
        ))}
      </div>
      <div className="process__ctrl">
        <button type="button" className="pbtn" onClick={() => show(cur - 1)}>
          ← Previous
        </button>
        <div className="pbar">
          <i style={{ width: `${((cur + 1) / count) * 100}%` }} />
        </div>
        <button type="button" className="pbtn" onClick={() => show(cur + 1)}>
          Next →
        </button>
      </div>
    </div>
  );
}
