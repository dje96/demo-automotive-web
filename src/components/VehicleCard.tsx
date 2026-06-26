import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import type { Vehicle } from '@/lib/vehicles';
import { formatPrice } from '@/lib/utils';

/**
 * Vehicle card — border-less, image-forward, spec row in mono. Variant controls scale
 * so lineups can mix a large feature card with supporting ones (asymmetric layouts).
 */
export default function VehicleCard({
  vehicle,
  reason,
  feature = false,
}: {
  vehicle: Vehicle;
  reason?: string;
  feature?: boolean;
}) {
  return (
    <Link href={`/vehicles/${vehicle.id}`} className="group block">
      <div className={`relative overflow-hidden rounded-md bg-surface ${feature ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={vehicle.heroImage}
          alt={vehicle.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {reason && (
          <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-ink backdrop-blur">
            {reason}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="mono-label">{vehicle.type}</p>
          <h3 className="mt-1 font-heading text-h4 font-semibold text-ink">{vehicle.name}</h3>
        </div>
        <div className="text-right">
          <p className="mono-label">From</p>
          <p className="mt-1 font-heading text-lg font-semibold text-ink">{formatPrice(vehicle.startingPrice)}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
        {vehicle.keySpecs.slice(0, 3).map((s) => (
          <span key={s.label} className="text-sm text-text-secondary">
            <span className="font-semibold text-ink">{s.value}</span> {s.label}
          </span>
        ))}
        <span className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-transform group-hover:translate-x-1">
          Explore <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
