'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Search, Navigation } from 'lucide-react';

import { CENTERS } from '@/lib/locations';

export default function LocationsPage() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<string>(CENTERS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CENTERS;
    return CENTERS.filter(
      (c) =>
        c.city.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="pt-14">
      <section className="mx-auto max-w-page px-6 py-12 sm:py-16">
        <p className="mono-label">Find us</p>
        <h1 className="mt-3 font-heading text-h1 font-semibold text-ink">Experience centers &amp; service hubs.</h1>
        <p className="mt-4 max-w-md text-text-secondary">
          Visit a NOMAD experience center to see the lineup in person, or find your nearest service hub.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* List */}
          <div>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by city or state"
                className="w-full rounded-full border border-border bg-surface py-3 pl-11 pr-4 text-sm text-ink outline-none focus:border-ink"
              />
            </div>
            <div className="mt-6 divide-y divide-border border-t border-border">
              {filtered.map((c) => (
                <button
                  key={c.id}
                  onMouseEnter={() => setActive(c.id)}
                  onClick={() => setActive(c.id)}
                  className={`flex w-full items-start justify-between gap-4 py-5 text-left transition-colors ${
                    active === c.id ? '' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-heading font-semibold text-ink">{c.name}</h3>
                      <span className="rounded-full bg-surface px-2 py-0.5 text-xs text-text-secondary">{c.type}</span>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-text-secondary">
                      <MapPin className="h-3.5 w-3.5" /> {c.address}, {c.city}, {c.state}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-text-secondary">
                      <Phone className="h-3.5 w-3.5" /> {c.phone}
                    </p>
                  </div>
                  <Link
                    href="/test-drive"
                    className="shrink-0 rounded-full border border-ink px-4 py-2 text-xs font-semibold text-ink hover:bg-surface"
                  >
                    Book
                  </Link>
                </button>
              ))}
              {filtered.length === 0 && (
                <p className="py-8 text-sm text-text-muted">No locations match “{query}”.</p>
              )}
            </div>
          </div>

          {/* Stylised map panel */}
          <div className="relative min-h-[400px] overflow-hidden rounded-lg bg-pine">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              {(() => {
                const c = CENTERS.find((x) => x.id === active);
                if (!c) return null;
                return (
                  <div className="rounded-lg bg-background/95 p-6 backdrop-blur">
                    <div className="flex items-center gap-2">
                      <Navigation className="h-4 w-4 text-accent" />
                      <p className="mono-label">{c.type}</p>
                    </div>
                    <h3 className="mt-2 font-heading text-h4 font-semibold text-ink">{c.name}</h3>
                    <p className="mt-1 text-sm text-text-secondary">
                      {c.address}, {c.city}, {c.state}
                    </p>
                    <div className="mt-4 flex gap-3">
                      <Link href="/test-drive" className="rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover">
                        Book a test drive
                      </Link>
                      <button className="rounded-full border border-ink px-5 py-2.5 text-xs font-semibold text-ink hover:bg-surface">
                        Get directions
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
            {/* Faux pins */}
            {CENTERS.map((c, i) => (
              <span
                key={c.id}
                className={`absolute h-3 w-3 rounded-full ring-4 transition-all ${
                  active === c.id ? 'bg-accent ring-accent/30 scale-125' : 'bg-white ring-white/20'
                }`}
                style={{ left: `${15 + ((i * 27) % 70)}%`, top: `${20 + ((i * 37) % 55)}%` }}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
