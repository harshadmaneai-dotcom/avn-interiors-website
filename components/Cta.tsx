import Link from 'next/link';
import { siteImages } from '@/content/images';

export default function Cta({
  title = 'Begin with a conversation',
  text = 'Every space has a story. Let us bring yours to life.',
  cta = 'Speak with our design team',
}: {
  title?: string;
  text?: string;
  cta?: string;
}) {
  return (
    <section className="cta" data-header="dark">
      <div className="cta__media">
        <img src={siteImages.cta} alt="Interior designed by AVN Interiors, Mumbai" loading="lazy" />
      </div>
      <div className="cta__body">
        <h2 className="display rv">{title}</h2>
        <p className="rv rv-d1">{text}</p>
        <Link className="eyebrow link-eyebrow rv rv-d2" href="/contact">
          {cta}
        </Link>
      </div>
    </section>
  );
}
