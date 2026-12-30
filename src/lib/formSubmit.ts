export const CONTACT_EMAIL = 'kajay005005@gmail.com';
export const CONTACT_PHONE = '+919660389898';
export const CONTACT_PHONE_DISPLAY = '+91 96603 89898';
export const FORM_ACTION_URL = `https://formsubmit.co/${CONTACT_EMAIL}`;
export const FORM_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
export const DEFAULT_THANK_YOU_URL = 'https://cinecoreinteriordesign.in/thank-you/';

const SUBMIT_TIMEOUT_MS = 15000;

export type FormSubmitErrorKind = 'activation' | 'network' | 'timeout' | 'server';

export class FormSubmitError extends Error {
  readonly kind: FormSubmitErrorKind;

  constructor(message: string, kind: FormSubmitErrorKind) {
    super(message);
    this.name = 'FormSubmitError';
    this.kind = kind;
  }
}

export function getThankYouUrl(): string {
  if (typeof window === 'undefined') return DEFAULT_THANK_YOU_URL;
  return `${window.location.origin}/thank-you/`;
}

/**
 * Strips non-digits and leading +91 / 0 prefixes from pasted Indian mobile numbers.
 */
export function normalizeIndianPhone(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

/**
 * Submits form fields using FormSubmit's official JSON AJAX endpoint (with lowercase email).
 */
export async function submitToFormSubmit(
  fields: Record<string, string>,
): Promise<void> {
  const payload: Record<string, string> = {
    _honey: '',
    _captcha: 'false',
    _template: 'table',
  };

  for (const [key, value] of Object.entries(fields)) {
    if (key === '_honey' || key === '_captcha' || key === '_template') continue;
    payload[key] = value.trim();
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

  try {
    const response = await fetch(FORM_AJAX_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const result = (await response.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;

    if (!response.ok || result?.success === false || result?.success === 'false') {
      const serverMessage =
        typeof result?.message === 'string' ? result.message.trim() : '';
      if (/activation/i.test(serverMessage)) {
        throw new FormSubmitError(
          'FormSubmit activation is pending for kajay005005@gmail.com. Check inbox/spam and click Activate Form.',
          'activation',
        );
      }
      if (/web server|file:\/\//i.test(serverMessage)) {
        throw new FormSubmitError(
          'This form must be submitted from the live website URL (https://cinecoreinteriordesign.in/).',
          'server',
        );
      }
      throw new FormSubmitError(
        serverMessage ||
          'We couldn’t send your enquiry right now. Please try again.',
        'server',
      );
    }
  } catch (error) {
    if (error instanceof FormSubmitError) throw error;
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new FormSubmitError(
        'The request timed out. Please check your connection and try again.',
        'timeout',
      );
    }
    if (error instanceof TypeError) {
      throw new FormSubmitError(
        'Network error while sending the form. Retrying directly…',
        'network',
      );
    }
    throw new FormSubmitError(
      'We couldn’t send your enquiry right now. Please try again.',
      'server',
    );
  } finally {
    window.clearTimeout(timeoutId);
  }
}

/**
 * Fallback: triggers a direct browser POST to FormSubmit without CORS/AJAX restrictions.
 */
export function submitFormNatively(formElement: HTMLFormElement): void {
  const nextInput = formElement.querySelector<HTMLInputElement>('input[name="_next"]');
  if (nextInput) {
    nextInput.value = getThankYouUrl();
  }
  HTMLFormElement.prototype.submit.call(formElement);
}
