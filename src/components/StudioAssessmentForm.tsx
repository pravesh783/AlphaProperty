'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { buildWhatsAppUrl } from '@/lib/site';
import {
  clearDraftToken,
  DraftPayload,
  getEnquiryEndpoint,
  getOrCreateDraftToken,
  hasRecoverableDraftInput,
  saveDraftRequest,
  sendDraftBeacon
} from '@/lib/draftRecovery';

const DEFAULT_STUDIO_PURPOSES = ['Investment', 'Personal Use', 'Rental Income', 'Business / Office Use'];
export const RETAIL_PURPOSES = ['Retail Shop', 'Brand Showroom', 'Food Court / F&B', 'Commercial Investment'];

// Budget presets
export const DEFAULT_BUDGET_OPTIONS = ['₹90–99 Lakh', 'Above ₹1 Cr', 'Not Decided Yet'];
export const PATLIPUTRA_BUDGET_OPTIONS = ['₹60–70 Lakh', 'Above ₹70 Lakh', 'Not Decided Yet'];

const TIMELINE_OPTIONS = ['Immediately', 'Within 1 month', 'Within 3 months', 'Within 6 months', 'Just Exploring'];
const FINANCING_OPTIONS = ['Self Funded', 'Home Loan', 'Part Payment + Loan', 'Need Financial Guidance'];
const CITY_SUGGESTIONS = [
  'Greater Noida',
  'Noida',
  'New Delhi',
  'Gurugram',
  'Ghaziabad',
  'Faridabad',
  'Lucknow',
  'Patna',
  'Mumbai',
  'Bengaluru'
];

