import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { site } from '@/content/site';
import { siteImages } from '@/content/images';

export const metadata: Metadata = {
  title: 'Contact — AVN Interiors, Mumbai',
  description:
    'Start an interior project with AVN Interiors, Mumbai. Call +91 98196 90329, message us on WhatsApp or send an enquiry. Studio in Vile Parle West, Mumbai.',
};

export default function ContactPage() {
  return (
    <main>
      <section className="page-hero" data-header="dark">
        <img src={siteImages.pageHeroes.contact} alt="Interior by AVN Interiors, Mumbai" />
        <div className="page-hero__body">
          <h1 className="display">Start a conversation</h1>
        </div>
      </section>

      <section className="contact">
        <div className="wrap">
          <div className="contact__grid">
            <div>
              <h2 className="display rv">Tell us about your space.</h2>
              <p className="rv rv-d1" style={{ color: 'var(--ink-70)', fontWeight: 200, maxWidth: '46ch', marginBottom: 38 }}>
                Share a few details about your project and our team will take it from there. Prefer to talk now? Call or
                WhatsApp us on {site.phoneDisplay}.
              </p>

              <div className="contact__block rv">
                <div className="eyebrow">Studio</div>
                <p>
                  {site.addressLines.map((line, i) => (
                    <span key={line}>
                      {line}
                      {i < site.addressLines.length - 1 && <br />}
                    </span>
                  ))}
                </p>
                <a className="eyebrow link-eyebrow" href={site.mapUrl} target="_blank" rel="noopener" style={{ marginTop: 10 }}>
                  Open in maps
                </a>
              </div>
              <div className="contact__block rv">
                <div className="eyebrow">Telephone</div>
                <a href={site.phoneHref}>{site.phoneDisplay}</a>
              </div>
              <div className="contact__block rv">
                <div className="eyebrow">Email</div>
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <br />
                <a href={`mailto:${site.founderEmail}`}>{site.founderEmail}</a>
              </div>
              <div className="contact__block rv">
                <div className="eyebrow">Follow</div>
                <p>
                  <a href={site.instagram} target="_blank" rel="noopener">
                    Instagram
                  </a>{' '}
                  &nbsp;/&nbsp;{' '}
                  <a href={site.pinterest} target="_blank" rel="noopener">
                    Pinterest
                  </a>
                </p>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
