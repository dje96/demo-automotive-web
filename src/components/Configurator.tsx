'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';

import type { Vehicle, ConfigGroup } from '@/lib/vehicles';
import { formatPrice } from '@/lib/utils';
import { recordVehicleView } from '@/lib/personalization';
import { vehicles } from '@/lib/vehicles';
import { trackPageViewEvent } from '@/lib/snowplow-config';
import {
  vehicleEntity,
  configurationEntity,
  trackSelectTrimSpec,
  trackSelectColorSpec,
  trackSelectWheelsSpec,
  trackSelectInteriorSpec,
  trackAddPackageSpec,
  trackRemovePackageSpec,
  trackReserveBuildSpec,
  type Selection,
} from '@/lib/tracking';

function initialSelection(groups: ConfigGroup[]): Selection {
  const sel: Selection = {};
  for (const g of groups) {
    // Single-select groups default to first option; package group starts empty.
    sel[g.id] = g.type === 'package' ? [] : [g.options[0].id];
  }
  return sel;
}

function computeTotal(vehicle: Vehicle, selection: Selection): number {
  let sum = vehicle.startingPrice;
  for (const group of vehicle.config) {
    for (const optId of selection[group.id] ?? []) {
      const opt = group.options.find((o) => o.id === optId);
      if (opt) sum += opt.price;
    }
  }
  return sum;
}

