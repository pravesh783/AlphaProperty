import type { Metadata } from 'next';
import LegalLayout from '@/components/LegalLayout';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'Read important project information, marketing, pricing, and RERA-related disclaimers for Property Haven, Alpha 2, Greater Noida.',
  alternates: { canonical: '/disclaimer' }
};

export default function DisclaimerPage() {
  return (
    <LegalLayout
      eyebrow="Property Haven · Alpha 2, Greater Noida"
      title="Disclaimer"
      updated="Last updated: December 2026"
    >
      <div
        style={{
          background: 'var(--ivory-100)',
          borderLeft: '3px solid var(--copper-500)',
          padding: '16px 18px',
          borderRadius: 3,
          margin: '18px 0 24px'
        }}
      >
        <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-700)' }}>
          <strong>Important Notice:</strong> Property Haven (<strong>https://propertyhaven.in/</strong>) is a marketing
          and informational portal. Nothing on this site constitutes legal advice, a binding offer, or a guarantee of
          investment returns.
        </p>
      </div>

      <h2 style={{ fontSize: 19, marginTop: 32, marginBottom: 12 }}>1. Architectural Renders &amp; Visuals</h2>
      <p style={{ marginBottom: 14, color: 'var(--ink-700)' }}>
        All architectural renders, interior visuals, and floor-plan schematics displayed on this website are artistic
        impressions for illustrative purposes only. Actual finished elevations, materials, fixtures, and layouts may
        vary as per sanctioned plans.
      </p>

      <h2 style={{ fontSize: 19, marginTop: 32, marginBottom: 12 }}>2. No Financial or Return Guarantees</h2>
      <p style={{ marginBottom: 14, color: 'var(--ink-700)' }}>
        Real estate market performance, rental yields, and capital appreciation depend on macroeconomic and local market
        factors. Nothing on this website should be construed as an assured return or investment guarantee.
      </p>

      <h2 style={{ fontSize: 19, marginTop: 32, marginBottom: 12 }}>3. RERA &amp; Due Diligence</h2>
      <p style={{ marginBottom: 14, color: 'var(--ink-700)' }}>
        All prospective buyers and investors are encouraged to independently verify RERA registration status,
        approvals, title documents, and specifications on{' '}
        <a href={SITE.reraUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--copper-500)', textDecoration: 'underline' }}>
          up-rera.in
        </a>{' '}
        and consult qualified legal or financial advisors prior to booking.
      </p>
    </LegalLayout>
  );
}
