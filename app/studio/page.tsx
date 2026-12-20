import type { Metadata } from 'next';
import Link from 'next/link';
import CountUp from '@/components/CountUp';
import Cta from '@/components/Cta';
import { siteImages } from '@/content/images';
import { founder, stats, team, values } from '@/content/site';

export const metadata: Metadata = {
  title: 'Our Studio — AVN Interiors, Mumbai',
  description:
    'AVN Interiors is a Mumbai interior design studio founded in 2011 by Aditi Vora Nair. Best of Houzz 2019 and Leading Interior Design Firm of 2019, Maharashtra. Meet the studio and its team.',
};

export default function StudioPage() {
  return (
    <main>
      <section className="page-hero" data-header="dark">
        <img src={siteImages.pageHeroes.studio} alt="Interior detail by AVN Interiors" />
        <div className="page-hero__body">
          <p className="eyebrow chapter__kicker">Mumbai · Est. 2011</p>
          <h1 className="display">Our Studio</h1>
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <div className="statement__inner">
            <h2 className="display rv">Exclusive design, layered with story.</h2>
            <p className="rv rv-d1">
              AVN Interiors is a Mumbai interior design studio founded in 2011 by Aditi Vora Nair. The studio designs
              residential, commercial and workplace interiors — beautiful, bespoke spaces designed to enhance everyday
              living.
            </p>
            <p className="rv rv-d1" style={{ marginTop: 18 }}>
              Over the years the studio has built a sizable clientele and received recognition on numerous platforms,
              including being named the Leading Interior Design Firm of 2019 in Maharashtra and a Best of Houzz 2019
              winner.
            </p>
            <Link className="eyebrow link-eyebrow rv rv-d2" href="/process">
              How we work
            </Link>
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <div className="statement__inner">
            <h2 className="display rv">A founder-led studio, with a full team behind it.</h2>
            <p className="rv rv-d1">
              Aditi Vora Nair leads the design work with a team of interior designers and 3D visualisers. Together they
              take each project from the first idea through to the details that make a space feel finished — modern
              interiors that rise above trend and follow timeless principles of design.
            </p>
            <Link className="eyebrow link-eyebrow rv rv-d2" href="/projects">
              See the work
            </Link>
          </div>
        </div>
      </section>

      <section className="split">
        <div className="wrap">
          <div className="split__grid">
            <figure className="sp-1 rv">
              <img src="/images/projects/h-house/01.jpg" alt="Living space designed by AVN Interiors" loading="lazy" />
            </figure>
            <figure className="sp-2 rv rv-d1">
              <img src="/images/projects/aikyam/03.jpg" alt="Detail designed by AVN Interiors" loading="lazy" />
            </figure>
            <figure className="sp-3 rv rv-d1">
              <img src="/images/projects/k-house/05.jpg" alt="Interior detail by AVN Interiors" loading="lazy" />
            </figure>
            <figure className="sp-4 rv rv-d2">
              <img src="/images/projects/tranquility/03.jpg" alt="Residence by AVN Interiors" loading="lazy" />
            </figure>
          </div>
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

      <section className="values">
        <div className="wrap">
          <h2 className="display rv" style={{ fontSize: 'clamp(26px,3vw,42px)', maxWidth: '16ch' }}>
            What the studio is built on.
          </h2>
          <div className="values__grid">
            {values.map((v, i) => (
              <div key={v.num} className={`value rv rv-d${Math.min(i + 1, 3)}`}>
                <span className="num">{v.num}</span>
                <h4>{v.title}</h4>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="split">
        <div className="wrap">
          <div className="split__grid">
            <div className="split__text rv">
              <span className="eyebrow" style={{ color: 'var(--ink-45)' }}>
                Founder &amp; Principal Designer
              </span>
              <h2 className="display" style={{ marginTop: 12 }}>
                {founder.name}
              </h2>
              <p>{founder.bio}</p>
              <p style={{ marginTop: 14 }}>{founder.bio2}</p>
              <Link className="eyebrow link-eyebrow" href="/contact">
                Work with the studio
              </Link>
            </div>
            <figure className="sp-1 sp-founder rv rv-d1">
              <img src={siteImages.founder} alt={`${founder.name}, founder of AVN Interiors, Mumbai`} loading="lazy" />
              <figcaption className="eyebrow">{founder.name} · Founder &amp; Principal Designer</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="team">
        <div className="wrap">
          <div className="collage__head rv">
            <h2 className="display" style={{ fontSize: 'clamp(24px,2.4vw,34px)' }}>
              Meet our crew
            </h2>
            <Link className="eyebrow link-eyebrow" href="/contact">
              Work with the studio
            </Link>
          </div>
          <div className="team__grid">
            {team.map((m, i) => (
              <figure key={m.name} className="rv">
                <div className="team__media">
                  <img src={siteImages.team[i]} alt={`${m.name} — ${m.role} at AVN Interiors`} loading="lazy" />
                </div>
                <figcaption>
                  <div className="n">{m.name}</div>
                  <div className="r">{m.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Cta title="Start your project" text="Every space has a story. Let us bring yours to life." />
    </main>
  );
}
