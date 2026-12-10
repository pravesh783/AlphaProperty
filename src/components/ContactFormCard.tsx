'use client';

import EnquiryForm from './EnquiryForm';

interface ContactFormCardProps {
  fixedProject?: string;
  subtitle?: string;
  submitLabel?: string;
  requestedDocument?: string;
}

export default function ContactFormCard({
  fixedProject = 'Alpha Grand Commercial (Retail Shops)',
  subtitle = 'Alpha Grand Greater Noida | Commercial Retail Shops & Food Court',
  submitLabel = 'Request Price List & Floor Plans',
  requestedDocument = 'Alpha Grand Commercial — Price List & Floor Plans'
}: ContactFormCardProps) {
  return (
    <div className="full-form">
      <EnquiryForm
        variant="main"
        fixedProject={fixedProject}
        requestedDocument={requestedDocument}
        title="Contact Us"
        subtitle={subtitle}
        submitLabel={submitLabel}
        consentText={`By submitting this form, you consent to being contacted by phone, SMS, email, or WhatsApp regarding ${fixedProject}.`}
        twoColumn
        onEngaged={() => window.dispatchEvent(new CustomEvent('ph:form-engaged'))}
      />
    </div>
  );
}
