import { Fragment } from 'react';
import { site, tickerItems } from '@/content/site';

export default function Ticker() {
  const set = (ariaHidden: boolean) => (
    <span className="ticker__set" aria-hidden={ariaHidden || undefined}>
      <span className="ticker__brand">{site.name}</span>
      {tickerItems.slice(1).map((t) => (
        <Fragment key={t}>
          <i>✦</i>
          <span>{t}</span>
        </Fragment>
      ))}
      <i>✦</i>
    </span>
  );
  return (
    <div className="ticker" role="region" aria-label="Awards and recognition">
      <div className="ticker__track">
        {set(false)}
        {set(true)}
        {set(false)}
        {set(true)}
      </div>
    </div>
  );
}
