'use client';

import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

import { getRecommendations, type Recommendation } from '@/lib/personalization';
import { isSignalsEnabled } from '@/lib/consent';
import VehicleCard from '@/components/VehicleCard';

/**
 * Real-time personalization showcase. Reorders the lineup based on browsing behavior
 * when Signals is ON, and falls back to the default lineup when OFF — so a presenter can
 * toggle Signals in the footer and watch the section visibly adapt.
 */
export default function PersonalizedRail() {
  const [recs, setRecs] = useState<Recommendation[]>([]);
  const [signalsOn, setSignalsOn] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const refresh = () => {
      setRecs(getRecommendations());
      setSignalsOn(isSignalsEnabled());
    };
    refresh();
    setMounted(true);
    window.addEventListener('signalsPreferenceChanged', refresh);
    window.addEventListener('nomadBrowsingChanged', refresh);
    return () => {
      window.removeEventListener('signalsPreferenceChanged', refresh);
      window.removeEventListener('nomadBrowsingChanged', refresh);
    };
  }, []);

  if (!mounted) return null;

  const personalized = signalsOn && recs.some((r) => r.personalized);

  return (
    <section className="mx-auto max-w-page px-6 py-section">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <p className="mono-label">{personalized ? 'Personalized · Powered by Signals' : 'The lineup'}</p>
            {personalized && (
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                <Sparkles className="h-3 w-3" /> Live
              </span>
            )}
          </div>
          <h2 className="mt-2 max-w-xl font-heading text-h2 font-semibold text-ink">
            {personalized ? 'Recommended for you' : 'Three ways to roam'}
          </h2>
        </div>
        <p className="max-w-sm text-sm text-text-secondary">
          {personalized
            ? 'Reordered in real time from the vehicles you’ve been exploring. Toggle Signals off in the footer to see the difference.'
            : 'Every NOMAD shares the same rugged platform and electric drivetrain. Browse a vehicle and this rail adapts.'}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {recs.map((rec) => (
          <VehicleCard
            key={rec.vehicle.id}
            vehicle={rec.vehicle}
            reason={rec.personalized ? rec.reason : undefined}
          />
        ))}
      </div>
    </section>
  );
}
