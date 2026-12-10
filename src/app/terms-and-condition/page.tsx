import type { Metadata } from 'next';
import LegalLayout from '@/components/LegalLayout';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Review the terms and conditions for using the Property Haven (propertyhaven.in) project information and enquiry website.',
  alternates: { canonical: '/terms-and-condition' }
};

export default function TermsPage() {
  return (
    <LegalLayout
      eyebrow="Property Haven · Alpha 2, Greater Noida"
      title="Terms & Conditions"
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
          By accessing or submitting enquiries on <strong>https://propertyhaven.in/</strong>, you agree to the following
          Terms &amp; Conditions.
        </p>
      </div>

      <h2 style={{ fontSize: 19, marginTop: 32, marginBottom: 12 }}>1. Informational Purpose Only</h2>
      <p style={{ marginBottom: 14, color: 'var(--ink-700)' }}>
        All content, architectural renders, floor plan schematics, specifications, and indicative unit descriptions on
        Property Haven are provided solely for general informational purposes and do not constitute a legal offer,
        contract, or binding commitment.
      </p>

      <h2 style={{ fontSize: 19, marginTop: 32, marginBottom: 12 }}>2. Indicative Layouts &amp; Pricing</h2>
      <p style={{ marginBottom: 14, color: 'var(--ink-700)' }}>
        Unit dimensions, amenities, floor-wise availability, and prices are subject to periodic revision without prior
        notice. Final specifications and allotment terms are governed exclusively by executed buyer agreements.
      </p>

      <h2 style={{ fontSize: 19, marginTop: 32, marginBottom: 12 }}>3. Independent Verification</h2>
      <p style={{ marginBottom: 14, color: 'var(--ink-700)' }}>
        Prospective buyers are advised to inspect all project documents, sanctioned plans, and RERA records directly on
        the official UP RERA portal (
        <a href={SITE.reraUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--copper-500)', textDecoration: 'underline' }}>
          up-rera.in
        </a>
        ) before making any financial commitment.
      </p>

      <h2 style={{ fontSize: 19, marginTop: 32, marginBottom: 12 }}>4. Communication Consent</h2>
      <p style={{ marginBottom: 14, color: 'var(--ink-700)' }}>
        By submitting any contact form on propertyhaven.in, you authorise Property Haven representatives to reach out
        via phone call, SMS, email, or WhatsApp regarding your enquiry.
      </p>
    </LegalLayout>
  );
}
