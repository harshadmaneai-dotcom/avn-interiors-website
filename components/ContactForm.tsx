'use client';

import { FormEvent, useState } from 'react';
import { site } from '@/content/site';

function normPhone(v: string) {
  let d = (v || '').replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);
  return d;
}

type Sent = { wa: string; mail: string } | null;

export default function ContactForm() {
  const [note, setNote] = useState('');
  const [ok, setOk] = useState(false);
  const [sent, setSent] = useState<Sent>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const name = String(d.get('name') || '').trim();
    const phone = normPhone(String(d.get('phone') || ''));
    setOk(false);
    setSent(null);
    if (name.length < 2) {
      setNote('Please enter your name.');
      (form.elements.namedItem('name') as HTMLInputElement).focus();
      return;
    }
    if (!/^([6-9]\d{9}|\d{11,15})$/.test(phone)) {
      setNote('Please enter a valid 10-digit mobile number.');
      (form.elements.namedItem('phone') as HTMLInputElement).focus();
      return;
    }
    const lines = [
      'Hello, I would like to enquire about an interior design project.',
      `Name: ${name}`,
      `Phone: ${phone}`,
      d.get('type') ? `Property: ${d.get('type')}` : '',
      d.get('area') ? `Carpet area: ${d.get('area')} sq ft` : '',
      d.get('location') ? `Location: ${d.get('location')}` : '',
      d.get('email') ? `Email: ${d.get('email')}` : '',
    ].filter(Boolean);
    const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
    const mail = `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry from ${name}`)}&body=${encodeURIComponent(
      lines.join('\n')
    )}`;
    setOk(true);
    setSent({ wa, mail });
    setNote(`Thank you, ${name}. Your enquiry is ready to send — choose WhatsApp or email below.`);
    form.reset();
  };

  return (
    <form className="form rv rv-d1" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="n">Name</label>
        <input id="n" name="name" autoComplete="name" required minLength={2} maxLength={80} />
      </div>
      <div className="field">
        <label htmlFor="p">Mobile number</label>
        <input id="p" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Mobile / WhatsApp" required />
      </div>
      <div className="field">
        <label htmlFor="t">Property</label>
        <select id="t" name="type" defaultValue="">
          <option value="" disabled>
            Select your space
          </option>
          <option>Apartment</option>
          <option>Villa / Bungalow</option>
          <option>Penthouse</option>
          <option>Office / Workplace</option>
          <option>Commercial space</option>
          <option>Other</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="a">
          Carpet area <span className="opt">(sq ft, optional)</span>
        </label>
        <input id="a" name="area" inputMode="numeric" pattern="[0-9]*" placeholder="e.g. 1800" maxLength={6} />
      </div>
      <div className="field">
        <label htmlFor="l">Project location</label>
        <input id="l" name="location" placeholder="e.g. Juhu, Khar, Bandra, Worli" maxLength={120} />
      </div>
      <div className="field">
        <label htmlFor="e">
          Email <span className="opt">(optional)</span>
        </label>
        <input id="e" name="email" type="email" inputMode="email" autoComplete="email" maxLength={120} placeholder="For our reply" />
      </div>
      <button className="btn" type="submit">
        Send your enquiry
      </button>
      <p className="form__hint">
        Prefer to talk now? Call or WhatsApp us on {site.phoneDisplay}.
      </p>
      <p className={`form__note${ok ? ' is-ok' : ''}`} role="status" aria-live="polite">
        {note}
        {sent && (
          <>
            {' '}
            <a href={sent.wa} target="_blank" rel="noopener">
              Open WhatsApp
            </a>{' '}
            ·{' '}
            <a href={sent.mail}>Send by email</a>
          </>
        )}
      </p>
    </form>
  );
}
