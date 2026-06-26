'use client';

import { useEffect, useRef } from 'react';

import { startYouTubeTracking, endYouTubeTracking } from '@/lib/snowplow-config';

const VIDEO_ID = '4ClPw87tiV0';
const ELEMENT_ID = 'nomad-video';

export default function VideoPage() {
  const sessionIdRef = useRef<string | null>(null);

  useEffect(() => {
    const sessionId = crypto.randomUUID();
    sessionIdRef.current = sessionId;
    startYouTubeTracking({
      id: sessionId,
      video: ELEMENT_ID,
      boundaries: [25, 50, 75, 100],
      captureEvents: ['DefaultEvents'],
    });
    return () => {
      if (sessionIdRef.current) endYouTubeTracking(sessionIdRef.current);
    };
  }, []);

  return (
    <div className="pt-14">
      <section className="mx-auto max-w-content px-6 py-12 sm:py-16">
        <p className="mono-label">Film</p>
        <h1 className="mt-3 font-heading text-h1 font-semibold text-ink">Into the wild.</h1>
        <p className="mt-4 max-w-xl text-text-secondary">
          Follow The Ridge across 400 miles of backcountry. Every play, pause, and progress
          milestone is captured with Snowplow&apos;s out-of-the-box media tracking.
        </p>

        <div className="mt-10 overflow-hidden rounded-lg bg-pine">
          <div className="relative" style={{ paddingBottom: '56.25%' }}>
            <iframe
              id={ELEMENT_ID}
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube.com/embed/${VIDEO_ID}?enablejsapi=1&mute=1&rel=0`}
              title="NOMAD film"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

        <p className="mt-6 mono-label">Tracked events · play · pause · progress 25/50/75/100 · seek · volume · pings</p>
      </section>
    </div>
  );
}
