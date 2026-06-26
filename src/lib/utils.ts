import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge Tailwind classes with conflict resolution. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  msclkid?: string;
  dclid?: string;
}

const SUPPORTED_UTM_KEYS: (keyof UtmParams)[] = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'msclkid',
  'dclid',
];

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Build a URL with UTM parameters appended. If `params` is omitted, generates a
 * random campaign payload from the provided source/campaign pools (used by the
 * demo footer's "UTM Reload" control to simulate campaign traffic).
 */
export function buildUrlWithUtm(
  baseUrl: string,
  params?: UtmParams,
  pools?: { sources: string[]; campaigns: string[]; mediums?: string[] }
): string {
  const url = new URL(baseUrl);

  // Clear any existing UTM params first for a clean reload.
  SUPPORTED_UTM_KEYS.forEach((k) => url.searchParams.delete(k));

  const resolved: UtmParams =
    params ??
    (() => {
      const sources = pools?.sources ?? ['google', 'facebook', 'linkedin', 'twitter', 'email', 'slack'];
      const campaigns = pools?.campaigns ?? ['brand-launch', 'spring-drive', 'ev-incentive'];
      const mediums = pools?.mediums ?? ['cpc', 'social', 'email', 'display', 'referral'];
      return {
        utm_source: pick(sources),
        utm_medium: pick(mediums),
        utm_campaign: pick(campaigns),
      };
    })();

  (Object.keys(resolved) as (keyof UtmParams)[]).forEach((key) => {
    const value = resolved[key];
    if (value) url.searchParams.set(key, value);
  });

  return url.toString();
}

/** Format a number as USD with no decimals (e.g. 73000 → "$73,000"). */
export function formatPrice(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}
