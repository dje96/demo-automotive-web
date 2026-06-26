# Snowplow Signals — Automotive Demo Proposal (NOMAD)

## Context

`demo-automotive-web` (brand: **NOMAD**, three EVs — The Ridge / The Basin / The Drift)
already has the *scaffolding* for Snowplow Signals but none of the real wiring:

- `src/app/api/signals/route.ts` queries a **placeholder** service
  (`demo-automotive-placeholder`) keyed on `domain_sessionid`.
- `src/lib/personalization.ts` **fakes** personalization in `localStorage`
  (its own comment: *"those arrive in Phase 4/5"*).
- `SignalsInspector`, the `isSignalsEnabled()` consent toggle, the consent manager,
  and full Snowplow tracking (`@snowplow/browser-tracker` + `SignalsPlugin`) are all
  live already.

This proposal defines **Phase 4/5**: the real Signals attribute groups, services,
interventions, and the personalization those feed — modelled directly on the reference
implementation in `demo-media-publishing-web` and its `signals-implementation-guide.md`.

**This document is a proposal only. No application code is to be written from it yet.**

### Decisions already taken (from clarifying questions)
- **Portal identity:** *merged* — `user_id` when signed in, fall back to
  `domain_sessionid` when anonymous (mirrors the reference `saas` app).
- **Batch scenario:** *Existing owner, upgrade-ready* — the externally-imported batch
  attribute represents a known NOMAD owner whose CRM/warehouse profile makes them a
  strong upgrade candidate.

---

## Naming conventions (must match Console ↔ code)

Following the guide's `demo_{industry}` convention:

| Resource | Name |
|---|---|
| App ID (already set) | `demo-automotive-web` |
| Signals service | `demo_automotive` |
| Stream attribute group (session) | `demo_automotive_session` (key `domain_sessionid`) |
| Stream attribute group (identity) | `demo_automotive_user` (key `user_id`) |
| **Batch** attribute group (identity) | `demo_automotive_owner_profile` (key `user_id`) |
| Intervention (primary) | `demo_automotive_test_drive_nudge` |
| Intervention (optional 2nd) | `demo_automotive_upgrade_nudge` |

A **single service** `demo_automotive` exposes all groups; the API route queries it with
different `attribute_key`s (exactly as the reference `saas` route does).

---

## Use Case 1 — Intervention: "Book a demo drive" nudge (PUSH)

**Story:** A visitor shows strong purchase intent — repeatedly views a vehicle, opens the
configurator, racks up dwell time — but hasn't started a test-drive booking. Signals fires
`demo_automotive_test_drive_nudge`; the browser shows a modal pre-filled with the vehicle
they were just looking at, deep-linking into `/test-drive`.

**Attribute group:** `demo_automotive_session` (key `domain_sessionid`)

| Attribute | Type | Derived from |
|---|---|---|
| `vehicle_view_count` | counter | `vehicle_view` events |
| `unique_vehicles_viewed` | list (set of `vehicle_id`) | `vehicle_view` |
| `last_vehicle_viewed` | last value | `vehicle_view` |
| `configurator_step_count` | counter | `configuration_step` events (`/build/[model]`) |
| `page_pings` | counter | activity tracking heartbeats (already on) |
| `test_drive_started` | last value (bool) | `test_drive_step` event |

**Threshold (proposed):**
`unique_vehicles_viewed ≥ 1` **AND** `configurator_step_count ≥ 1` **AND**
`page_pings ≥ 6` **AND** `test_drive_started` is false → fire.

**Dual-path (demo reliability):** client mirrors the threshold in
`isEligibleForTestDriveNudge(attrs)` and polls every ~5s, so the modal still appears on
stage if the live push lags. Keep client thresholds in sync with the Console recipe (note
this in `CLAUDE.md`).

**UI:** new `TestDriveNudge` modal (full-screen overlay, follows reference
`fintech/risk-intervention-popup.tsx` shape). Handler key **must equal**
`demo_automotive_test_drive_nudge`; writes `sessionStorage` + dispatches
`testDriveNudgeTriggered`; CTA pre-selects `last_vehicle_viewed` in the test-drive funnel.
Track `view` / `accept` / `dismiss` so the nudge's own effectiveness is measurable.

---

## Use Case 2 — Personalization from browsing behaviour (PULL)

**Story:** Replace the faked `localStorage` logic in `personalization.ts` with **real
Signals attributes**. The homepage rail reorders by body-type affinity; the configurator
and vehicle cards default to the visitor's **most-viewed exterior colour**.

**Attribute group:** `demo_automotive_session` (extends the group above)

| Attribute | Type | Powers |
|---|---|---|
| `vehicle_view_counts_by_model` | map (`vehicle_id` → count) | Rail ordering |
| `body_type_affinity` | map (`truck`/`suv`/`crossover` → count) | Rail ordering + reasons |
| `color_view_counts` | map (`color_id` → count) | **Most-viewed colour** |
| `last_color_viewed` | last value | Configurator default swatch |
| `max_config_price` | max | Price-band framing / financing default |

**New tracking required** (feeds the colour attributes — does not exist yet):
- `vehicle_view` event with a **vehicle entity** (`vehicle_id`, `name`, `body_type`,
  `starting_price`) — fired on `/vehicles/[model]`.
- `configuration_step` / `config_option_selected` event capturing `option_type` (esp.
  `color`) and `value` — fired from `Configurator.tsx`; this is what makes
  "most-viewed colour" computable.

