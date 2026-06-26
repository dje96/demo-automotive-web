import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

import { vehicles, getVehicle } from '@/lib/vehicles';
import Configurator from '@/components/Configurator';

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
  return { title: vehicle ? `Build the ${vehicle.name} — NOMAD` : 'Build & Price — NOMAD' };
}

export default async function BuildPage({
  params,
}: {
  params: Promise<{ model: string }>;
}) {
  const { model } = await params;
  const vehicle = getVehicle(model);
  if (!vehicle) notFound();
  return <Configurator vehicle={vehicle} />;
}
