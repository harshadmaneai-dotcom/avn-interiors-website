'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

export type HeroSlide = { slug: string; name: string; img: string; alt: string };

const DUR = 4000;

export default function HeroSlider({
  slides,
  kicker,
  title,
  sub,
}: {
  slides: HeroSlide[];
  kicker: string;
  title: string;
  sub?: string;
}) {
  const N = slides.length;
  const [idx, setIdx] = useState(0);
  const [animate, setAnimate] = useState(true);
  const idxRef = useRef(0);
  const movingRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const heroRef = useRef<HTMLElement>(null);

  const go = useCallback((i: number, instant = false) => {
    idxRef.current = i;
    setAnimate(!instant);
    setIdx(i);
    if (instant) movingRef.current = false;
  }, []);

  const next = useCallback(() => {
    if (movingRef.current) return;
    movingRef.current = true;
    go(idxRef.current + 1);
  }, [go]);

  const play = useCallback(() => {
    if (timerRef.current) return;
    timerRef.current = setInterval(() => {
      if (idxRef.current >= N) return;
      next();
    }, DUR);
    heroRef.current?.classList.remove('is-paused');
  }, [N, next]);

  const stop = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    heroRef.current?.classList.add('is-paused');
  }, []);

  useEffect(() => {
    play();
    const onVis = () => (document.hidden ? stop() : play());
    document.addEventListener('visibilitychange', onVis);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [play, stop]);

  const onTransitionEnd = () => {
    if (idxRef.current >= N) go(0, true);
    movingRef.current = false;
  };

  const active = ((idx % N) + N) % N;
  const current = slides[active];
  const all = [...slides, slides[0]];

  return (
    <section
      className="hero"
      data-header="dark"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      ref={heroRef}
      style={{ ['--hero-dur' as string]: `${DUR / 1000}s` }}
    >
      <div
        className="hero__track"
        style={{
          transform: `translateX(-${100 * idx}%)`,
          transition: animate ? 'transform .9s cubic-bezier(.22,.61,.36,1)' : 'none',
        }}
        onTransitionEnd={onTransitionEnd}
      >
        {all.map((s, i) => (
          <div className="hero__slide" key={i} data-slug={s.slug} data-name={s.name}>
            <img
              src={s.img}
              alt={s.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : undefined}
            />
          </div>
        ))}
      </div>
      <div className="hero__shade" />
      <div className="hero__body wrap">
        <h1 className="eyebrow chapter__kicker">{kicker}</h1>
        <p className="display hero__title">{title}</p>
        {sub && <p className="hero__sub">{sub}</p>}
      </div>
      <div className="hero__arrows">
        <button type="button" className="harr" aria-label="Previous project">
          ←
        </button>
        <button type="button" className="harr" aria-label="Next project">
          →
        </button>
      </div>
      <div className="hero__ui wrap">
        <Link className="hero__label eyebrow" href={`/projects/${current.slug}`}>
          <span className="hero__label-name">{current.name}</span>{' '}
          <span className="hero__label-go">View project →</span>
        </Link>
        <div className="hero__dots" role="tablist" aria-label="Choose project">
          {slides.map((s, i) => (
            <button
              key={s.slug + i}
              type="button"
              className={`hdot${i === active ? ' is-active' : ''}`}
              aria-label={`Show project ${i + 1}`}
              data-i={i}
              onClick={() => {
                stop();
                movingRef.current = true;
                go(i);
                play();
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
