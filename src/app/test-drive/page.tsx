'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, ChevronLeft } from 'lucide-react';

import { vehicles, type Vehicle } from '@/lib/vehicles';
import { CENTERS, getLocation, type Center } from '@/lib/locations';
import { useUser } from '@/contexts/user-context';
import {
  bookingEntity,
  vehicleEntity,
  locationEntity,
  trackSelectVehicleSpec,
  trackEnterPersonalDetailsSpec,
  trackSelectLocationSpec,
  trackSelectDateTimeSpec,
  trackFinishBookingSpec,
  type BookingInput,
  type BookingStatus,
} from '@/lib/tracking';

const TIMES = ['9:00 AM', '11:30 AM', '1:00 PM', '3:30 PM', '5:00 PM'];

// Funnel order mirrors the Demo Drive tracking plan's `step` enum exactly:
// vehicle > personal_details > location > date_time > finish.
const STEPS = ['Vehicle', 'Your details', 'Location', 'Date & time', 'Confirm'] as const;

function newBookingId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return Math.random().toString(36).slice(2);
}

export default function TestDrivePage() {
  const { user } = useUser();

  // Booking id is generated once when the funnel opens and links every step's events.
  const [bookingId] = useState(newBookingId);
  const [step, setStep] = useState(0);
  const [model, setModel] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState(user?.email ?? '');
  const [locationId, setLocationId] = useState<string | null>(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const chosenVehicle = vehicles.find((v) => v.id === model);
  const chosenCenter = locationId ? getLocation(locationId) : undefined;

  // ─── Entity builders bound to current funnel state ──────────────────────────

  const booking = (status: BookingStatus, override?: Partial<BookingInput>) =>
    bookingEntity({
      id: bookingId,
      vehicleId: model ?? undefined,
      locationId: locationId ?? undefined,
      date: date || undefined,
      time: time || undefined,
      status,
      ...override,
    });

  // ─── Step "view" events (fire once on entering each step) ────────────────────

  const viewedRef = useRef<number | null>(null);
  useEffect(() => {
    if (viewedRef.current === step) return;
    viewedRef.current = step;

    switch (step) {
      case 0:
        trackSelectVehicleSpec({
          step: 'vehicle',
          action: 'view',
          context: chosenVehicle
            ? [booking('started'), vehicleEntity(chosenVehicle)]
            : [booking('started')],
        });
        break;
      case 1:
        if (chosenVehicle) {
          trackEnterPersonalDetailsSpec({
            step: 'personal_details',
            action: 'view',
            context: [booking('in_progress'), vehicleEntity(chosenVehicle)],
          });
        }
        break;
      case 2:
        if (chosenVehicle) {
          trackSelectLocationSpec({
            step: 'location',
            action: 'view',
            context: chosenCenter
              ? [booking('in_progress'), vehicleEntity(chosenVehicle), locationEntity(chosenCenter)]
              : [booking('in_progress'), vehicleEntity(chosenVehicle)],
          });
        }
        break;
      case 3:
        if (chosenVehicle && chosenCenter) {
          trackSelectDateTimeSpec({
            step: 'date_time',
            action: 'view',
            context: [booking('in_progress'), vehicleEntity(chosenVehicle), locationEntity(chosenCenter)],
          });
        }
        break;
      case 4:
        if (chosenVehicle && chosenCenter) {
          trackFinishBookingSpec({
            step: 'finish',
            action: 'view',
            context: [booking('in_progress'), vehicleEntity(chosenVehicle), locationEntity(chosenCenter)],
          });
        }
        break;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  // ─── Selection events ────────────────────────────────────────────────────────

  const selectVehicle = (v: Vehicle) => {
    setModel(v.id);
    trackSelectVehicleSpec({
      step: 'vehicle',
      action: 'selection',
      field: 'vehicle',
      value: v.id,
      context: [booking('started', { vehicleId: v.id }), vehicleEntity(v)],
    });
  };

  const selectLocation = (c: Center) => {
    setLocationId(c.id);
    if (!chosenVehicle) return;
    trackSelectLocationSpec({
      step: 'location',
      action: 'selection',
      field: 'location',
      value: c.id,
      context: [booking('in_progress', { locationId: c.id }), vehicleEntity(chosenVehicle), locationEntity(c)],
    });
  };

  const selectDate = (d: string) => {
    setDate(d);
    if (!chosenVehicle || !chosenCenter) return;
    trackSelectDateTimeSpec({
      step: 'date_time',
      action: 'selection',
      field: 'date',
      value: d,
      context: [booking('in_progress', { date: d }), vehicleEntity(chosenVehicle), locationEntity(chosenCenter)],
    });
  };

  const selectTime = (t: string) => {
    setTime(t);
    if (!chosenVehicle || !chosenCenter) return;
    trackSelectDateTimeSpec({
      step: 'date_time',
      action: 'selection',
      field: 'time',
      value: t,
      context: [booking('in_progress', { time: t }), vehicleEntity(chosenVehicle), locationEntity(chosenCenter)],
    });
  };

  // ─── Navigation events ──────────────────────────────────────────────────────

  const canNext =
    (step === 0 && model) ||
    (step === 1 && name && email) ||
    (step === 2 && locationId) ||
    (step === 3 && date && time) ||
    step === 4;

  const handleContinue = () => {
    if (!canNext) return;
    switch (step) {
      case 0:
        if (chosenVehicle)
          trackSelectVehicleSpec({
            step: 'vehicle',
            action: 'continue',
            context: [booking('started'), vehicleEntity(chosenVehicle)],
          });
        break;
      case 1:
        if (chosenVehicle)
          trackEnterPersonalDetailsSpec({
            step: 'personal_details',
            action: 'continue',
            context: [booking('in_progress'), vehicleEntity(chosenVehicle)],
          });
        break;
      case 2:
        if (chosenVehicle && chosenCenter)
          trackSelectLocationSpec({
            step: 'location',
            action: 'continue',
            context: [booking('in_progress'), vehicleEntity(chosenVehicle), locationEntity(chosenCenter)],
          });
        break;
      case 3:
        if (chosenVehicle && chosenCenter)
          trackSelectDateTimeSpec({
            step: 'date_time',
            action: 'continue',
            context: [booking('in_progress'), vehicleEntity(chosenVehicle), locationEntity(chosenCenter)],
          });
        break;
    }
    setStep((s) => s + 1);
  };

  const handleBack = () => {
    // The 'back' action is only valid for personal_details, location, date_time.
    switch (step) {
      case 1:
        if (chosenVehicle)
          trackEnterPersonalDetailsSpec({
            step: 'personal_details',
            action: 'back',
            context: [booking('in_progress'), vehicleEntity(chosenVehicle)],
          });
        break;
      case 2:
        if (chosenVehicle && chosenCenter)
          trackSelectLocationSpec({
            step: 'location',
            action: 'back',
            context: [booking('in_progress'), vehicleEntity(chosenVehicle), locationEntity(chosenCenter)],
          });
        break;
      case 3:
        if (chosenVehicle && chosenCenter)
          trackSelectDateTimeSpec({
            step: 'date_time',
            action: 'back',
            context: [booking('in_progress'), vehicleEntity(chosenVehicle), locationEntity(chosenCenter)],
          });
        break;
    }
    setStep((s) => s - 1);
  };

  const handleFinish = () => {
    if (chosenVehicle && chosenCenter) {
      trackFinishBookingSpec({
        step: 'finish',
        action: 'finish',
        context: [booking('confirmed'), vehicleEntity(chosenVehicle), locationEntity(chosenCenter)],
      });
    }
    setDone(true);
  };

  // ─── Confirmation screen ──────────────────────────────────────────────────────

  if (done) {
    return (
      <div className="pt-14">
        <section className="mx-auto max-w-content px-6 py-section text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/15">
            <Check className="h-8 w-8 text-success" />
          </div>
          <p className="mono-label mt-8">Reservation confirmed</p>
          <h1 className="mt-3 font-heading text-h1 font-semibold text-ink">You&apos;re booked in.</h1>
          <p className="mx-auto mt-4 max-w-md text-text-secondary">
            We&apos;ll see you for your {chosenVehicle?.name} test drive at{' '}
            {chosenCenter?.name} on {date} at {time}. A confirmation is on its way to{' '}
            {email || 'your inbox'}.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/" className="rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white hover:bg-pine">
              Back home
            </Link>
            <Link
              href="/locations"
              className="rounded-full border border-ink px-7 py-3.5 text-sm font-semibold text-ink hover:bg-surface"
            >
              Find a location
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-14">
      <section className="mx-auto max-w-content px-6 py-12 sm:py-16">
        <p className="mono-label">Book a test drive</p>
        <h1 className="mt-3 font-heading text-h1 font-semibold text-ink">Feel it for yourself.</h1>

        {/* Stepper */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                    i < step ? 'bg-success text-white' : i === step ? 'bg-accent text-white' : 'bg-surface text-text-muted'
                  }`}
                >
                  {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </span>
                <span className={`text-sm ${i === step ? 'font-semibold text-ink' : 'text-text-muted'}`}>{label}</span>
              </div>
              {i < STEPS.length - 1 && <span className="h-px w-8 bg-border" />}
            </div>
          ))}
        </div>

        <div className="mt-12">
          {/* Step 1 — vehicle */}
          {step === 0 && (
            <div className="grid gap-6 sm:grid-cols-3">
              {vehicles.map((v) => (
                <button
                  key={v.id}
                  onClick={() => selectVehicle(v)}
                  className={`overflow-hidden rounded-lg border text-left transition-colors ${
                    model === v.id ? 'border-accent' : 'border-border hover:border-text-muted'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v.heroImage} alt={v.name} className="aspect-[4/3] w-full object-cover" />
                  <div className="p-4">
                    <p className="font-heading font-semibold text-ink">{v.name}</p>
                    <p className="mono-label mt-1">{v.type}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Step 2 — personal details (not tracked: no field/value captured) */}
          {step === 1 && (
            <div className="max-w-md space-y-5">
              <div>
                <label htmlFor="name" className="mono-label">Full name</label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-2 w-full rounded-md border border-border bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-ink"
                />
              </div>
              <div>
                <label htmlFor="email2" className="mono-label">Email</label>
                <input
                  id="email2"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-md border border-border bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-ink"
                />
              </div>
              <p className="text-xs text-text-muted">
                We never attach personal details to analytics events — only the booking, vehicle, and location.
              </p>
            </div>
          )}

          {/* Step 3 — location */}
          {step === 2 && (
            <div>
              <label className="mono-label">Choose a location</label>
              <div className="mt-3 flex flex-wrap gap-2">
                {CENTERS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => selectLocation(c)}
                    className={`rounded-full border px-5 py-2.5 text-sm transition-colors ${
                      locationId === c.id
                        ? 'border-ink bg-ink text-white'
                        : 'border-border text-text-secondary hover:border-text-muted'
                    }`}
                  >
                    {c.name} · {c.city}, {c.state}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4 — date & time */}
          {step === 3 && (
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label htmlFor="date" className="mono-label">Date</label>
                <input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => selectDate(e.target.value)}
                  className="mt-3 w-full rounded-md border border-border bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-ink"
                />
              </div>
              <div>
                <label className="mono-label">Time</label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TIMES.map((t) => (
                    <button
                      key={t}
                      onClick={() => selectTime(t)}
                      className={`rounded-md border px-4 py-2 text-sm transition-colors ${
                        time === t ? 'border-ink bg-ink text-white' : 'border-border text-text-secondary hover:border-text-muted'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 5 — confirm */}
          {step === 4 && (
            <div className="max-w-md space-y-4">
              <p className="text-text-secondary">Review your test drive.</p>
              <div className="space-y-2 rounded-md bg-surface p-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-muted">Vehicle</span>
                  <span className="font-semibold text-ink">{chosenVehicle?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Location</span>
                  <span className="font-semibold text-ink">{chosenCenter?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Date</span>
                  <span className="font-semibold text-ink">{date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Time</span>
                  <span className="font-semibold text-ink">{time}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Nav */}
        <div className="mt-12 flex items-center justify-between">
          {step > 0 ? (
            <button
              onClick={handleBack}
              className="inline-flex items-center gap-1 text-sm font-medium text-text-secondary hover:text-ink"
            >
              <ChevronLeft className="h-4 w-4" /> Back
            </button>
          ) : (
            <span />
          )}
          {step < STEPS.length - 1 ? (
            <button
              onClick={handleContinue}
              disabled={!canNext}
              className="rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Confirm reservation
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
