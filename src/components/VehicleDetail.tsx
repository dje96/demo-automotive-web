'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import Link from 'next/link';

import type { Vehicle } from '@/lib/vehicles';
import { formatPrice } from '@/lib/utils';
import { recordVehicleView } from '@/lib/personalization';
import { trackPageViewEvent } from '@/lib/snowplow-config';
import { vehicleEntity } from '@/lib/tracking';

export default function VehicleDetail({ vehicle }: { vehicle: Vehicle }) {
  const gallery = useMemo(
    () => [vehicle.heroImage, vehicle.sideImage, vehicle.interiorImage],
    [vehicle]
  );
  const [activeImg, setActiveImg] = useState(gallery[0]);
  const [activeSpec, setActiveSpec] = useState(0);

  // Financing calculator state
  const [down, setDown] = useState(7000);
  const [term, setTerm] = useState(60);
  const apr = 0.059;

  // "Vehicle View" event spec = page_view + vehicle entity. page_view is a Standard
  // event (no Snowtype code), so it's hand-tracked here. The global route hook skips
  // /vehicles/ so this owns the page view with the entity attached. Deduped per vehicle.
  const viewedVehicleRef = useRef<string | null>(null);
  useEffect(() => {
    setActiveImg(gallery[0]);
    setActiveSpec(0);
    recordVehicleView(vehicle.id); // browsing signal for personalization
    if (viewedVehicleRef.current !== vehicle.id) {
      viewedVehicleRef.current = vehicle.id;
      trackPageViewEvent([vehicleEntity(vehicle)]);
    }
  }, [vehicle, gallery]);

  const monthly = useMemo(() => {
    const principal = Math.max(vehicle.startingPrice - down, 0);
    const r = apr / 12;
    const n = term;
    if (principal === 0) return 0;
    const m = (principal * r) / (1 - Math.pow(1 + r, -n));
    return Math.round(m);
  }, [vehicle.startingPrice, down, term]);

  return (
    <>
      {/* Hero gallery */}
      <section className="relative h-[80svh] min-h-[520px] overflow-hidden bg-surface">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={activeImg} alt={vehicle.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-page px-6 pb-8">
            <p className="mono-label !text-white/80">{vehicle.type}</p>
            <h1 className="mt-3 font-heading text-display font-semibold text-white">{vehicle.name}</h1>
            <p className="mt-3 max-w-md text-body-lg text-white/85">{vehicle.tagline}</p>
            {/* Thumbnails */}
            <div className="mt-6 flex gap-3">
              {gallery.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(src)}
                  className={`h-16 w-24 overflow-hidden rounded-md border-2 transition-colors ${
                    activeImg === src ? 'border-accent' : 'border-white/30'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key specs + CTAs */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-page flex-col gap-8 px-6 py-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {vehicle.keySpecs.map((s) => (
              <div key={s.label}>
                <p className="font-heading text-h3 font-semibold text-ink">{s.value}</p>
                <p className="mono-label mt-1">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-sm text-text-secondary">
              From <span className="font-heading text-lg font-semibold text-ink">{formatPrice(vehicle.startingPrice)}</span>
            </span>
            <Link
              href={`/build/${vehicle.id}`}
              className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Build &amp; Price
            </Link>
            <Link
              href="/test-drive"
              className="rounded-full border border-ink px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-surface"
            >
              Test drive
            </Link>
          </div>
        </div>
      </section>

      {/* Story + interior */}
      <section className="mx-auto max-w-page px-6 py-section">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mono-label">The vehicle</p>
            <h2 className="mt-3 font-heading text-h2 font-semibold text-ink">{vehicle.tagline}</h2>
            {vehicle.description.map((p, i) => (
              <p key={i} className="mt-4 text-text-secondary">
                {p}
              </p>
            ))}
          </div>
          <div className="overflow-hidden rounded-lg bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={vehicle.interiorImage} alt={`${vehicle.name} interior`} className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Specs (tabbed) */}
      <section className="bg-surface">
        <div className="mx-auto max-w-page px-6 py-section">
          <h2 className="font-heading text-h2 font-semibold text-ink">Specifications</h2>
          <div className="mt-8 flex flex-wrap gap-2">
            {vehicle.specs.map((group, i) => (
              <button
                key={group.group}
                onClick={() => setActiveSpec(i)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  activeSpec === i ? 'bg-ink text-white' : 'bg-background text-text-secondary hover:text-ink'
                }`}
              >
                {group.group}
              </button>
            ))}
          </div>
          <dl className="mt-8 divide-y divide-border border-t border-border">
            {vehicle.specs[activeSpec].items.map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-6 py-4">
                <dt className="text-sm text-text-secondary">{item.label}</dt>
                <dd className="font-mono text-sm font-semibold text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Financing calculator */}
      <section className="mx-auto max-w-page px-6 py-section">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="mono-label">Estimate</p>
            <h2 className="mt-3 font-heading text-h2 font-semibold text-ink">Financing your {vehicle.name.replace('The ', '')}</h2>
            <p className="mt-4 text-text-secondary">
              A quick estimate at {(apr * 100).toFixed(1)}% APR. Final terms depend on credit and location.
              Federal and state EV incentives may lower this further.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-8">
            <div className="space-y-8">
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="down" className="mono-label">Down payment</label>
                  <span className="font-mono text-sm font-semibold text-ink">{formatPrice(down)}</span>
                </div>
                <input
                  id="down"
                  type="range"
                  min={0}
                  max={vehicle.startingPrice * 0.5}
                  step={500}
                  value={down}
                  onChange={(e) => setDown(Number(e.target.value))}
                  className="mt-3 w-full accent-accent"
                />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label className="mono-label">Term</label>
                  <span className="font-mono text-sm font-semibold text-ink">{term} months</span>
                </div>
                <div className="mt-3 flex gap-2">
                  {[36, 48, 60, 72].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTerm(t)}
                      className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${
                        term === t ? 'bg-ink text-white' : 'bg-background text-text-secondary hover:text-ink'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="border-t border-border pt-6">
                <p className="mono-label">Estimated monthly</p>
                <p className="mt-2 font-heading text-display font-semibold text-ink" style={{ fontSize: 'clamp(2.5rem,5vw,3.5rem)' }}>
                  {formatPrice(monthly)}<span className="text-lg text-text-secondary">/mo</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
