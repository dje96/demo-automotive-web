/**
 * Consent + Signals preference state, persisted in localStorage.
 * Pure browser-side helpers — safe to call from client components only.
 */

export interface ConsentPreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
}

const CONSENT_GIVEN_KEY = 'consent-given';
const CONSENT_PREFS_KEY = 'consent-preferences';
const CONSENT_DATE_KEY = 'consent-date';
const SIGNALS_KEY = 'signals-enabled';

const isBrowser = (): boolean => typeof window !== 'undefined';

export function hasConsentBeenGiven(): boolean {
  if (!isBrowser()) return false;
  return window.localStorage.getItem(CONSENT_GIVEN_KEY) === 'true';
}

export function getConsentPreferences(): ConsentPreferences | null {
  if (!isBrowser()) return null;
  const raw = window.localStorage.getItem(CONSENT_PREFS_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ConsentPreferences;
  } catch {
    return null;
  }
}

export function saveConsentPreferences(prefs: ConsentPreferences): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(CONSENT_GIVEN_KEY, 'true');
  window.localStorage.setItem(CONSENT_PREFS_KEY, JSON.stringify(prefs));
  window.localStorage.setItem(CONSENT_DATE_KEY, new Date().toISOString());
}

// ─── Signals preference ───────────────────────────────────────────────────────

export function isSignalsEnabled(): boolean {
  if (!isBrowser()) return true; // default ON
  const raw = window.localStorage.getItem(SIGNALS_KEY);
  if (raw === null) return true;
  return raw === 'true';
}

export function setSignalsEnabled(enabled: boolean): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(SIGNALS_KEY, String(enabled));
  window.dispatchEvent(new CustomEvent('signalsPreferenceChanged', { detail: { enabled } }));
}