const PHONE_RE = /^[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface StudioAssessmentFormProps {
  fixedProject: string;
  formTitle?: string;
  formSubtitle?: string;
  purposeOptions?: string[];
  budgetOptions?: string[];
  submitLabel?: string;
  requestedDocument?: string;
}

export default function StudioAssessmentForm({
  fixedProject,
  formTitle = 'Find Your Ideal Space',
  formSubtitle = 'Tell us what you are looking for',
  purposeOptions = DEFAULT_STUDIO_PURPOSES,
  budgetOptions = DEFAULT_BUDGET_OPTIONS,
  submitLabel = 'Get My Details',
  requestedDocument
}: StudioAssessmentFormProps) {
  const uid = useId();
  const router = useRouter();

  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const storageKey = useMemo(
    () => `ph_draft_assess_${fixedProject.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
    [fixedProject]
  );

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [purpose, setPurpose] = useState(purposeOptions[0]);
  const [budget, setBudget] = useState(budgetOptions[0]);
  const [timeline, setTimeline] = useState('Within 1 month');
  const [financing, setFinancing] = useState('Self Funded');
  const [city, setCity] = useState('');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [draftOptIn, setDraftOptIn] = useState(false);
  const [draftSavedAt, setDraftSavedAt] = useState('');
  const [botcheck, setBotcheck] = useState('');

  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const submittedRef = useRef(false);
  const latestDraftRef = useRef<DraftPayload | null>(null);
  const debounceTimerRef = useRef<number | null>(null);

  const buildDraftPayload = useCallback(
    (state: 'incomplete' | 'submitted'): DraftPayload => ({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city: city.trim(),
      message: message.trim(),
      project_interest: fixedProject,
      purpose,
      budget,
      timeline,
      financing,
      botcheck,
      requested_document: requestedDocument || `${fixedProject} — Price & Floor Plans`,
      form_type: `3-Step Assessment (${fixedProject})`,
      submission_state: state,
      draft_token: getOrCreateDraftToken(storageKey),
      draft_opted_in: draftOptIn
    }),
    [
      name,
      phone,
      email,
      city,
      message,
      fixedProject,
      purpose,
      budget,
      timeline,
      financing,
      botcheck,
      requestedDocument,
      storageKey,
      draftOptIn
    ]
  );

  useEffect(() => {
    if (submittedRef.current || !draftOptIn) {
      latestDraftRef.current = null;
      return;
    }

    const payload = buildDraftPayload('incomplete');
    if (!hasRecoverableDraftInput(payload)) {
      latestDraftRef.current = null;
      return;
    }

    latestDraftRef.current = payload;
    if (debounceTimerRef.current) {
      window.clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = window.setTimeout(async () => {
      if (submittedRef.current) return;
      const ok = await saveDraftRequest(getEnquiryEndpoint(), payload);
      if (ok && !submittedRef.current) {
        setDraftSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      }
    }, 1000);

    return () => {
      if (debounceTimerRef.current) {
        window.clearTimeout(debounceTimerRef.current);
      }
    };
  }, [buildDraftPayload, draftOptIn]);

  useEffect(() => {
    const flushBeacon = () => {
      if (submittedRef.current || !latestDraftRef.current) return;
      sendDraftBeacon(getEnquiryEndpoint(), latestDraftRef.current);
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        flushBeacon();
      }
    };

    window.addEventListener('pagehide', flushBeacon);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('pagehide', flushBeacon);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const goToStep = (next: 1 | 2 | 3) => {
    setStep(next);
    window.requestAnimationFrame(() => {
      stepHeadingRef.current?.focus();
    });
  };

  const validateContact = (): boolean => {
    const nextErr: { name?: string; phone?: string; email?: string } = {};
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, '').slice(-10);
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      nextErr.name = 'Please enter your full name.';
    }
    if (!PHONE_RE.test(digits)) {
      nextErr.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (trimmedEmail !== '' && !EMAIL_RE.test(trimmedEmail)) {
      nextErr.email = 'Enter a valid email address.';
    }

    setErrors(nextErr);

    if (nextErr.name) {
      nameRef.current?.focus();
      return false;
    }
    if (nextErr.phone) {
      phoneRef.current?.focus();
      return false;
    }
    if (nextErr.email) {
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError('');

    if (step === 1) {
      goToStep(2);
      return;
    }
    if (step === 2) {
      goToStep(3);
      return;
    }

    if (!validateContact()) return;

    if (debounceTimerRef.current) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    setSubmitting(true);
    const endpoint = getEnquiryEndpoint();
    const finalPayload = buildDraftPayload('submitted');

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(finalPayload)
      });

      const json = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !json.success) {
        setServerError(json.message || 'Could not save your details. Please call or WhatsApp us.');
        setSubmitting(false);
        return;
      }

      submittedRef.current = true;
      latestDraftRef.current = null;
      clearDraftToken(storageKey);
      setSubmitted(true);

      const win = window as Window & { dataLayer?: Array<Record<string, unknown>> };
      win.dataLayer = win.dataLayer || [];
      win.dataLayer.push({
        event: 'generate_lead',
        project_interest: fixedProject,
        form_type: `3-Step Assessment (${fixedProject})`,
        purpose,
        budget,
        timeline,
        financing,
        value: 1,
        currency: 'INR'
      });
      window.dispatchEvent(new CustomEvent('ph:form-engaged'));
      window.setTimeout(() => {
        router.push('/thank-you');
      }, 750);
    } catch {
      setServerError('Network error submitting request. Please try again or call us.');
      setSubmitting(false);
    }
  };

  const cityListId = `${uid}-cities`;

  return (
    <div
      className="assess-card"
      onFocusCapture={() => window.dispatchEvent(new CustomEvent('ph:form-engaged'))}
    >
      <div className="assess-header">
        <h2>{formTitle}</h2>
        <p>{formSubtitle}</p>
      </div>

      {/* 3-Step Indicator */}
      <nav aria-label="Assessment steps" className="assess-steps">
        {[
          { num: 1 as const, label: 'Preferences' },
          { num: 2 as const, label: 'Planning' },
          { num: 3 as const, label: 'Contact' }
        ].map((item) => {
          const isCurrent = step === item.num;
          const isDone = step > item.num || submitted;
          return (
            <button
              key={item.num}
              type="button"
              className={`assess-step${isCurrent ? ' active' : ''}${isDone ? ' done' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
              onClick={() => {
                if (!submitted && item.num <= step) goToStep(item.num);
              }}
            >
              <span className="step-circle">{isDone ? '✓' : item.num}</span>
              <span className="step-label">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {submitted ? (
        <div className="assess-success" role="status" aria-live="polite">
          <div className="assess-success-icon" aria-hidden="true">✓</div>
          <h3>Thank you — preferences saved</h3>
          <p>
            Our advisory team has received your requirements for <strong>{fixedProject}</strong> and will share
            tailored details shortly.
          </p>
          <a
            href={buildWhatsAppUrl(
              `Hi, I just completed the enquiry for ${fixedProject} (Budget: ${budget}, Purpose: ${purpose}). Please share price & details.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-block"
          >
            Chat on WhatsApp
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            name="botcheck"
            className="hp-field"
            tabIndex={-1}
            aria-hidden="true"
            autoComplete="off"
            value={botcheck}
            onChange={(e) => setBotcheck(e.target.value)}
          />

          {step === 1 && (
            <div className="assess-body">
              <h3 ref={stepHeadingRef} tabIndex={-1} className="assess-step-title">
                01 Your Buying Preferences
              </h3>

              <fieldset className="assess-fieldset">
                <legend>Purpose of purchase</legend>
                <div className="assess-radio-grid">
                  {purposeOptions.map((opt) => (
                    <label key={opt} className={`assess-radio${purpose === opt ? ' checked' : ''}`}>
                      <input
                        type="radio"
                        name={`${uid}-purpose`}
                        value={opt}
                        checked={purpose === opt}
                        onChange={() => setPurpose(opt)}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="assess-fieldset">
                <legend>Approximate budget</legend>
                <div className="assess-radio-grid">
                  {budgetOptions.map((opt) => (
                    <label key={opt} className={`assess-radio${budget === opt ? ' checked' : ''}`}>
                      <input
                        type="radio"
                        name={`${uid}-budget`}
                        value={opt}
                        checked={budget === opt}
                        onChange={() => setBudget(opt)}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <button type="submit" className="btn btn-primary btn-block assess-submit">
                Continue &rarr;
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="assess-body">
              <h3 ref={stepHeadingRef} tabIndex={-1} className="assess-step-title">
                02 Your Purchase Planning
              </h3>

              <fieldset className="assess-fieldset">
                <legend>When are you planning to purchase?</legend>
                <div className="assess-radio-grid">
                  {TIMELINE_OPTIONS.map((opt) => (
                    <label key={opt} className={`assess-radio${timeline === opt ? ' checked' : ''}`}>
                      <input
                        type="radio"
                        name={`${uid}-timeline`}
                        value={opt}
                        checked={timeline === opt}
                        onChange={() => setTimeline(opt)}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="assess-fieldset">
                <legend>How do you plan to finance your purchase?</legend>
                <div className="assess-radio-grid">
                  {FINANCING_OPTIONS.map((opt) => (
                    <label key={opt} className={`assess-radio${financing === opt ? ' checked' : ''}`}>
                      <input
                        type="radio"
                        name={`${uid}-financing`}
                        value={opt}
                        checked={financing === opt}
                        onChange={() => setFinancing(opt)}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="assess-field">
                <label htmlFor={`${uid}-city`}>Your Current City</label>
                <input
                  id={`${uid}-city`}
                  type="text"
                  list={cityListId}
                  placeholder="Select or type your city"
                  autoComplete="address-level2"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
                <datalist id={cityListId}>
                  {CITY_SUGGESTIONS.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </div>

              <div className="assess-nav-row">
                <button type="button" className="btn assess-back-btn" onClick={() => goToStep(1)}>
                  &larr; Back
                </button>
                <button type="submit" className="btn btn-primary assess-next-btn">
                  Continue &rarr;
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="assess-body">
              <h3 ref={stepHeadingRef} tabIndex={-1} className="assess-step-title">
                03 Your Contact Details
              </h3>

              <div className={`assess-field${errors.name ? ' invalid' : ''}`}>
                <label htmlFor={`${uid}-name`}>
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id={`${uid}-name`}
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
                  enterKeyHint="next"
                  required
                  value={name}
                  aria-invalid={Boolean(errors.name)}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                />
                {errors.name && <div className="assess-err">{errors.name}</div>}
              </div>

              <div className={`assess-field${errors.phone ? ' invalid' : ''}`}>
                <label htmlFor={`${uid}-phone`}>
                  Mobile Number <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={phoneRef}
                  id={`${uid}-phone`}
                  type="tel"
                  placeholder="Enter 10-digit number"
                  autoComplete="tel"
                  inputMode="numeric"
                  enterKeyHint="next"
                  required
                  value={phone}
                  aria-invalid={Boolean(errors.phone)}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                  }}
                />
                {errors.phone && <div className="assess-err">{errors.phone}</div>}
              </div>

              <div className={`assess-field${errors.email ? ' invalid' : ''}`}>
                <label htmlFor={`${uid}-email`}>Email Address</label>
                <input
                  id={`${uid}-email`}
                  type="email"
                  placeholder="Enter your email address"
                  autoComplete="email"
                  inputMode="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  value={email}
                  aria-invalid={Boolean(errors.email)}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                />
                {errors.email && <div className="assess-err">{errors.email}</div>}
              </div>

              <div className="assess-field">
                <label htmlFor={`${uid}-message`}>Message (optional)</label>
                <textarea
                  id={`${uid}-message`}
                  rows={2}
                  placeholder="Preferred floor, unit size, or any question…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <label htmlFor={`${uid}-draft-optin`} className="draft-optin-label">
                <input
                  id={`${uid}-draft-optin`}
                  type="checkbox"
                  checked={draftOptIn}
                  onChange={(e) => setDraftOptIn(e.target.checked)}
                />
                <span>Save my contact details as a recoverable draft if I leave before submitting</span>
              </label>
              {draftOptIn && draftSavedAt && (
                <p className="draft-status-note">
                  Draft saved at {draftSavedAt} — submitting will finalize this record.
                </p>
              )}

              {serverError && (
                <p className="assess-err" role="alert" style={{ marginBottom: 10 }}>
                  {serverError}
                </p>
              )}

              <div className="assess-nav-row">
                <button type="button" className="btn assess-back-btn" onClick={() => goToStep(2)}>
                  &larr; Back
                </button>
                <button type="submit" className="btn btn-primary assess-next-btn" disabled={submitting}>
                  {submitting ? 'Saving…' : submitLabel}
                </button>
              </div>
            </div>
          )}

          <p className="assess-confidential">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 018 0v4" />
            </svg>
            Your information is kept confidential.
          </p>
        </form>
      )}
    </div>
  );
}
