import Link from 'next/link';
import { SITE } from '@/lib/site';

export default function LegalLayout({
  eyebrow,
  title,
  updated,
  children
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ background: '#ffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ background: '#0A1826', padding: '16px 0' }}>
        <div
          style={{
            maxWidth: 980,
            margin: '0 auto',
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16
          }}
        >
          <Link href="/" className="brand">
            <div className="logo-wrapper">
              <img src="/images/property-haven-logo.webp" alt="PropertyHaven Logo" width={174} height={34} />
            </div>
          </Link>
          <Link
            href="/"
            style={{
              color: 'var(--ivory-100)',
              fontSize: 13.5,
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Property Haven
          </Link>
        </div>
      </header>

      <main style={{ maxWidth: 780, width: '100%', margin: '0 auto', padding: '56px 24px 70px', flex: 1 }}>
        <div className="eyebrow dark">{eyebrow}</div>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 38px)', marginBottom: 14, color: 'var(--ink-900)' }}>{title}</h1>
        <p style={{ fontSize: 13, color: 'var(--ink-700)', opacity: 0.75, marginBottom: 30 }}>{updated}</p>
        {children}
      </main>

      <footer style={{ padding: '40px 0 26px' }}>
        <div className="wrap" style={{ maxWidth: 980 }}>
          <div className="foot-legal">
            <p>
              <strong>Property Haven · propertyhaven.in</strong> — Verify project registration details on the official
              UP RERA portal at{' '}
              <a href={SITE.reraUrl} target="_blank" rel="noopener noreferrer">
                up-rera.in
              </a>{' '}
              before making any booking decision.
            </p>
          </div>
          <div className="foot-bottom">
            <span>&copy; 2026 Property Haven. All rights reserved.</span>
            <div className="foot-bottom-links">
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms-and-condition">Terms &amp; Conditions</Link>
              <Link href="/disclaimer">Disclaimer</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
