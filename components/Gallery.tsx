'use client';

import { useEffect, useState } from 'react';

export type GalleryImage = { src: string; alt: string };

type Row = { type: 'g-2' | 'g-bleed' | 'g-off'; imgs: GalleryImage[] };

function buildRows(images: GalleryImage[]): Row[] {
  const rows: Row[] = [];
  let i = 0;
  while (i < images.length) {
    const remaining = images.length - i;
    if (remaining === 1) {
      rows.push({ type: 'g-off', imgs: [images[i]] });
      break;
    }
    rows.push({ type: 'g-2', imgs: [images[i], images[i + 1]] });
    i += 2;
    if (i < images.length) {
      rows.push({ type: 'g-bleed', imgs: [images[i]] });
      i += 1;
    }
    if (i < images.length) {
      rows.push({ type: 'g-off', imgs: [images[i]] });
      i += 1;
    }
  }
  return rows;
}

export default function Gallery({ images, name }: { images: GalleryImage[]; name: string }) {
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);
  const rows = buildRows(images);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.classList.add('is-locked');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('is-locked');
    };
  }, [lightbox]);

  return (
    <>
      <section className="gallery">
        <div className="wrap">
          {rows.map((row, r) => (
            <div key={r} className={`g-row ${row.type} rv`}>
              {row.imgs.map((img, k) => (
                <figure key={img.src + k} onClick={() => setLightbox(img)}>
                  <img
                    src={img.src}
                    alt={`${name} — interior view`}
                    loading="lazy"
                  />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>
      <div
        className={`lightbox${lightbox ? ' is-open' : ''}`}
        role="dialog"
        aria-label="Enlarged image"
        onClick={() => setLightbox(null)}
      >
        <button aria-label="Close" onClick={() => setLightbox(null)}>
          ×
        </button>
        {lightbox && <img src={lightbox.src} alt={lightbox.alt || name} />}
      </div>
    </>
  );
}
