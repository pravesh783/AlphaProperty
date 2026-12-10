'use client';

import { useId, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { buildWhatsAppUrl } from '@/lib/site';

interface EnquiryFormProps {
  variant: 'main' | 'popup';
  fixedProject?: string;
  requestedDocument: string;
  headingId?: string;
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  consentText: string;
  twoColumn?: boolean;
  autoFocusName?: boolean;
  onSuccess?: () => void;
  onEngaged?: () => void;
}

type FieldKey = 'name' | 'phone' | 'email' | 'city';

const PHONE_RE = /^[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EnquiryForm({
  variant,
  fixedProject = 'Alpha Grand Commercial (Retail Shops)',
  requestedDocument,
  headingId,
  title = 'Contact Us',
  subtitle = 'Alpha Grand Greater Noida | Retail Shops & Commercial',
  submitLabel = 'Request Price List & Floor Plans',
  consentText,
  twoColumn = false,
  autoFocusName = false,
  onSuccess,
  onEngaged
}: EnquiryFormProps) {
  const uid = useId();
  const router = useRouter();
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const cityRef = useRef<HTMLInputElement>(null);

  const [values, setValues] = useState({ name: '', phone: '', email: '', city: '', botcheck: '' });
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const validateField = (key: FieldKey, rawValue: string): string => {
    const val = rawValue.trim();
    if (key === 'name') {
      return val.length >= 2 ? '' : 'Please enter your full name (at least 2 characters).';
    }
    if (key === 'phone') {
      const digits = val.replace(/\D/g, '').slice(-10);
      return PHONE_RE.test(digits) ? '' : 'Enter a valid 10-digit Indian mobile number.';
    }
    if (key === 'email') {
      if (val === '') return '';
      return EMAIL_RE.test(val) ? '' : 'Enter a valid email address.';
    }
    if (key === 'city') {
      if (val === '') return '';
      return val.length >= 2 ? '' : 'Please enter your city.';
    }
    return '';
  };

  const handleChange = (key: FieldKey, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      const nextErr = validateField(key, value);
      setErrors((prev) => ({ ...prev, [key]: nextErr || undefined }));
    }
  };

  const handleBlur = (key: FieldKey) => {
    const val = values[key];
    if (val.trim() !== '' || touched[key]) {
      setTouched((prev) => ({ ...prev, [key]: true }));
      const err = validateField(key, val);
      setErrors((prev) => ({ ...prev, [key]: err || undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError('');

    const keys: FieldKey[] = ['name', 'phone', 'email', 'city'];
    const nextErrors: Partial<Record<FieldKey, string>> = {};
    let firstInvalid: FieldKey | null = null;

    for (const k of keys) {
      const err = validateField(k, values[k]);
      if (err) {
        nextErrors[k] = err;
        if (!firstInvalid) firstInvalid = k;
      }
    }

    setErrors(nextErrors);
    setTouched({ name: true, phone: true, email: true, city: true });

    if (firstInvalid) {
      const refMap = { name: nameRef, phone: phoneRef, email: emailRef, city: cityRef };
      refMap[firstInvalid].current?.focus();
      return;
    }

    setSubmitting(true);
    const isPhpMode = process.env.NEXT_PUBLIC_API_MODE === 'php';
    const endpoint = isPhpMode ? '/api/enquiries.php' : '/api/enquiries';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name,
          phone: values.phone,
          email: values.email,
          city: values.city,
          project_interest: fixedProject,
          botcheck: values.botcheck,
          requested_document: requestedDocument,
          form_type: variant === 'popup' ? `Popup callback (${fixedProject})` : `Main contact (${fixedProject})`
        })
      });
      const json = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !json.success) {
        setServerError(
          json.message || 'Something went wrong sending your request — please call or WhatsApp us directly.'
        );
        setSubmitting(false);
        return;
      }

      setSubmitted(true);
      const win = window as Window & { dataLayer?: Array<Record<string, unknown>> };
      win.dataLayer = win.dataLayer || [];
      win.dataLayer.push({
        event: 'generate_lead',
        project_interest: fixedProject,
        form_type: variant === 'popup' ? `Popup callback (${fixedProject})` : `Main contact (${fixedProject})`,
        requested_document: requestedDocument,
        value: 1,
        currency: 'INR'
      });
      onSuccess?.();
      window.setTimeout(() => {
        router.push('/thank-you');
      }, 750);
    } catch {
      setServerError('Network error sending your request — please call or WhatsApp us directly instead.');
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12.5l2.6 2.6L16 9.5" />
        </svg>
        <h4 style={{ color: variant === 'main' ? 'var(--ink-900)' : 'var(--ivory-50)' }}>
          Thank you — request received
        </h4>
        <p style={{ color: variant === 'main' ? 'var(--ink-700)' : 'var(--ivory-100)' }}>
          Our sales team will call you shortly with pricing, availability, and a site-visit slot.
        </p>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className={variant === 'main' ? 'btn btn-dark btn-block' : 'btn btn-primary btn-block'}
        >
          Chat on WhatsApp instead
        </a>
      </div>
    );
  }

  const nameId = `${uid}-name`;
  const phoneId = `${uid}-phone`;
  const emailId = `${uid}-email`;
  const cityId = `${uid}-city`;

  const nameField = (
    <div className={`field${errors.name ? ' invalid' : ''}`}>
      <label htmlFor={nameId}>
        Full name <span aria-hidden="true">*</span>
      </label>
      <input
        ref={nameRef}
        id={nameId}
        name="name"
        type="text"
        placeholder="Your name"
        autoComplete="name"
        enterKeyHint="next"
        required
        autoFocus={autoFocusName}
        value={values.name}
        aria-invalid={Boolean(errors.name)}
        aria-describedby={`${nameId}-err`}
        onChange={(e) => handleChange('name', e.target.value)}
        onBlur={() => handleBlur('name')}
      />
      {errors.name && (
        <div className="field-error" id={`${nameId}-err`} role="alert">
          {errors.name}
        </div>
      )}
    </div>
  );

  const phoneField = (
    <div className={`field${errors.phone ? ' invalid' : ''}`}>
      <label htmlFor={phoneId}>
        Phone number <span aria-hidden="true">*</span>
      </label>
      <input
        ref={phoneRef}
        id={phoneId}
        name="phone"
        type="tel"
        placeholder="10-digit mobile"
        autoComplete="tel"
        inputMode="numeric"
        enterKeyHint="next"
        required
        value={values.phone}
        aria-invalid={Boolean(errors.phone)}
        aria-describedby={`${phoneId}-err`}
        onChange={(e) => handleChange('phone', e.target.value)}
        onBlur={() => handleBlur('phone')}
      />
      {errors.phone && (
        <div className="field-error" id={`${phoneId}-err`} role="alert">
          {errors.phone}
        </div>
      )}
    </div>
  );

  const emailField = (
    <div className={`field${errors.email ? ' invalid' : ''}`}>
      <label htmlFor={emailId}>Email</label>
      <input
        ref={emailRef}
        id={emailId}
        name="email"
        type="email"
        placeholder="you@email.com"
        autoComplete="email"
        inputMode="email"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        enterKeyHint="next"
        value={values.email}
        aria-invalid={Boolean(errors.email)}
        aria-describedby={`${emailId}-err`}
        onChange={(e) => handleChange('email', e.target.value)}
        onBlur={() => handleBlur('email')}
      />
      {errors.email && (
        <div className="field-error" id={`${emailId}-err`} role="alert">
          {errors.email}
        </div>
      )}
    </div>
  );

  const cityField = (
    <div className={`field${errors.city ? ' invalid' : ''}`}>
      <label htmlFor={cityId}>City</label>
      <input
        ref={cityRef}
        id={cityId}
        name="city"
        type="text"
        placeholder="City"
        autoComplete="address-level2"
        enterKeyHint="done"
        value={values.city}
        aria-invalid={Boolean(errors.city)}
        aria-describedby={`${cityId}-err`}
        onChange={(e) => handleChange('city', e.target.value)}
        onBlur={() => handleBlur('city')}
      />
      {errors.city && (
        <div className="field-error" id={`${cityId}-err`} role="alert">
          {errors.city}
        </div>
      )}
    </div>
  );

  return (
    <form
      className="lead-form"
      onSubmit={handleSubmit}
      onFocusCapture={onEngaged}
      noValidate
      aria-labelledby={headingId}
    >
      {variant === 'popup' ? (
        <h1 id={headingId}>{title}</h1>
      ) : (
        <h3 id={headingId}>{title}</h3>
      )}
      <p className="lead-sub">{subtitle}</p>

      <input
        type="text"
        name="botcheck"
        className="hp-field"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        value={values.botcheck}
        onChange={(e) => setValues((prev) => ({ ...prev, botcheck: e.target.value }))}
      />

      {twoColumn ? (
        <>
          <div className="two-col-fields">
            {nameField}
            {phoneField}
          </div>
          <div className="two-col-fields">
            {emailField}
            {cityField}
          </div>
        </>
      ) : (
        <>
          {nameField}
          {emailField}
          {phoneField}
          {cityField}
        </>
      )}

      <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
        {submitting ? 'Saving Enquiry…' : submitLabel}
      </button>

      <p className="consent-line">{consentText}</p>
      {serverError && (
        <p className="form-error-msg" role="alert">
          {serverError}
        </p>
      )}
    </form>
  );
}