**Personalization surfaces:**
- `PersonalizedRail.tsx` → order from `vehicle_view_counts_by_model` / `body_type_affinity`
  instead of `localStorage`; reasons ("Because you keep coming back to the Ridge").
- `Configurator.tsx` → default exterior colour to `last_color_viewed` / top
  `color_view_counts` (e.g. visitor keeps choosing **Ember Orange** → configurator opens on
  Ember). Optional: vehicle hero/card swatch reflects the affinity colour.
- **Fallback discipline:** when Signals is off, no session id, or no attributes →
  default lineup + default colour (keep the existing graceful-degradation behaviour).

---

## Use Case 3 — Personalized account portal (PULL, identity + batch merged)

**Story:** A signed-in **existing owner** lands in a new `/account` portal. Signals merges
three sources keyed two ways:
1. **Live session/identity** (`demo_automotive_session` / `demo_automotive_user`) — what
   they're browsing *right now*.
2. **Batch owner profile** (`demo_automotive_owner_profile`) — historic CRM/warehouse data
   imported via an external batch attribute source.

The portal greets the owner by name, shows their current vehicle + estimated trade-in,
and recommends a tailored upgrade (pre-configured in their historic preferred colour, at
their preferred dealer).

**Batch attribute group:** `demo_automotive_owner_profile` (key `user_id`, **batch source**)

| Attribute | Example value |
|---|---|
| `owner_status` | `owner` |
| `current_vehicle` | `drift` |
| `current_vehicle_year` | `2024` |
| `ownership_months` | `26` |
| `odometer_miles` | `38000` |
| `loyalty_tier` | `Summit` |
| `preferred_dealer` | `Denver` |
| `preferred_color` | `pine` |
| `estimated_trade_in_value` | `41500` |
| `recommended_upgrade` | `basin` |
| `lifetime_value` | `61200` |

**How the batch attribute is sourced (two layers, so the demo always works):**
- *Production framing:* a real Signals **batch attribute group** computed from a warehouse
  table (`owner_profiles`) keyed on `user_id`, refreshed on a schedule.
- *Demo seed:* a local mock "warehouse" `src/lib/owner-profiles.ts` keyed by email,
  returned by the API route as `batch_attributes` (exactly the reference `saas`
  `toBatch(account)` pattern). Lets the portal render even before the batch source is live.

**API route extension** (`src/app/api/signals/route.ts`) — adopt the `saas` shape:
fetch `user_id` attributes (richer) and `domain_sessionid` attributes (fallback), merge,
attach `batch_attributes`, and return a `meta` block (`attribute_key`, `recognized`,
`signals_configured`, `synced_at`) to drive the inspector's "synced Ns ago" badge.

**Portal modules personalized:**
- **Welcome hero:** "Welcome back, {name}. Your Drift has {odometer} miles on it."
- **Trade-in / upgrade module:** `estimated_trade_in_value` + `recommended_upgrade`
  (Basin) pre-configured in `preferred_color` (Deep Pine).
- **Preferred dealer** pre-selected in test-drive/service CTAs (`preferred_dealer`).
- **Loyalty tier** badge + perks.
- **Live blend:** if the live session shows they've been eyeing the Ridge, the portal
  reconciles batch reco vs current interest — the headline "live + batch + identity" story.

**New work:** build the `/account` route + portal components (does not exist today; the
current `UserProvider` is email-only login with no portal). Optional second intervention
`demo_automotive_upgrade_nudge` can surface the upgrade offer to recognised owners.

---

## Attribute groups & services — summary

```
service: demo_automotive
├── demo_automotive_session        (stream, key=domain_sessionid)  → UC1, UC2
├── demo_automotive_user           (stream, key=user_id)           → UC3 live identity
└── demo_automotive_owner_profile  (batch,  key=user_id)           → UC3 historic profile

interventions
├── demo_automotive_test_drive_nudge   (session thresholds)        → UC1
└── demo_automotive_upgrade_nudge       (recognised owner)  [optional] → UC3
```

---

## Implementation roadmap (for a later, separate build — NOT part of this proposal)

1. **Console-side (Signals skill / MCP):** create the three attribute groups, the
   `demo_automotive` service, and the intervention(s) with documented thresholds.
2. **Tracking:** add `vehicle_view` (+ vehicle entity) and `configuration_step` /
   `config_option_selected` events; confirm test-drive funnel emits step events.
3. **PULL:** rewrite `personalization.ts` to read real attributes via `/api/signals`
   (keep the fallback path); wire `PersonalizedRail` + `Configurator` colour default.
4. **PUSH:** add intervention handlers in `snowplow-config.ts`
   (`addInterventionHandlers` + `subscribeToInterventions`), `sessionStorage`/CustomEvent
   contract, `has*`/`clear*` helpers, dual-path eligibility, and the `TestDriveNudge` modal.
5. **Portal:** extend the API route (identity + session + batch + `meta`); add
   `src/lib/owner-profiles.ts` mock warehouse; build `/account` portal modules.
6. **Inspector:** configure `SignalsInspector` attribute rows + intervention criteria.

### Files referenced
- Reference: `demo-media-publishing-web/signals-implementation-guide.md`,
  `src/lib/recommendations.ts`, `src/lib/snowplow-config.ts`, `app/api/signals/route.ts`.
- Automotive (to change later): `src/app/api/signals/route.ts`,
  `src/lib/personalization.ts`, `src/lib/snowplow-config.ts`,
  `src/components/PersonalizedRail.tsx`, `src/components/Configurator.tsx`,
  `src/components/SignalsInspector.tsx`, `src/lib/vehicles.ts` (data model),
  `src/contexts/user-context.tsx` (identity).
