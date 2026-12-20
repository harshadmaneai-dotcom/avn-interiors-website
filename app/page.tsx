import type { Metadata } from 'next';
import Link from 'next/link';
import HeroSlider, { type HeroSlide } from '@/components/HeroSlider';
import Ticker from '@/components/Ticker';
import ProcessTabs from '@/components/ProcessTabs';
import CountUp from '@/components/CountUp';
import Cta from '@/components/Cta';
import { projects } from '@/content/projects';
import { siteImages } from '@/content/images';
import { faqs, founder, stats } from '@/content/site';

export const metadata: Metadata = {
  title: 'AVN Interiors — Interior Designers in Mumbai | Residential, Commercial & Workplace',
  description:
    'AVN Interiors is a Mumbai interior design studio founded in 2011 by Aditi Vora Nair. Bespoke residential, commercial and workplace interiors. Best of Houzz 2019. Featured in Architectural Digest and India Today.',
};

const heroSlides: HeroSlide[] = [
  {
    slug: 'tranquility',
    name: 'Tranquility',
    img: '/images/projects/tranquility/01.jpg',
    alt: 'Tranquility — interior design by AVN Interiors',
  },
  {
    slug: 'h-house',
    name: 'H House',
    img: '/images/projects/h-house/02.jpg',
    alt: 'H House — interior design by AVN Interiors',
  },
  {
    slug: 'aikyam',
    name: 'Aikyam',
    img: '/images/projects/aikyam/01.jpg',
    alt: 'Aikyam — interior design by AVN Interiors',
  },
  {
    slug: 'l-house',
    name: 'L House',
    img: '/images/projects/l-house/02.jpg',
    alt: 'L House — interior design by AVN Interiors',
  },
  {
    slug: 'ls-office',
    name: 'L S Office',
    img: '/images/projects/ls-office/06.jpg',
    alt: 'L S Office — workplace interior by AVN Interiors',
  },
];

export default function HomePage() {
  return (
    <main>
      <HeroSlider
        slides={heroSlides}
        kicker="Interior design & bespoke spaces · Mumbai"
        title="Creating joy with design"
      />
      <Ticker />

      <section className="statement statement--img">
        <div className="wrap">
          <div className="statement__grid">
            <div className="statement__inner">
              <h2 className="display rv">
                A Mumbai interior design studio shaped by story, detail and timeless design.
              </h2>
              <p className="rv rv-d1">
                AVN Interiors is a full-service interior design studio in Mumbai, founded in 2011 by Aditi Vora Nair.
                We design residential, commercial and workplace interiors — bespoke spaces made to enhance everyday
                living.
              </p>
              <p className="rv rv-d1" style={{ marginTop: 18 }}>
                Every space has a story. We believe that if the space inspires you, it will inspire others — so every
                project is designed around the people who will live or work in it.
              </p>
              <Link className="eyebrow link-eyebrow rv rv-d2" href="/studio">
                Get to know us
              </Link>
            </div>
            <figure className="statement__fig rv rv-d1">
              <img
                src={siteImages.statement}
                alt="Living room designed by AVN Interiors, Mumbai"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="work">
        <div className="wrap">
          <div className="collage__head rv">
            <h2 className="display" style={{ fontSize: 'clamp(24px,2.4vw,34px)' }}>
              Selected work
            </h2>
            <Link className="eyebrow link-eyebrow" href="/projects">
              All projects
            </Link>
          </div>
          <div className="work__grid">
            {projects.map((p) => (
              <Link key={p.slug} className="card rv" data-cat={p.category} href={`/projects/${p.slug}`}>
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
            ))}
          </div>
        </div>
      </section>

      <section className="proof">
        <div className="wrap">
          <div className="proof__grid">
            <div className="proof__score rv">
              <div className="proof__num display">2011</div>
              <div className="proof__stars" aria-label="Best of Houzz 2019">
                ✦ ✦ ✦
              </div>
              <div className="eyebrow">Best of Houzz 2019 · Est. in Mumbai</div>
              <Link className="eyebrow link-eyebrow" href="/studio">
                About the studio
              </Link>
            </div>
            <blockquote className="proof__q rv rv-d1">
              <p>
                “It was a nice experience. I liked her choices and trusted her with pretty much everything. Not to
                mention we were quite in sync throughout the design &amp; execution phase.”
              </p>
              <cite className="eyebrow">Kashish Mirani · Client</cite>
            </blockquote>
            <blockquote className="proof__q rv rv-d2">
              <p>“{founder.quote}”</p>
              <cite className="eyebrow">Aditi Vora Nair · Founder</cite>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="process" id="process">
        <div className="wrap">
          <div className="process__head rv">
            <span className="eyebrow">How we work</span>
            <h2 className="display">From first call to handover — ten clear steps.</h2>
            <p>One studio, one point of accountability. Here is how a project moves forward once you get in touch.</p>
          </div>
          <ProcessTabs />
        </div>
      </section>

      <section className="numbers">
        <div className="wrap">
          <dl className="numbers__grid">
            {stats.map((s, i) => (
              <div key={s.label} className={`rv rv-d${Math.min(i, 3)}`}>
                <dt>
                  <CountUp value={s.value} suffix={s.suffix} />
                </dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="wrap">
          <div className="faq__grid">
            <div className="faq__head rv">
              <span className="eyebrow">Good to know</span>
              <h2 className="display">Questions we are often asked.</h2>
              <Link className="eyebrow link-eyebrow" href="/contact">
                Ask us anything
              </Link>
            </div>
            <div className="faq__list">
              {faqs.map((f) => (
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
