'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import EnquiryForm from './EnquiryForm';
import { buildWhatsAppUrl, SITE } from '@/lib/site';

interface InteractiveDialogsProps {
  defaultProject?: string;
  defaultSubtitle?: string;
}

export default function InteractiveDialogs({
  defaultProject = 'Alpha Grand Commercial (Retail Shops)',
  defaultSubtitle = 'Commercial Retail Shops & Food Court — Sector Alpha 2, Greater Noida.'
}: InteractiveDialogsProps) {
  const popupHeadingId = useId();
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const leadPopupRef = useRef<HTMLDialogElement>(null);

  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [requestedDoc, setRequestedDoc] = useState(`${defaultProject} — Price List & Floor Plans`);
  const [projectInterest, setProjectInterest] = useState(defaultProject);
  const [popupTitle, setPopupTitle] = useState(`Enquire — ${defaultProject}`);
  const [popupSubtitle, setPopupSubtitle] = useState(defaultSubtitle);

  const popupShownRef = useRef(false);
  const formEngagedRef = useRef(false);
  const submittedRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  const openEnquiryDialog = useCallback(
    (docType?: string, projName?: string) => {
      popupShownRef.current = true;
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      const activeProj = projName || defaultProject;
      setProjectInterest(activeProj);

      if (docType && docType !== 'General Enquiry') {
        setRequestedDoc(docType);
        setPopupTitle(`Get ${docType}`);
        setPopupSubtitle(`Enter your details to receive the latest ${docType.toLowerCase()} for ${activeProj}.`);
      } else {
        setRequestedDoc(`${activeProj} — General Enquiry`);
        setPopupTitle(`Enquire — ${activeProj}`);
        setPopupSubtitle(defaultSubtitle);
      }

      const dlg = leadPopupRef.current;
      if (dlg && !dlg.open) {
        dlg.showModal();
      }
    },
    [defaultProject, defaultSubtitle]
  );

  useEffect(() => {
    // If user redirected from clicking a hero banner (?enquire=1), open this page's form automatically
    const params = new URLSearchParams(window.location.search);
    if (params.get('enquire') === '1') {
      openEnquiryDialog(`${defaultProject} — Price List & Details`, defaultProject);
    }
  }, [defaultProject, openEnquiryDialog]);

  useEffect(() => {
    const onCustomOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ requestedDocument?: string; projectName?: string }>).detail;
      openEnquiryDialog(detail?.requestedDocument, detail?.projectName);
    };

    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const popupTrigger = target.closest('.popup-trigger') as HTMLElement | null;
      if (popupTrigger) {
        e.preventDefault();
        openEnquiryDialog(
          popupTrigger.getAttribute('data-download-type') || undefined,
          popupTrigger.getAttribute('data-project') || undefined
        );
        return;
      }

      const zoomTrigger = target.closest('[data-full]') as HTMLElement | null;
      if (zoomTrigger) {
        const src = zoomTrigger.getAttribute('data-full');
        const alt = zoomTrigger.getAttribute('data-alt') || 'Architectural project view';
        if (src) {
          setLightboxImage({ src, alt });
          const dlg = lightboxRef.current;
          if (dlg && !dlg.open) {
            dlg.showModal();
          }
        }
      }
    };

    const onEngaged = () => {
      formEngagedRef.current = true;
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    window.addEventListener('ph:open-enquiry', onCustomOpen);
    window.addEventListener('ph:form-engaged', onEngaged);
    document.addEventListener('click', onDocumentClick);

    const maybeAutoOpen = () => {
      if (popupShownRef.current || formEngagedRef.current || submittedRef.current) return;
      openEnquiryDialog();
    };

    timerRef.current = window.setTimeout(maybeAutoOpen, 22000);

    const onScrollDepth = () => {
      if (popupShownRef.current || formEngagedRef.current || submittedRef.current) {
        window.removeEventListener('scroll', onScrollDepth);
        return;
      }
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && window.scrollY / maxScroll >= 0.35) {
        window.removeEventListener('scroll', onScrollDepth);
        maybeAutoOpen();
      }
    };
    window.addEventListener('scroll', onScrollDepth, { passive: true });

    const cleanups: Array<() => void> = [];
    if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (ev: PointerEvent, dlg: HTMLDialogElement) => {
        const r = dlg.getBoundingClientRect();
        return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
      };
      [lightboxRef.current, leadPopupRef.current].forEach((dlg) => {
        if (!dlg) return;
        let pressedOutside = false;
        const onDown = (ev: PointerEvent) => {
          pressedOutside = isOutside(ev, dlg);
        };
        const onUp = (ev: PointerEvent) => {
          if (pressedOutside && isOutside(ev, dlg)) dlg.close();
        };
        dlg.addEventListener('pointerdown', onDown);
        dlg.addEventListener('pointerup', onUp);
        cleanups.push(() => {
          dlg.removeEventListener('pointerdown', onDown);
          dlg.removeEventListener('pointerup', onUp);
        });
      });
    }

    return () => {
      window.removeEventListener('ph:open-enquiry', onCustomOpen);
      window.removeEventListener('ph:form-engaged', onEngaged);
      window.removeEventListener('scroll', onScrollDepth);
      document.removeEventListener('click', onDocumentClick);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      cleanups.forEach((fn) => fn());
    };
  }, [openEnquiryDialog]);

  return (
    <>
      <div className="mobile-cta-bar" aria-label="Quick actions">
        <a href={SITE.phoneHref} className="m-call">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.89.32 1.76.6 2.6a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.48-1.17a2 2 0 0 1 2.11-.45c.84.28 1.71.48 2.6.6A2 2 0 0 1 22 16.92z" />
          </svg>
          Call Now
        </a>
        <button
          type="button"
          className="m-enquire"
          onClick={() => openEnquiryDialog(`${defaultProject} — Price & Floor Plan`, defaultProject)}
        >
          Price &amp; Plan
        </button>
        <a
          href={buildWhatsAppUrl(`Hi, I'm interested in ${defaultProject}. Please share price & floor plans.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="m-whatsapp"
        >
          WhatsApp
        </a>
      </div>

      <a href={SITE.phoneHref} className="call-float" aria-label={`Call ${SITE.phoneDisplay}`}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.89.32 1.76.6 2.6a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.48-1.17a2 2 0 0 1 2.11-.45c.84.28 1.71.48 2.6.6A2 2 0 0 1 22 16.92z" />
        </svg>
      </a>

      <a
        href={buildWhatsAppUrl(`Hi, I'm interested in ${defaultProject}. Please share price & floor plans.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.87.5 3.62 1.44 5.12L2 22l5.14-1.5a9.86 9.86 0 004.9 1.28c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.06c-1.66 0-3.2-.47-4.5-1.28l-.32-.2-3.05.89.9-2.98-.21-.32a8.03 8.03 0 01-1.28-4.35c0-4.45 3.62-8.06 8.06-8.06 4.45 0 8.06 3.62 8.06 8.06 0 4.45-3.61 8.24-8.06 8.24z" />
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.78-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34z" />
        </svg>
      </a>

      <dialog
        ref={lightboxRef}
        id="lightbox"
        className="ph-dialog lightbox-dialog"
        aria-label="Enlarged architectural image"
        onClose={() => {
          if (lightboxRef.current) lightboxRef.current.returnValue = '';
          setLightboxImage(null);
        }}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <button
          type="button"
          className="lightbox-close"
          aria-label="Close enlarged image"
          onClick={() => lightboxRef.current?.close()}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        {lightboxImage && (
          <div className="lightbox-frame">
            <img src={lightboxImage.src} alt={lightboxImage.alt} />
            <p className="lightbox-caption mono">{lightboxImage.alt}</p>
          </div>
        )}
      </dialog>

      <dialog
        ref={leadPopupRef}
        id="leadPopup"
        className="ph-dialog popup-dialog"
        aria-labelledby={popupHeadingId}
        onClose={() => {
          if (leadPopupRef.current) leadPopupRef.current.returnValue = '';
        }}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="popup-box">
          <button
            type="button"
            className="popup-close"
            aria-label="Close enquiry dialog"
            onClick={() => leadPopupRef.current?.close()}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div className="lead-card">
            <EnquiryForm
              variant="popup"
              fixedProject={projectInterest}
              requestedDocument={requestedDoc}
              headingId={popupHeadingId}
              title={popupTitle}
              subtitle={popupSubtitle}
              submitLabel="Request Callback"
              consentText={`By submitting, you agree to be contacted by our sales team via call/SMS/WhatsApp regarding ${projectInterest}.`}
              autoFocusName
              onSuccess={() => {
                submittedRef.current = true;
              }}
            />
          </div>
        </div>
      </dialog>
    </>
  );
}
