'use client';

import { useEffect, useState, type ReactNode } from 'react';

import { initializeSnowplow } from '@/lib/snowplow-config';
import { useSnowplowTracking } from '@/hooks/use-snowplow-tracking';
import { UserProvider } from '@/contexts/user-context';

/**
 * Initializes the Snowplow tracker once, then tracks page views via the route hook.
 * Provider nesting (mandatory): SnowplowInit > UserProvider > children.
 */
export default function SnowplowInit({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initializeSnowplow();
    setReady(true);
  }, []);

  return (
    <UserProvider>
      {ready && <PageViewTracker />}
      {children}
    </UserProvider>
  );
}

/** Mounted once the tracker is initialized so route-change page views fire correctly. */
function PageViewTracker() {
  useSnowplowTracking();
  return null;
}
