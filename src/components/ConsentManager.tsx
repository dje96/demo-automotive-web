'use client';

import { useEffect, useState, useCallback } from 'react';
import { X } from 'lucide-react';

import {
  saveConsentPreferences,
  getConsentPreferences,
  type ConsentPreferences,
} from '@/lib/consent';
import {
  trackConsentAllowEvent,
  trackConsentDenyEvent,
  trackConsentSelectedEvent,
  trackCmpVisibleEvent,
  enableAnonymousMode,
  disableAnonymousMode,
} from '@/lib/snowplow-config';

interface Category {
  key: keyof ConsentPreferences;
  title: string;
  description: string;
  locked?: boolean;
}

const CATEGORIES: Category[] = [
  {
    key: 'necessary',
    title: 'Strictly Necessary',
    description: 'Required for the site to function. Always on.',
    locked: true,
  },
  {
    key: 'analytics',
    title: 'Analytics',
    description: 'Behavioral data that helps us understand how the experience is used.',
  },
  {
    key: 'marketing',
    title: 'Marketing',
    description: 'Used to measure campaigns and tailor offers across channels.',
  },
  {
    key: 'preferences',
    title: 'Preferences',
    description: 'Remembers choices like configured vehicles and saved locations.',
  },
];

const DEFAULT_PREFS: ConsentPreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
  preferences: false,
};

export default function ConsentManager() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<ConsentPreferences>(DEFAULT_PREFS);

  const show = useCallback(() => {
    const saved = getConsentPreferences();
    setPrefs(saved ?? DEFAULT_PREFS);
    setOpen(true);
    trackCmpVisibleEvent();
  }, []);

  useEffect(() => {
    const handler = () => show();
    window.addEventListener('showConsentManager', handler);
    return () => window.removeEventListener('showConsentManager', handler);
  }, [show]);

  const applyAnonymous = (analytics: boolean) => {
    if (analytics) disableAnonymousMode();
    else enableAnonymousMode();
  };

  const handleAcceptAll = () => {
    const next: ConsentPreferences = {
      necessary: true,
      analytics: true,
      marketing: true,
      preferences: true,
    };
    saveConsentPreferences(next);
    applyAnonymous(true);
    trackConsentAllowEvent(['necessary', 'analytics', 'marketing', 'preferences']);
    setOpen(false);
  };

  const handleRejectAll = () => {
    const next: ConsentPreferences = { ...DEFAULT_PREFS, necessary: true };
    saveConsentPreferences(next);
    applyAnonymous(false);
    trackConsentDenyEvent(['necessary']);
    setOpen(false);
  };

  const handleSave = () => {
    saveConsentPreferences(prefs);
    applyAnonymous(prefs.analytics);
    const scopes = (Object.keys(prefs) as (keyof ConsentPreferences)[]).filter((k) => prefs[k]);
    trackConsentSelectedEvent(scopes);
    setOpen(false);
  };

  const toggle = (key: keyof ConsentPreferences) => {
    setPrefs((p) => ({ ...p, [key]: !p[key] }));
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center bg-ink/40 backdrop-blur-sm p-0 sm:p-6">
      <div className="w-full max-w-2xl bg-background rounded-t-lg sm:rounded-lg shadow-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-6 p-6 sm:p-8 border-b border-border">
          <div>
            <p className="mono-label mb-2">Privacy</p>
            <h2 className="text-h4 font-heading text-ink">Your data, your choice</h2>
            <p className="mt-2 text-sm text-text-secondary max-w-md">
              We create behavioral data to improve your NOMAD experience. Choose what you&apos;re
              comfortable with — you can change this anytime.
            </p>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="shrink-0 text-text-muted hover:text-ink transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="divide-y divide-border">
          {CATEGORIES.map((cat) => (
            <div key={cat.key} className="flex items-center justify-between gap-6 px-6 sm:px-8 py-4">
              <div>
                <p className="font-heading font-semibold text-sm text-ink">{cat.title}</p>
                <p className="text-sm text-text-secondary mt-0.5">{cat.description}</p>
              </div>
              <Switch
                checked={cat.locked ? true : prefs[cat.key]}
                locked={cat.locked}
                onChange={() => !cat.locked && toggle(cat.key)}
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3 p-6 sm:p-8 border-t border-border">
          <button
            onClick={handleRejectAll}
            className="text-sm font-medium text-ink underline underline-offset-4 hover:text-accent transition-colors px-2 py-2"
          >
            Reject all
          </button>
          <button
            onClick={handleSave}
            className="rounded-full border border-ink px-6 py-3 text-sm font-semibold text-ink hover:bg-surface transition-colors"
          >
            Save preferences
          </button>
          <button
            onClick={handleAcceptAll}
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}

function Switch({
  checked,
  locked,
  onChange,
}: {
  checked: boolean;
  locked?: boolean;
  onChange: () => void;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      disabled={locked}
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
        checked ? 'bg-accent' : 'bg-border'
      } ${locked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}
