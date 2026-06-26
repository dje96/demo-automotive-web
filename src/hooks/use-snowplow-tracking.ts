'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

import { trackPageViewEvent } from '@/lib/snowplow-config';

/**
 * Fires a Snowplow page view on every route change. Uses refs to dedupe so the
 * same pathname never fires twice (effect re-runs, fast-refresh, etc.).
 * Page views are fired ONLY here — never during tracker initialization.
 *
 * Exception: the configurator (/build/[model]) and vehicle detail (/vehicles/[model])
 * routes are skipped here because their page-view event specs require entities on the
 * page view — Configurator.tsx and VehicleDetail.tsx own those page views instead.
 */
export function useSnowplowTracking(): void {
  const pathname = usePathname();
  const lastPathnameRef = useRef<string | null>(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (lastPathnameRef.current === pathname && !isInitialMount.current) {
      return;
    }
    lastPathnameRef.current = pathname;
    isInitialMount.current = false;
    // These routes self-track their page view with entities (see hook docstring).
    if (pathname.startsWith('/build/') || pathname.startsWith('/vehicles/')) return;
    trackPageViewEvent();
  }, [pathname]);
}
