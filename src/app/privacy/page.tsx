import type { Metadata } from 'next';
import LegalLayout from '@/components/LegalLayout';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Read the privacy policy for the Property Haven website (propertyhaven.in), including how enquiry information is collected, used, and protected.',
  alternates: { canonical: '/privacy' }
};

export default function PrivacyPage() {
  return (
    <LegalLayout eyebrow="Property Haven · Alpha 2, Greater Noida" title="Privacy Policy" updated="Last updated: December 2026">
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
          This Privacy Policy applies to Property Haven (<strong>https://propertyhaven.in/</strong>), an informational
          and marketing website for retail shops, food court spaces, and luxury studios in Sector Alpha 2, Greater
          Noida.
        </p>
      </div>

      <p style={{ marginBottom: 14, color: 'var(--ink-700)' }}>
        This Privacy Policy explains what information is collected through Property Haven, how it is used, and the
        choices available to you. By submitting an enquiry form on this website, you consent to the practices described
        below.
      </p>

      <h2 style={{ fontSize: 19, marginTop: 32, marginBottom: 12 }}>1. Information We Collect</h2>
      <p style={{ marginBottom: 12, color: 'var(--ink-700)' }}>
        When you submit a callback, brochure, floor plan, or price-list request on propertyhaven.in, we collect only the
        details you enter:
      </p>
      <ul style={{ listStyle: 'disc', paddingLeft: 20, marginBottom: 16, color: 'var(--ink-700)' }}>
        <li>Full name</li>
        <li>Phone number</li>
        <li>Email address (optional)</li>
        <li>City or unit preference (optional)</li>
      </ul>

      <h2 style={{ fontSize: 19, marginTop: 32, marginBottom: 12 }}>2. How Your Information Is Used</h2>
      <ul style={{ listStyle: 'disc', paddingLeft: 20, marginBottom: 16, color: 'var(--ink-700)' }}>
        <li>To respond to your enquiry by phone, SMS, email, or WhatsApp.</li>
        <li>To share current price lists, floor plans, availability, and site-visit schedules for Property Haven.</li>
        <li>To connect your enquiry with authorised sales advisors assisting with Property Haven bookings.</li>
      </ul>

      <h2 style={{ fontSize: 19, marginTop: 32, marginBottom: 12 }}>3. Data Sharing &amp; Protection</h2>
      <p style={{ marginBottom: 14, color: 'var(--ink-700)' }}>
        We do not sell your personal contact details to unrelated third parties. Information submitted through our forms
        is stored securely in our database strictly for responding to your Property Haven real estate enquiry and
        complying with applicable Indian data protection law, including the Digital Personal Data Protection Act, 2023.
      </p>

      <h2 style={{ fontSize: 19, marginTop: 32, marginBottom: 12 }}>4. Contact &amp; Grievance Redressal</h2>
      <ul style={{ listStyle: 'disc', paddingLeft: 20, color: 'var(--ink-700)' }}>
        <li>
          Website: <a href={SITE.url} style={{ color: 'var(--copper-500)', textDecoration: 'underline' }}>{SITE.url}</a>
        </li>
        <li>
          Phone / WhatsApp:{' '}
          <a href={SITE.phoneHref} style={{ color: 'var(--copper-500)', textDecoration: 'underline' }}>
            {SITE.phoneDisplay}
          </a>
        </li>
        <li>
          Email:{' '}
          <a href={`mailto:${SITE.email}`} style={{ color: 'var(--copper-500)', textDecoration: 'underline' }}>
            {SITE.email}
          </a>
        </li>
      </ul>
    </LegalLayout>
  );
}
