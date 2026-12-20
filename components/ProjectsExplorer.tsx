'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Project } from '@/content/projects';

export default function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'residential' | 'workplace'>('all');

  const counts = {
    all: projects.length,
    residential: projects.filter((p) => p.category === 'residential').length,
    workplace: projects.filter((p) => p.category === 'workplace').length,
  };

  const options: { value: 'all' | 'residential' | 'workplace'; label: string }[] = [
    { value: 'all', label: 'All work' },
    { value: 'residential', label: 'Residential' },
    { value: 'workplace', label: 'Workplace' },
  ];

  return (
    <>
      <button
        type="button"
        className="filter-tab"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        Filter
      </button>
      <div className={`filter-panel${open ? ' is-open' : ''}`}>
        <h4 className="display">Filter</h4>
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            data-filter={o.value}
            className={filter === o.value ? 'is-active' : ''}
            onClick={() => {
              setFilter(o.value);
              setOpen(false);
            }}
          >
            {o.label}
            <span>{counts[o.value]}</span>
          </button>
        ))}
        <button type="button" className="filter-close eyebrow link-eyebrow" onClick={() => setOpen(false)}>
          Close
        </button>
      </div>
      <div className="work__grid">
        {projects.map((p) => {
          const show = filter === 'all' || p.category === filter;
          return (
            <Link
              key={p.slug}
              className={`card rv${show ? '' : ' is-hidden'}`}
              data-cat={p.category}
              href={`/projects/${p.slug}`}
            >
              <div className="card__media">
                <img src={p.cover} alt={p.name} loading="lazy" />
              </div>
              <div className="card__meta">
                <span className="eyebrow">
                  {p.categoryLabel} · {p.city}
                </span>
                <h3 className="display">{p.name}</h3>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
