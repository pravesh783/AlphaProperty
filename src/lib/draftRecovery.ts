export interface DraftPayload {
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  message?: string;
  project_interest: string;
  purpose?: string;
  budget?: string;
  timeline?: string;
  financing?: string;
  botcheck?: string;
  requested_document: string;
  form_type: string;
  submission_state: 'incomplete' | 'submitted';
  draft_token: string;
  draft_opted_in: boolean;
}

export function getEnquiryEndpoint(): string {
  return process.env.NEXT_PUBLIC_API_MODE === 'php' ? '/api/enquiries.php' : '/api/enquiries';
}

export function getOrCreateDraftToken(storageKey: string): string {
  if (typeof window === 'undefined') return '';
  try {
    const existing = window.sessionStorage.getItem(storageKey);
    if (existing && /^[A-Za-z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
    const generated =
      typeof window.crypto?.randomUUID === 'function'
        ? window.crypto.randomUUID()
        : `ph_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
    window.sessionStorage.setItem(storageKey, generated);
    return generated;
  } catch {
    return `ph_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
  }
}

export function clearDraftToken(storageKey: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(storageKey);
  } catch {
    // Ignore storage restriction
  }
}

export function hasRecoverableDraftInput(payload: Pick<DraftPayload, 'name' | 'phone' | 'email' | 'city' | 'message'>): boolean {
  return Boolean(
    payload.name?.trim() ||
      payload.phone?.trim() ||
      payload.email?.trim() ||
      payload.city?.trim() ||
      payload.message?.trim()
  );
}

export async function saveDraftRequest(endpoint: string, payload: DraftPayload): Promise<boolean> {
  if (!payload.draft_opted_in || !payload.draft_token || !hasRecoverableDraftInput(payload)) {
    return false;
  }
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function sendDraftBeacon(endpoint: string, payload: DraftPayload): void {
  if (!payload.draft_opted_in || !payload.draft_token || !hasRecoverableDraftInput(payload)) {
    return;
  }
  const body = JSON.stringify(payload);
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([body], { type: 'application/json' });
      if (navigator.sendBeacon(endpoint, blob)) {
        return;
      }
    }
    void fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true
    });
  } catch {
    // Ignore unload beacon failure
  }
}
