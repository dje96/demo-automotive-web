/**
 * Snowplow tracker configuration for the NOMAD demo.
 * Initializes the browser tracker with all baseline plugins. Only appId is demo-specific.
 */

import {
  newTracker,
  enableActivityTracking,
  trackPageView,
  setUserId,
  newSession,
  enableAnonymousTracking,
  disableAnonymousTracking,
  addGlobalContexts,
  type SelfDescribingJson,
} from '@snowplow/browser-tracker';
import {
  LinkClickTrackingPlugin,
  enableLinkClickTracking,
} from '@snowplow/browser-plugin-link-click-tracking';
import {
  EnhancedConsentPlugin,
  trackConsentAllow,
  trackConsentDeny,
  trackConsentSelected,
  trackCmpVisible,
} from '@snowplow/browser-plugin-enhanced-consent';
import { SnowplowMediaPlugin } from '@snowplow/browser-plugin-media';
import {
  YouTubeTrackingPlugin,
  startYouTubeTracking,
  endYouTubeTracking,
} from '@snowplow/browser-plugin-youtube-tracking';
import { SignalsPlugin } from '@snowplow/signals-browser-plugin';

import { siteConfig } from './config';
import { getConsentPreferences, isSignalsEnabled } from './consent';

// ─── Constants ───────────────────────────────────────────────────────────────

const COLLECTOR_ENDPOINT = 'https://collector-sales-aws.snowplow.io';
const TRACKER_NAMESPACE = 'sp1';
const USER_SCHEMA = 'iglu:com.demo/user/jsonschema/2-0-1';

// ─── User entity (attached to every event as a global context) ─────────────────

/**
 * Current user state, serialized into the `user` entity on every event. The
 * source app inherits this entity in Console, but inheritance is governance only —
 * the tracker must actually attach it at runtime, which the global context below does.
 * Default state is logged-out; login/logout mutate this in place.
 */
let currentUser: { email: string | null; is_logged_in: boolean } = {
  email: null,
  is_logged_in: false,
};

// ─── Tracker initialization ─────────────────────────────────────────────────

let isInitialized = false;

export function initializeSnowplow(): void {
  if (isInitialized || typeof window === 'undefined') return;

  newTracker(TRACKER_NAMESPACE, COLLECTOR_ENDPOINT, {
    appId: siteConfig.brand.appId,
    appVersion: '1.0.0',
    cookieSameSite: 'Lax',
    eventMethod: 'post',
    bufferSize: 1, // Send immediately (demo, not production)
    contexts: { webPage: true }, // Required for event-to-page-view joins
    plugins: [
      LinkClickTrackingPlugin(),
      EnhancedConsentPlugin(),
      SnowplowMediaPlugin(),
      YouTubeTrackingPlugin(),
      SignalsPlugin(),
    ],
    // Cross-domain linking: decorate snowplow.io links with the _sp parameter.
    crossDomainLinker: function (linkElement: HTMLAnchorElement | HTMLAreaElement) {
      return linkElement.hostname === 'snowplow.io';
    },
  });

  // Attach the user entity to every event. The generator reads `currentUser` at
  // send time, so login/logout are reflected without re-registering.
  addGlobalContexts([
    () => ({ schema: USER_SCHEMA, data: { ...currentUser } }),
  ]);

  // Activity tracking MUST be enabled before the first trackPageView().
  enableActivityTracking({ minimumVisitLength: 20, heartbeatDelay: 10 });
  enableLinkClickTracking({ trackContent: true });

  // Apply persisted consent state. Default safe state = anonymous until analytics is granted.
  const preferences = getConsentPreferences();
  if (!preferences || !preferences.analytics) {
    enableAnonymousTracking({
      options: { withServerAnonymisation: true, withSessionTracking: true },
    });
  }

  // Signals plugin is registered above so the capability is live. Subscribing to live
  // interventions requires attribute-group/service IDs configured in Console (Phase 4/5);
  // until then the demo's personalization reads client-side browsing signals + the toggle.
  void isSignalsEnabled;

  isInitialized = true;
}

// ─── Page view tracking ─────────────────────────────────────────────────────

export function trackPageViewEvent(context?: SelfDescribingJson[]): void {
  trackPageView(context && context.length ? { context } : undefined);
  cleanUpSpParam();
}

/** Remove the _sp cross-domain parameter from the URL after tracking. */
function cleanUpSpParam(): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (url.searchParams.has('_sp')) {
    url.searchParams.delete('_sp');
    window.history.replaceState({}, '', url.toString());
  }
}

// ─── Session id (for Signals reads) ──────────────────────────────────────────

/**
 * Resolve the current Snowplow domain_sessionid, used as the identifier when the
 * Signals Inspector reads service attributes. Tries the tracker's global API first,
 * then falls back to parsing the first-party `_sp_id` cookie (session id is field 5).
 */
export function getSessionId(): string {
  if (typeof window === 'undefined') return '';

  // Preferred: the tracker's global accessor, when available.
  try {
    const w = window as typeof window & { snowplow?: (command: string) => string };
    if (w.snowplow) {
      const sessionId = w.snowplow('getSessionId');
      if (sessionId) return sessionId;
    }
  } catch {
    // fall through to cookie parsing
  }

  // Fallback: parse the Snowplow first-party cookie.
  // Format: domain_userid.createTs.visitCount.nowTs.lastVisitTs.sessionId
  try {
    for (const cookie of document.cookie.split(';')) {
      const [name, value] = cookie.trim().split('=');
      if (name.startsWith('_sp_id') || name === 'sp') {
        const parts = value.split('.');
        if (parts.length >= 6) return parts[5];
      }
    }
  } catch {
    // ignore
  }

  return '';
}

// ─── User identity ──────────────────────────────────────────────────────────

export function setUserForTracking(email: string): void {
  setUserId(email);
  currentUser = { email, is_logged_in: true };
}

export function clearUserForTracking(): void {
  setUserId(null as unknown as string);
  currentUser = { email: null, is_logged_in: false };
}

// ─── Session management ─────────────────────────────────────────────────────

export function resetSession(): void {
  newSession();
}

// ─── Consent tracking ───────────────────────────────────────────────────────

const consentBasePayload = () => ({
  basisForProcessing: 'consent' as const,
  consentUrl: window.location.origin + '/privacy-policy',
  consentVersion: '1.0',
  domainsApplied: [window.location.hostname],
  gdprApplies: true,
});

export function trackConsentAllowEvent(scopes: string[]): void {
  trackConsentAllow({ ...consentBasePayload(), consentScopes: scopes });
}

export function trackConsentDenyEvent(scopes: string[]): void {
  trackConsentDeny({ ...consentBasePayload(), consentScopes: scopes });
}

export function trackConsentSelectedEvent(scopes: string[]): void {
  trackConsentSelected({ ...consentBasePayload(), consentScopes: scopes });
}

export function trackCmpVisibleEvent(): void {
  trackCmpVisible({ elapsedTime: performance.now() });
}

// ─── Anonymous tracking ─────────────────────────────────────────────────────

export function enableAnonymousMode(): void {
  enableAnonymousTracking({
    options: { withServerAnonymisation: true, withSessionTracking: true },
  });
}

export function disableAnonymousMode(): void {
  disableAnonymousTracking();
}

// ─── Video tracking ─────────────────────────────────────────────────────────

export { startYouTubeTracking, endYouTubeTracking };
