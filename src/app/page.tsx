import Link from 'next/link';
import { ArrowRight, Zap, Mountain, Battery } from 'lucide-react';

import { vehicles } from '@/lib/vehicles';
import { formatPrice } from '@/lib/utils';
import PersonalizedRail from '@/components/PersonalizedRail';

export default function Home() {
  const ridge = vehicles[0];

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[100svh] min-h-[600px] items-end overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/heroes/home-hero.png"
          alt="A NOMAD electric truck on a mountain road at golden hour"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
        <div className="relative mx-auto w-full max-w-page px-6 pb-16 sm:pb-24">
          <p className="mono-label !text-white/80">The Ridge · Now reservable</p>
          <h1 className="mt-4 max-w-4xl font-heading text-display font-semibold text-white">
            Built for the wild.
          </h1>
          <p className="mt-6 max-w-md text-body-lg text-white/85">
            Electric adventure vehicles engineered to go further off the grid — and back again.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={`/vehicles/${ridge.id}`}
              className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Explore The Ridge
            </Link>
            <Link
              href="/test-drive"
              className="rounded-full border border-white/70 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              Book a test drive
            </Link>
          </div>
        </div>
      </section>

      {/* Stat band */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-page grid-cols-2 gap-px md:grid-cols-4">
          {[
            { v: '410', u: 'miles of range', l: 'EPA estimated' },
            { v: '3.0s', u: '0–60 mph', l: 'Quad-motor' },
            { v: '11,000', u: 'lb towing', l: 'Best in class' },
            { v: '41 min', u: '10–80% charge', l: '300 kW peak' },
          ].map((s) => (
            <div key={s.u} className="bg-surface px-6 py-10">
              <p className="mono-label">{s.l}</p>
              <p className="mt-3 font-heading text-h2 font-semibold text-ink">{s.v}</p>
              <p className="mt-1 text-sm text-text-secondary">{s.u}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature vehicle — asymmetric split */}
      <section className="mx-auto max-w-page px-6 py-section">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative overflow-hidden rounded-lg bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ridge.sideImage}
              alt={ridge.name}
              className="aspect-[16/10] h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="mono-label">{ridge.type}</p>
            <h2 className="mt-3 font-heading text-h2 font-semibold text-ink">{ridge.tagline}</h2>
            <p className="mt-4 text-text-secondary">{ridge.description[0]}</p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              {ridge.keySpecs.map((s) => (
                <div key={s.label}>
                  <p className="font-heading text-h4 font-semibold text-ink">{s.value}</p>
                  <p className="mono-label mt-1">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href={`/build/${ridge.id}`}
                className="rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-pine"
              >
                Build &amp; Price — from {formatPrice(ridge.startingPrice)}
              </Link>
              <Link
                href={`/vehicles/${ridge.id}`}
                className="inline-flex items-center gap-1 text-sm font-semibold text-ink underline underline-offset-4 hover:text-accent"
              >
                Full specs <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized lineup (Signals story) */}
      <div className="bg-surface/40">
        <PersonalizedRail />
      </div>

      {/* Capability band */}
      <section className="relative overflow-hidden bg-pine text-text-inverse">
        <div className="mx-auto max-w-page px-6 py-section">
          <div className="max-w-2xl">
            <p className="mono-label !text-white/50">Engineered to roam</p>
            <h2 className="mt-3 font-heading text-h2 font-semibold">
              Everything you need to leave the map behind.
            </h2>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              { icon: Mountain, t: 'Trail-rated', d: 'Up to 15 inches of ground clearance, adaptive air suspension, and a quad-motor torque-vectoring drivetrain.' },
              { icon: Battery, t: 'Range that lasts', d: 'Up to 410 miles on a charge, with a heat-pump thermal system tuned for cold mornings and high passes.' },
              { icon: Zap, t: 'Charge anywhere', d: '300 kW peak charging plus vehicle-to-home power to keep the lights on, on or off the grid.' },
            ].map((f) => (
              <div key={f.t}>
                <f.icon className="h-7 w-7 text-highlight" />
                <h3 className="mt-4 font-heading text-h4 font-semibold">{f.t}</h3>
                <p className="mt-2 text-sm text-white/70">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-page px-6 py-section text-center">
        <h2 className="mx-auto max-w-2xl font-heading text-h1 font-semibold text-ink">
          Your next adventure is electric.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-text-secondary">
          Reserve yours today, or book a test drive at a NOMAD experience center near you.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/test-drive"
            className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Book a test drive
          </Link>
          <Link
            href="/locations"
            className="rounded-full border border-ink px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-surface"
          >
            Find a location
          </Link>
        </div>
      </section>
    </>
  );
}
