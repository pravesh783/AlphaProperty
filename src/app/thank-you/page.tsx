import type { Metadata } from 'next';
import Link from 'next/link';
import { buildWhatsAppUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Thank You',
  robots: { index: false, follow: true }
};

export default function ThankYouPage() {
  return (
    <div
      style={{
        background: '#000000',
        color: '#ffffff',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '25px 15px',
        position: 'relative',
        overflowX: 'hidden'
      }}
    >
      <main
        style={{
          width: '100%',
          maxWidth: 510,
          background: 'linear-gradient(145deg, #171717, #080808)',
          border: '1px solid rgba(199, 149, 75, 0.4)',
          borderRadius: 18,
          padding: '48px 36px 35px',
          textAlign: 'center',
          boxShadow: '0 25px 80px rgba(0,0,0,0.8)'
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: '#ffffff',
            padding: '10px 18px',
            borderRadius: 8,
            marginBottom: 32
          }}
        >
          <img src="/images/property-haven-logo.webp" alt="PropertyHaven Logo" width={205} height={40} />
        </div>

        <div
          aria-hidden="true"
          style={{
            width: 82,
            height: 82,
            border: '1px solid #C7954B',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 25px',
            background: 'rgba(199, 149, 75, 0.08)'
          }}
        >
          <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#E5BB78" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M7.5 12.5l3 3 6-7" />
          </svg>
        </div>

        <p
          className="mono"
          style={{
            color: '#E5BB78',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 3,
            textTransform: 'uppercase',
            marginBottom: 15
          }}
        >
          Enquiry Received
        </p>

        <h1 style={{ fontSize: 'clamp(28px, 5vw, 38px)', lineHeight: 1.2, color: '#ffffff', marginBottom: 18 }}>
          Thank You for <span style={{ color: '#E5BB78' }}>Connecting</span>
        </h1>

        <p style={{ color: '#BDBDBD', fontSize: 15, lineHeight: 1.8, maxWidth: 390, margin: '0 auto 30px' }}>
          Our Property Haven advisory team has saved your enquiry and will reach out shortly with the latest price
          list, floor plans, and site-visit slots.
        </p>

        <div style={{ width: 65, height: 2, background: '#C7954B', margin: '0 auto 28px' }} />

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-block"
          style={{ background: '#18a958', color: '#ffffff', borderRadius: 7, marginTop: 12 }}
        >
          Chat on WhatsApp
        </a>

        <a
          href={SITE.phoneHref}
          className="btn btn-block"
          style={{
            background: 'linear-gradient(135deg, #C7954B, #E5BB78)',
            color: '#000000',
            borderRadius: 7,
            marginTop: 12
          }}
        >
          Call {SITE.phoneDisplay}
        </a>

        <Link href="/" style={{ display: 'inline-block', marginTop: 26, color: '#E5BB78', fontSize: 13 }}>
          &larr; Back to Property Haven
        </Link>

        <div
          style={{
            marginTop: 28,
            paddingTop: 18,
            borderTop: '1px solid rgba(255,255,255,0.12)',
            color: '#9a9a9a',
            fontSize: 11.5,
            lineHeight: 1.8
          }}
        >
          <strong style={{ color: '#E5BB78' }}>Property Haven · propertyhaven.in</strong>
          <br />
          Sector Alpha 2, Greater Noida · Always verify project registration details on up-rera.in before booking.
        </div>
      </main>
    </div>
  );
}
