'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Waveliz mark: a white W drawn as one wave line with an amber dot, on a solid ocean-blue rounded square. Same drawing as public/brand/waveliz-mark.svg. */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="wv-logo__mark">
      <rect width="64" height="64" rx="14" fill="#0f6fb3" />
      <path d="M12 21l10 25 10-19 10 19 8-25" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="52" cy="15" r="4.5" fill="#f0a93d" />
    </svg>
  );
}

/** Waveliz logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="wv-logo" aria-label="Waveliz, home" onClick={onClick}>
      <LogoMark />
      <span className="wv-logo__text">
        <span className="wv-logo__name">Wave</span>
        <span className="wv-logo__sub">liz</span>
      </span>
    </Link>
  );
}
