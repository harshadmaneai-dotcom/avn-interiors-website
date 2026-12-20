'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { nav, site } from '@/content/site';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const openRef = useRef(false);
  openRef.current = open;

  useEffect(() => {
    setOpen(false);
    document.body.classList.remove('is-locked');
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      if (openRef.current) return;
      const y = window.scrollY;
      const probe = y + 34;
      let overMedia = false;
      document.querySelectorAll<HTMLElement>('[data-header="dark"]').forEach((el) => {
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (probe >= top && probe < bottom) overMedia = true;
      });
      setDark(!overMedia);
      setHidden(y > 220 && y > lastY.current);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    const t = window.setTimeout(onScroll, 120);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.clearTimeout(t);
    };
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && openRef.current) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('is-locked', open);
    return () => document.body.classList.remove('is-locked');
  }, [open]);

  const headerClass = [
    'site-header',
    open || dark ? 'is-dark' : '',
    hidden && !open ? 'is-hidden' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={headerClass}>
        <button
          type="button"
          className={`burger${open ? ' is-open' : ''}`}
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <Link
          className="brand"
          href="/"
          aria-label={`${site.name} — home`}
          onClick={(e) => {
            if (pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <span className="brand__mark">AVN</span>
          <span className="brand__sub">Interiors</span>
        </Link>
        <Link className="header-cta" href="/contact">
          <span className="eyebrow">Enquire</span>
        </Link>
      </header>

      <nav className={`menu${open ? ' is-open' : ''}`} aria-label="Main">
        <div className="menu__nav">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="menu__foot">
          <span className="eyebrow">Mumbai · Est. {site.founded}</span>
          <div className="menu__social">
            <a className="eyebrow" href={site.instagram} target="_blank" rel="noopener">
              Instagram
            </a>
            <a className="eyebrow" href={site.pinterest} target="_blank" rel="noopener">
              Pinterest
            </a>
          </div>
          <a className="eyebrow link-eyebrow" href={site.phoneHref}>
            {site.phoneDisplay}
          </a>
        </div>
      </nav>
    </>
  );
}
