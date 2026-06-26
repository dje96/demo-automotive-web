/**
 * Domain tracking facade over the Snowtype-generated code in ./snowtype.
 *
 * This is the ONLY module that imports the generated file (it lives at the repo
 * root, outside `src`, so the relative path is isolated here). Components import
 * friendly entity builders + the generated event-spec functions from here.
 *
 * The `user` entity is NOT attached here — it rides on every event as a global
 * context registered in snowplow-config.ts.
 */

import type { Vehicle, ConfigGroup } from '@/lib/vehicles';
import type { Center } from '@/lib/locations';
import {
  createVehicle,
  createVehicleConfiguration,
  createTestDriveBooking,
  createDealerLocation,
  // Demo Drive funnel specs
  trackSelectVehicleSpec,
  trackEnterPersonalDetailsSpec,
  trackSelectLocationSpec,
  trackSelectDateTimeSpec,
  trackFinishBookingSpec,
  // Configurator specs
  trackSelectTrimSpec,
  trackSelectColorSpec,
  trackSelectWheelsSpec,
  trackSelectInteriorSpec,
  trackAddPackageSpec,
  trackRemovePackageSpec,
  trackReserveBuildSpec,
} from '../../snowtype/snowplow';

// ─── Shared types ─────────────────────────────────────────────────────────────

/** groupId -> selected option ids (mirrors the Configurator's local state). */
export type Selection = Record<string, string[]>;

// ─── Entity builders (app model -> tracking entity) ────────────────────────────

function bodyStyle(v: Vehicle): 'truck' | 'suv' | 'crossover' {
  const t = v.type.toLowerCase();
  if (t.includes('truck')) return 'truck';
  if (t.includes('suv')) return 'suv';
  return 'crossover';
}

export function vehicleEntity(v: Vehicle) {
  return createVehicle({
    id: v.id,
    name: v.name,
    body_style: bodyStyle(v),
    starting_price: v.startingPrice,
    currency: 'USD',
  });
}

/** Pull the EPA-style "NNN mi" from the selected trim option's description. */
function rangeFromTrim(v: Vehicle, trimId?: string): number | undefined {
  const trimGroup = v.config.find((g) => g.type === 'trim');
  const opt = trimGroup?.options.find((o) => o.id === trimId);
  const match = opt?.description?.match(/(\d+)\s*mi/);
  return match ? Number(match[1]) : undefined;
}

export function configurationEntity(v: Vehicle, selection: Selection, total: number) {
  const pick = (type: ConfigGroup['type']) => {
    const group = v.config.find((g) => g.type === type);
    return group ? selection[group.id]?.[0] : undefined;
  };
  const packageGroup = v.config.find((g) => g.type === 'package');
  const trim = pick('trim');

  return createVehicleConfiguration({
    vehicle_id: v.id,
    trim,
    exterior_color: pick('color'),
    wheels: pick('wheels'),
    interior: pick('interior'),
    packages: packageGroup ? (selection[packageGroup.id] ?? []) : [],
    total_price: total,
    range_miles: rangeFromTrim(v, trim),
    currency: 'USD',
  });
}

export type BookingStatus = 'started' | 'in_progress' | 'confirmed';

export interface BookingInput {
  id: string;
  vehicleId?: string;
  locationId?: string;
  date?: string;
  time?: string;
  status: BookingStatus;
}

export function bookingEntity(b: BookingInput) {
  return createTestDriveBooking({
    id: b.id,
    vehicle_id: b.vehicleId,
    location_id: b.locationId,
    preferred_date: b.date || undefined,
    preferred_time: b.time || undefined,
    status: b.status,
  });
}

export function locationEntity(c: Center) {
  return createDealerLocation({
    id: c.id,
    name: c.name,
    city: c.city,
    region: c.state,
    type: c.type === 'Experience Center' ? 'experience_center' : 'service_hub',
  });
}

// ─── Re-export the generated event-spec functions ───────────────────────────────
// Each auto-attaches its event_specification context; callers supply the entity
// contexts built above. The user entity is added globally (see snowplow-config.ts).

export {
  trackSelectVehicleSpec,
  trackEnterPersonalDetailsSpec,
  trackSelectLocationSpec,
  trackSelectDateTimeSpec,
  trackFinishBookingSpec,
  trackSelectTrimSpec,
  trackSelectColorSpec,
  trackSelectWheelsSpec,
  trackSelectInteriorSpec,
  trackAddPackageSpec,
  trackRemovePackageSpec,
  trackReserveBuildSpec,
};
