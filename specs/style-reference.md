# NOMAD — Style Reference

Electric adventure vehicles. Visual system derived from **rivian.com** (extracted live via Playwright), re-pitched for the original NOMAD brand.

**The feel:** rugged-premium, photography-forward, confident. Warm-neutral monochrome canvas, oversized tight display type, near-borderless layouts that breathe, and one decisive signature accent. Restrained — color comes from the imagery, not the chrome.

---

## Colours

| Token | Hex | Used for |
|---|---|---|
| `primary` / `ink` | `#151512` | Primary text, ink buttons, wordmark |
| `secondary` / `dark` | `#16231E` | Deep pine — dark sections, footer, hero scrims |
| `dark-alt` | `#1F2A24` | Raised elements on dark sections |
| `accent` | `#E4572E` | **Ember orange** — signature. Highest-intent CTAs, active states, key highlights |
| `highlight` | `#F2A33C` | Warm amber — secondary highlights, hover/glow, badges |
| `background` | `#FFFFFF` | Page background |
| `surface` | `#F4F3EF` | Warm off-white sections / cards |
| `surface-alt` | `#EBE9E3` | Slightly deeper warm neutral |
| `border` | `#E2E0DA` | Hairline borders (used sparingly) |
| `text.secondary` | `#6F6E68` | Muted body / captions |
| `text.muted` | `#9A988F` | De-emphasised meta |
| `text.inverse` | `#FAFAF7` | Text on dark / photography |

Status: success `#3E7C4F` · warning `#F2A33C` · error `#C0402B` · info `#2E6F8E`.

> **Differentiation note:** Rivian's signature is yellow; NOMAD uses **ember orange + deep pine** to stay clearly distinct while keeping the warm, adventurous, rugged-premium DNA.

---

## Typography

Rivian's proprietary **Adventure** typeface is substituted with **Hanken Grotesk** (clean premium grotesque, full weight range, excellent tight display tracking). **Space Mono** stands in for **Adventure Mono** on technical spec labels.

| Role | Font | Notes |
|---|---|---|
| Headings + body | **Hanken Grotesk** | Weights 300–700; headings at 600 |
| Technical labels / specs | **Space Mono** | Uppercase, tracked `+0.08em` — for range, 0–60, kWh, prices |

**Scale** (clamp = fluid):

| Token | Size | Leading / tracking |
|---|---|---|
| `display` | `clamp(3.5 → 7.5rem)` | 0.96 / −0.03em |
| `h1` | `clamp(2.75 → 4.5rem)` | 1.0 / −0.025em |
| `h2` | `clamp(2 → 3.5rem)` | 1.05 / −0.02em |
| `h3` | `clamp(1.5 → 2.25rem)` | 1.1 / −0.015em |
| `body` | `1rem` (lg `1.125rem`) | 1.5 / −0.01em |
| `label` | `0.75rem` | mono, +0.08em, uppercase |

Display type is huge and tight — leans on the same oversized, negative-tracked headline treatment Rivian uses.

---

## Spacing & shape

- **Scale:** xs `.5` · sm `.75` · md `1.25` · lg `2` · xl `3.5` · 2xl `5rem` · **section `7rem`**
- **Widths:** content `1200px`, page `1440px`; heroes and feature bands are **full-bleed**
- **Radius:** sm `4px` · md `12px` · lg `20px` · xl `40px` · **full** (pill buttons). Content imagery is mostly square-cornered or a soft 12px.
- **Shadows:** very restrained — `sm`/`md`/`lg` warm-tinted; structure comes from whitespace, not boxes.

---

## Component patterns

- **Nav** — Sticky, transparent over the hero → solid white on scroll with a hairline border. Wordmark left, links center-right, one filled pill CTA (Reserve / Demo drive) right.
- **Hero** — Full-bleed, full-height adventure photography. Oversized display headline overlaid bottom-left in inverse text, optional dark gradient scrim, one or two pill CTAs.
- **Vehicle cards** — Border-less and shadow-less; image on top, name + price + key spec below in a tight column with mono spec labels. Vary image scale — avoid uniform identical-box grids.
- **Buttons** — Pills. Primary: ink fill / inverse text, or **ember** fill for highest-intent actions. Secondary: outlined pill. Text: persistent-underline ink link.
- **Layout** — Asymmetric, editorial. Full-bleed photo bands alternate with constrained 1200px content. 12-col, 2rem gap, single column under 768px.
- **Footer** — Deep pine background, inverse text, multi-column links, large wordmark, mono legal microcopy.

---

## Reference screenshots

- `screenshots/rivian-viewport.png` — hero + nav + CTA + consent gate
- `screenshots/rivian-full.png` — full homepage
- `screenshots/extraction.json` — raw extracted computed styles & CSS variables

*Inferred vs. measured:* colours, type scale, tracking, radii and the nav/button/hero patterns are **measured** from Rivian's live CSS. The NOMAD accent palette (ember/pine), the Hanken Grotesk + Space Mono substitution, and spacing scale are **design decisions** in the Rivian spirit, not lifted values.
