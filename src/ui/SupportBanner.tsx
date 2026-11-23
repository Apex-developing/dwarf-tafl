import React from 'react';
import { useT } from '../i18n';

/** Come Back Alive foundation: the same donation link as in Arkush CoC. */
const DONATE_URL = 'https://savelife.in.ua/en/donate-en/#donate-army-card-once';

/**
 * "Support our defenders" link to the Come Back Alive foundation.
 *
 * The icon is a local blue-and-yellow disc rather than the foundation's logo:
 * their site sits behind a bot filter that refuses images embedded on other
 * pages (the logo shows up broken), and embedding would also send every
 * visitor's request to a third party.
 */
export const SupportBanner: React.FC = () => {
  const t = useT();

  return (
    <a
      href={DONATE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 px-4 py-2 rounded-xl border border-stone-700 bg-stone-900/80 hover:bg-stone-800 hover:border-amber-500/60 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 no-underline"
    >
      <svg
        viewBox="0 0 60 30"
        preserveAspectRatio="xMidYMid slice"
        className="block w-7 h-7 shrink-0 rounded-full border border-stone-600"
        aria-hidden="true"
      >
        <rect width="60" height="15" fill="#0057B7" />
        <rect y="15" width="60" height="15" fill="#FFD700" />
      </svg>
      <span className="text-sm font-bold text-stone-200">{t('menu.support')}</span>
    </a>
  );
};
