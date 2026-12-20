import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Gallery from '@/components/Gallery';
import Cta from '@/components/Cta';
import { getProject, projects } from '@/content/projects';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.categoryLabel} Interior in ${p.city} | AVN Interiors`,
    description: p.description.slice(0, 180),
    openGraph: { images: [p.cover] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.findIndex((x) => x.slug === slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return (
    <main>
      <section className="p-hero" data-header="dark">
        <img src={p.hero} alt={p.name} />
      </section>

      <section className="p-meta">
        <div className="wrap">
          <div className="p-meta__grid">
            <div>
              <span className="eyebrow">{p.eyebrow}</span>
              <h1 className="display">{p.name}</h1>
              <p className="rv">{p.description}</p>
            </div>
            <dl className="credits rv rv-d1">
              <dt>Location</dt>
              <dd>{p.location}</dd>
              <dt>Typology</dt>
              <dd>{p.eyebrow}</dd>
              <dt>Area</dt>
              <dd>{p.area}</dd>
              <dt>Year</dt>
              <dd>{p.year}</dd>
              <dt>Studio</dt>
              <dd>AVN Interiors, Mumbai</dd>
            </dl>
          </div>
        </div>
      </section>

      <Gallery images={p.images.map((src) => ({ src, alt: `${p.name} — interior view` }))} name={p.name} />

      <section className="p-next">
        <div
          className="wrap"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}
        >
          <Link href={`/projects/${prev.slug}`}>
            <span className="eyebrow" style={{ color: 'var(--ink-45)' }}>
              Previous
            </span>
            <span className="t" style={{ display: 'block', marginTop: 6 }}>
              {prev.name}
            </span>
          </Link>
          <Link className="eyebrow link-eyebrow" href="/projects">
            All projects
          </Link>
          <Link href={`/projects/${next.slug}`} style={{ textAlign: 'right' }}>
            <span className="eyebrow" style={{ color: 'var(--ink-45)' }}>
              Next
            </span>
            <span className="t" style={{ display: 'block', marginTop: 6 }}>
              {next.name}
            </span>
          </Link>
        </div>
      </section>

      <Cta title="Start your project" text="Every space has a story. Let us bring yours to life." />
    </main>
  );
}