export default function Configurator({ vehicle }: { vehicle: Vehicle }) {
  const [selection, setSelection] = useState<Selection>(() => initialSelection(vehicle.config));
  const [reserved, setReserved] = useState(false);

  // "View Configurator" event spec = page_view + vehicle_configuration. Snowtype skips
  // Standard events (page_view), so this page view is tracked by hand here (the global
  // route hook skips /build/). No vehicle entity — vehicle_configuration carries vehicle_id,
  // and page_view + vehicle is reserved for the "Vehicle View" spec. Deduped per vehicle.
  const viewedVehicleRef = useRef<string | null>(null);
  useEffect(() => {
    const init = initialSelection(vehicle.config);
    setSelection(init);
    setReserved(false);
    recordVehicleView(vehicle.id);
    if (viewedVehicleRef.current !== vehicle.id) {
      viewedVehicleRef.current = vehicle.id;
      trackPageViewEvent([configurationEntity(vehicle, init, computeTotal(vehicle, init))]);
    }
  }, [vehicle]);

  const total = useMemo(() => computeTotal(vehicle, selection), [selection, vehicle]);

  const selectedColor = useMemo(() => {
    const colorGroup = vehicle.config.find((g) => g.type === 'color');
    if (!colorGroup) return undefined;
    const id = selection[colorGroup.id]?.[0];
    return colorGroup.options.find((o) => o.id === id);
  }, [selection, vehicle]);

  // Each colour has a dedicated AI-generated exterior image; fall back to the
  // default side shot if a variant is missing.
  const previewImage = selectedColor
    ? `/images/vehicles/${vehicle.id}-${selectedColor.id}.png`
    : vehicle.sideImage;

  const choose = (group: ConfigGroup, optId: string) => {
    const current = selection[group.id] ?? [];
    let next: string[];
    let removed = false;

    if (group.type === 'package') {
      if (current.includes(optId)) {
        next = current.filter((id) => id !== optId);
        removed = true;
      } else {
        next = [...current, optId];
      }
    } else {
      next = [optId];
    }

    const nextSelection = { ...selection, [group.id]: next };
    setSelection(nextSelection);
    trackBuildStep(group, optId, nextSelection, removed);
  };

  /** Emit the build_step event spec matching the option group that changed. */
  const trackBuildStep = (
    group: ConfigGroup,
    optId: string,
    sel: Selection,
    removed: boolean,
  ) => {
    const context = [vehicleEntity(vehicle), configurationEntity(vehicle, sel, computeTotal(vehicle, sel))];
    switch (group.type) {
      case 'trim':
        trackSelectTrimSpec({ action: 'selection', field: 'trim', value: optId, context });
        break;
      case 'color':
        trackSelectColorSpec({ action: 'selection', field: 'color', value: optId, context });
        break;
      case 'wheels':
        trackSelectWheelsSpec({ action: 'selection', field: 'wheels', value: optId, context });
        break;
      case 'interior':
        trackSelectInteriorSpec({ action: 'selection', field: 'interior', value: optId, context });
        break;
      case 'package':
        if (removed) {
          trackRemovePackageSpec({ action: 'deselect', field: 'package', value: optId, context });
        } else {
          trackAddPackageSpec({ action: 'selection', field: 'package', value: optId, context });
        }
        break;
    }
  };

  const reserveBuild = () => {
    trackReserveBuildSpec({
      action: 'reserve',
      context: [vehicleEntity(vehicle), configurationEntity(vehicle, selection, total)],
    });
    setReserved(true);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0 });
  };

  const otherVehicles = vehicles.filter((v) => v.id !== vehicle.id);

  // Options chosen across every group, for the reservation summary.
  const chosenOptions = vehicle.config
    .map((group) => ({
      group,
      options: group.options.filter((o) => (selection[group.id] ?? []).includes(o.id)),
    }))
    .filter((row) => row.options.length > 0);

  if (reserved) {
    return (
      <div className="pt-14">
        <section className="mx-auto max-w-content px-6 py-section">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/15">
              <Check className="h-8 w-8 text-success" />
            </div>
            <p className="mono-label mt-8">Build reserved</p>
            <h1 className="mt-3 font-heading text-h1 font-semibold text-ink">
              Your {vehicle.name} is reserved.
            </h1>
            <p className="mx-auto mt-4 max-w-md text-text-secondary">
              We&apos;ve saved this configuration. A NOMAD specialist will reach out to confirm
              availability, timing, and next steps.
            </p>
          </div>

          {/* Build summary */}
          <div className="mx-auto mt-10 max-w-md overflow-hidden rounded-lg border border-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewImage}
              alt={`${vehicle.name}${selectedColor ? ` in ${selectedColor.name}` : ''}`}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="space-y-3 p-6">
              {chosenOptions.map(({ group, options }) => (
                <div key={group.id} className="flex justify-between gap-6 text-sm">
                  <span className="text-text-muted">{group.label}</span>
                  <span className="text-right font-medium text-ink">
                    {options.map((o) => o.name).join(', ')}
                  </span>
                </div>
              ))}
              <div className="flex items-baseline justify-between border-t border-border pt-3">
                <span className="mono-label">Estimated total</span>
                <span className="font-heading text-h4 font-semibold text-ink">{formatPrice(total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/test-drive"
              className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Book a test drive
            </Link>
            <button
              onClick={() => setReserved(false)}
              className="rounded-full border border-ink px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-surface"
            >
              Edit build
            </button>
            <Link
              href="/"
              className="rounded-full px-7 py-3.5 text-sm font-semibold text-text-secondary transition-colors hover:text-ink"
            >
              Back home
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-14">
      <div className="grid lg:grid-cols-[1.3fr_1fr]">
        {/* Preview pane */}
        <div className="relative bg-surface lg:sticky lg:top-14 lg:h-[calc(100svh-3.5rem)]">
          <div className="flex h-full flex-col">
            <div className="relative flex-1 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={previewImage}
                src={previewImage}
                alt={`${vehicle.name}${selectedColor ? ` in ${selectedColor.name}` : ''}`}
                className="h-full w-full object-cover transition-opacity duration-300"
              />
              <div className="absolute left-6 top-6">
                <p className="mono-label text-white">Building</p>
                <h1 className="mt-1 font-heading text-h2 font-semibold text-white">{vehicle.name}</h1>
                {selectedColor && (
                  <p className="mt-1 text-sm text-white/80">{selectedColor.name}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Options pane */}
        <div className="px-6 py-12 lg:px-10">
          <div className="mx-auto max-w-xl space-y-12">
            {vehicle.config.map((group) => (
              <div key={group.id}>
                <div className="flex items-baseline justify-between">
                  <h2 className="mono-label">{group.label}</h2>
                  {group.type === 'package' && (
                    <span className="text-xs text-text-muted">Select any</span>
                  )}
                </div>

                {group.type === 'color' ? (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {group.options.map((opt) => {
                      const active = selection[group.id]?.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          onClick={() => choose(group, opt.id)}
                          title={opt.name}
                          className="flex flex-col items-center gap-2"
                        >
                          <span
                            className={`h-10 w-10 rounded-full border-2 transition-transform ${
                              active ? 'border-accent scale-110' : 'border-border'
                            }`}
                            style={{ backgroundColor: opt.hex }}
                          />
                          <span className={`text-xs ${active ? 'text-ink' : 'text-text-muted'}`}>
                            {opt.name.split(' ')[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    {group.options.map((opt) => {
                      const active = selection[group.id]?.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          onClick={() => choose(group, opt.id)}
                          className={`flex w-full items-center justify-between gap-4 rounded-md border px-5 py-4 text-left transition-colors ${
                            active ? 'border-ink bg-surface' : 'border-border hover:border-text-muted'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                                active ? 'border-accent bg-accent text-white' : 'border-border'
                              }`}
                            >
                              {active && <Check className="h-3 w-3" />}
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-ink">{opt.name}</span>
                              {opt.description && (
                                <span className="block text-xs text-text-secondary">{opt.description}</span>
                              )}
                            </span>
                          </span>
                          <span className="font-mono text-sm text-text-secondary">
                            {opt.price === 0 ? 'Included' : `+${formatPrice(opt.price)}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            {/* Cross-sell */}
            <div className="border-t border-border pt-8">
              <p className="mono-label">Also consider</p>
              <div className="mt-4 flex gap-4">
                {otherVehicles.map((v) => (
                  <Link key={v.id} href={`/build/${v.id}`} className="text-sm text-ink underline underline-offset-4 hover:text-accent">
                    {v.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky summary bar */}
      <div className="sticky bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-6 py-4">
          <div>
            <p className="mono-label">Estimated total</p>
            <p className="font-heading text-h4 font-semibold text-ink">{formatPrice(total)}</p>
          </div>
          <button
            onClick={reserveBuild}
            className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Reserve this build
          </button>
        </div>
      </div>
    </div>
  );
}
