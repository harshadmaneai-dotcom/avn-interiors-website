import type { Metadata } from 'next';
import Link from 'next/link';
import Cta from '@/components/Cta';
import { features, magazineFeatures, site } from '@/content/site';
import { siteImages } from '@/content/images';

export const metadata: Metadata = {
  title: 'Press & Features — AVN Interiors, Mumbai',
  description:
    'AVN Interiors in the press: Architectural Digest, India Today, Good Homes, Delightfull and Archisense feature the studio and its founder Aditi Vora Nair.',
};

export default function FeaturesPage() {
  return (
    <main>
      <section className="page-hero" data-header="dark">
        <img src={siteImages.pageHeroes.features} alt="Interior by AVN Interiors featured in the press" />
        <div className="page-hero__body">
          <p className="eyebrow chapter__kicker">Press · Features · Recognition</p>
          <h1 className="display">Features</h1>
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <div className="statement__inner">
            <h2 className="display rv">The studio, in print and online.</h2>
            <p className="rv rv-d1">
              AVN Interiors and its founder Aditi Vora Nair have been featured in Architectural Digest, India Today,
              Good Homes, Delightfull and Archisense — and named Leading Interior Design Firm of 2019 in Maharashtra and
              a Best of Houzz 2019 winner.
            </p>
          </div>
        </div>
      </section>

      <section className="values">
        <div className="wrap">
          <h2 className="display rv" style={{ fontSize: 'clamp(26px,3vw,42px)' }}>
            Digital features
          </h2>
          <div className="values__grid">
            {features.map((f, i) => (
              <div key={f.title} className={`value rv rv-d${Math.min((i % 3) + 1, 3)}`}>
                <span className="num eyebrow">{f.pub}</span>
                <h4>{f.title}</h4>
                <p>{f.text}</p>
                <a
                  className="eyebrow link-eyebrow"
                  href={f.href}
                  target="_blank"
                  rel="noopener"
                  style={{ marginTop: 16 }}
                >
                  Read more
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faq">
        <div className="wrap">
          <div className="faq__grid">
            <div className="faq__head rv">
              <span className="eyebrow">In print</span>
              <h2 className="display">Magazine features</h2>
              <a className="eyebrow link-eyebrow" href={site.instagram} target="_blank" rel="noopener">
                Follow on Instagram
              </a>
            </div>
            <div className="faq__list">
              {magazineFeatures.map((m) => (
                <a
                  key={m.name}
                  className="faq__item rv"
                  href={m.href}
                  target="_blank"
                  rel="noopener"
                  style={{ display: 'block', padding: '22px 0' }}
                >
                  <span className="display" style={{ fontSize: 'clamp(19px,1.7vw,25px)', lineHeight: 1.25 }}>
                    {m.name}
                  </span>{' '}
                  <span className="eyebrow link-eyebrow" style={{ marginLeft: 12 }}>
                    Read
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
