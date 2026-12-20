import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { servicePages } from '@/content/services';
import { siteImages } from '@/content/images';
import Cta from '@/components/Cta';

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = servicePages.find((p) => p.slug === slug);
  if (!s) return {};
  return { title: `${s.label} — AVN Interiors, Mumbai`, description: s.intro.slice(0, 155) };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = servicePages.find((p) => p.slug === slug);
  if (!s) notFound();
  const hero = siteImages.pageHeroes[s.heroImageKey as keyof typeof siteImages.pageHeroes];

  return (
    <main>
      <section className="page-hero" data-header="dark">
        <img src={hero} alt={`${s.label} by AVN Interiors, Mumbai`} />
        <div className="page-hero__body">
          <p className="eyebrow chapter__kicker">{s.heroKicker}</p>
          <h1 className="display">{s.heroTitle}</h1>
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <div className="statement__inner">
            <h2 className="display rv">{s.introTitle}</h2>
            <p className="rv rv-d1">{s.intro}</p>
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <div className="statement__inner">
            <h2 className="display rv">{s.approachTitle}</h2>
            {s.approach.map((p) => (
              <p key={p} className="rv rv-d1" style={{ marginTop: 14 }}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="values">
        <div className="wrap">
          <h2 className="display rv" style={{ fontSize: 'clamp(26px,3vw,42px)' }}>
            {s.listTitle}
          </h2>
          <div className="lp-list">
            {s.list.map((item, i) => (
              <div key={item.title} className={`rv rv-d${Math.min(i, 3)}`}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="display">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <div className="statement__inner">
            <h2 className="display rv">{s.whyTitle}</h2>
            <p className="rv rv-d1">{s.why}</p>
            <a className="eyebrow link-eyebrow rv rv-d2" href="/studio">
              Get to know the studio
            </a>
          </div>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="wrap">
          <div className="faq__grid">
            <div className="faq__head rv">
              <span className="eyebrow">Good to know</span>
              <h2 className="display">{s.faqTitle}</h2>
              <Link className="eyebrow link-eyebrow" href="/contact">
                Ask us anything
              </Link>
            </div>
            <div className="faq__list">
              {s.faq.map((f) => (
                <details key={f.q} className="faq__item rv">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
