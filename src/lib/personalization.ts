/**
 * Lightweight client-side personalization signal for the demo's real-time story.
 *
 * Records which vehicles a visitor engages with and derives a "recommended for you"
 * ordering. In production this is exactly the behavioral signal Snowplow captures and
 * serves back through Signals; here we read it client-side so the demo works end-to-end
 * without Console-side attribute groups (those arrive in Phase 4/5). The footer's Signals
 * toggle gates whether personalization is applied.
 */

import { vehicles, type Vehicle } from './vehicles';
import { isSignalsEnabled } from './consent';

const VIEWED_KEY = 'nomad-viewed';
const MAX_VIEWED = 8;

const isBrowser = (): boolean => typeof window !== 'undefined';

/** Record an engagement with a vehicle (most-recent first, deduped). */
export function recordVehicleView(id: string): void {
  if (!isBrowser()) return;
  const list = getViewedIds().filter((v) => v !== id);
  list.unshift(id);
  window.localStorage.setItem(VIEWED_KEY, JSON.stringify(list.slice(0, MAX_VIEWED)));
  window.dispatchEvent(new CustomEvent('nomadBrowsingChanged'));
}

export function getViewedIds(): string[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(VIEWED_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export interface Recommendation {
  vehicle: Vehicle;
  reason: string;
  personalized: boolean;
}

/**
 * Returns an ordered set of recommendations. When Signals is enabled and the visitor
 * has browsing history, recommendations are reordered and given a behavioral reason.
 * When Signals is off (or no history), a sensible default lineup is returned.
 */
export function getRecommendations(): Recommendation[] {
  const viewed = getViewedIds();
  const signalsOn = isSignalsEnabled();

  if (!signalsOn || viewed.length === 0) {
    return vehicles.map((vehicle) => ({
      vehicle,
      reason: vehicle.type,
      personalized: false,
    }));
  }

  const lastId = viewed[0];
  const last = vehicles.find((v) => v.id === lastId);

  // Order: most-recently viewed first, then the rest, with behavioral reasons.
  const ordered = [
    ...viewed.map((id) => vehicles.find((v) => v.id === id)).filter((v): v is Vehicle => Boolean(v)),
    ...vehicles.filter((v) => !viewed.includes(v.id)),
  ];

  return ordered.map((vehicle, idx) => {
    let reason = vehicle.type;
    if (vehicle.id === lastId) reason = 'Because you were just viewing this';
    else if (viewed.includes(vehicle.id)) reason = 'Recently viewed';
    else if (last && idx <= viewed.length)
      reason = `Pairs well with the ${last.name.replace('The ', '')}`;
    return { vehicle, reason, personalized: true };
  });
}
