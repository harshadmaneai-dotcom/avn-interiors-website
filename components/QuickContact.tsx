import { site } from '@/content/site';

export default function QuickContact() {
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    'Hello, I would like to discuss an interior design project.'
  )}`;
  return (
    <div className="quick">
      <a className="q-call" href={site.phoneHref} aria-label={`Call ${site.name}`}>
        Call
      </a>
      <a href={wa} target="_blank" rel="noopener" aria-label={`WhatsApp ${site.name}`}>
        WhatsApp
      </a>
    </div>
  );
}
