import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

import { vehicles, getVehicle } from '@/lib/vehicles';
import VehicleDetail from '@/components/VehicleDetail';

export function generateStaticParams() {
  return vehicles.map((v) => ({ model: v.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ model: string }>;
}): Promise<Metadata> {
  const { model } = await params;
  const vehicle = getVehicle(model);
  if (!vehicle) return { title: 'Vehicle not found — NOMAD' };
  return {
    title: `${vehicle.name} — NOMAD`,
    description: vehicle.description[0],
  };
}

export default async function VehiclePage({
  params,
}: {
  params: Promise<{ model: string }>;
}) {
  const { model } = await params;
  const vehicle = getVehicle(model);
  if (!vehicle) notFound();
  return <VehicleDetail vehicle={vehicle} />;
}
