import Link from 'next/link';
import { site } from '@/content/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer__top">
          <div>
            <p className="footer__claim display">Creating joy with design.</p>
            <p className="footer__legal">
              © {new Date().getFullYear()} {site.name}. All rights reserved.
              <br />
              Mumbai · Est. {site.founded}
            </p>
          </div>
          <div className="footer__col">
            <h5 className="eyebrow">Studio</h5>
            {site.addressLines.map((line, i) => (
              <span key={line}>
                {line}
                {i < site.addressLines.length - 1 && <br />}
              </span>
            ))}
            <br />
            <a href={site.mapUrl} target="_blank" rel="noopener">
              View on map
            </a>
          </div>
          <div className="footer__col">
            <h5 className="eyebrow">Connect</h5>
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <div className="footer__social">
              <a className="eyebrow" href={site.instagram} target="_blank" rel="noopener">
                IG
              </a>
              <a className="eyebrow" href={site.pinterest} target="_blank" rel="noopener">
                PIN
              </a>
            </div>
          </div>
          <div className="footer__col">
            <h5 className="eyebrow">Navigate</h5>
            <Link href="/studio">Our Studio</Link>
            <br />
            <Link href="/projects">Our Projects</Link>
            <br />
            <Link href="/process">Our Process</Link>
            <br />
            <Link href="/contact">Start a project</Link>
            <br />
            <Link href="/services/residential">Residential interiors</Link>
            <br />
            <Link href="/services/commercial">Commercial interiors</Link>
            <br />
            <Link href="/services/workplace">Workplace interiors</Link>
            <br />
            <Link href="/features">Press &amp; features</Link>
          </div>
        </div>
      </div>
      <div className="footer__mark" aria-hidden="true">
        AVN
      </div>
    </footer>
  );
}
