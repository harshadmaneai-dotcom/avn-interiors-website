import type { Metadata } from 'next';
import Link from 'next/link';
import ProcessTabs from '@/components/ProcessTabs';
import Cta from '@/components/Cta';
import { siteImages } from '@/content/images';

export const metadata: Metadata = {
  title: 'Our Process — AVN Interiors, Mumbai',
  description:
    'How AVN Interiors takes an interior project from the first call to handover — ten clear steps, one point of accountability.',
};

export default function ProcessPage() {
  return (
    <main>
      <section className="page-hero" data-header="dark">
        <img src={siteImages.pageHeroes.process} alt="Interior detail by AVN Interiors" />
        <div className="page-hero__body">
          <h1 className="display">Our Process</h1>
        </div>
        <div className="scroll-cue">
          <svg width="16" height="42" viewBox="0 0 16 42" fill="none">
            <path d="M8 0v38M1 31l7 8 7-8" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <div className="statement__inner">
            <h2 className="display rv">The space you approved is the space you receive.</h2>
            <p className="rv rv-d1">
              Most interior projects go wrong in the gap between the drawing and the site. We keep design and execution
              close together — a written scope before work starts, a named design team, and regular checks on site.
              Ten steps, one point of accountability.
            </p>
            <Link className="eyebrow link-eyebrow rv rv-d2" href="/contact">
              Speak with our design team
            </Link>
          </div>
        </div>
      </section>

      <section className="process" id="process">
        <div className="wrap">
          <ProcessTabs />
        </div>
      </section>

      <Cta />
    </main>
  );
}
