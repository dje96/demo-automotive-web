/**
 * Generate per-colour exterior images for each NOMAD vehicle using Google's
 * Gemini image model ("Nano Banana"), via IMAGE-TO-IMAGE editing.
 *
 * Each vehicle's existing `{model}-side.png` is fed back in as a reference and
 * recoloured. Only the body paint changes — the vehicle's structure, wheels,
 * background, camera angle, lighting and composition are all preserved so the
 * colour swatches on the configurator stay visually consistent.
 *
 * Reads NANOBANANA_API_KEY from .env. Writes PNGs into
 * public/images/vehicles/{model}-{colorId}.png
 *
 * Run: node scripts/generate-color-variants.mjs [onlyModel]
 *   e.g. node scripts/generate-color-variants.mjs ridge
 */
import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';

// ── Load API key from .env ───────────────────────────────────────────────────
function loadEnv() {
  const env = {};
  try {
    const raw = readFileSync(join(process.cwd(), '.env'), 'utf8');
    for (const line of raw.split('\n')) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m) env[m[1]] = m[2];
    }
  } catch {}
  return env;
}
const env = loadEnv();
const API_KEY = env.NANOBANANA_API_KEY || process.env.NANOBANANA_API_KEY || env.GOOGLE_AI_API_KEY;
if (!API_KEY) {
  console.error('No NANOBANANA_API_KEY / GOOGLE_AI_API_KEY found in .env');
  process.exit(1);
}

const MODEL = 'gemini-2.5-flash-image';
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

const OUT_ROOT = join(process.cwd(), 'public/images');

// ── Colour catalogue per vehicle (mirrors src/lib/vehicles.ts) ───────────────
// `paint` describes the finish in natural language for the model; `hex` anchors it.
const VEHICLES = {
  ridge: {
    base: 'vehicles/ridge-side.png',
    colors: [
      { id: 'glacier', paint: 'glacier white', hex: '#E8E6E0', finish: 'clean pearlescent white' },
      { id: 'basalt', paint: 'basalt black', hex: '#1B1B1A', finish: 'deep matte near-black' },
      { id: 'pine', paint: 'deep pine green', hex: '#16231E', finish: 'dark matte forest green' },
      { id: 'ember', paint: 'ember orange', hex: '#E4572E', finish: 'warm burnt orange' },
      { id: 'dune', paint: 'dune sand', hex: '#C8B79A', finish: 'matte tan desert sand' },
    ],
  },
  basin: {
    base: 'vehicles/basin-side.png',
    colors: [
      { id: 'glacier', paint: 'glacier white', hex: '#E8E6E0', finish: 'clean pearlescent white' },
      { id: 'basalt', paint: 'basalt black', hex: '#1B1B1A', finish: 'deep matte near-black' },
      { id: 'pine', paint: 'deep pine green', hex: '#16231E', finish: 'dark matte forest green' },
      { id: 'ember', paint: 'ember orange', hex: '#E4572E', finish: 'warm burnt orange' },
      { id: 'glacierblue', paint: 'glacier blue', hex: '#2E6F8E', finish: 'muted steel teal-blue' },
    ],
  },
  drift: {
    base: 'vehicles/drift-side.png',
    colors: [
      { id: 'glacier', paint: 'glacier white', hex: '#E8E6E0', finish: 'clean pearlescent white' },
      { id: 'basalt', paint: 'basalt black', hex: '#1B1B1A', finish: 'deep matte near-black' },
      { id: 'ember', paint: 'ember orange', hex: '#E4572E', finish: 'warm burnt orange' },
      { id: 'dune', paint: 'dune sand', hex: '#C8B79A', finish: 'matte tan desert sand' },
    ],
  },
};

const INSTRUCTION = (c) =>
  `Repaint the body of this vehicle in ${c.paint} (${c.finish}, approx ${c.hex}). ` +
  'Change ONLY the exterior body paint colour. ' +
  'Keep everything else absolutely identical to the reference image: the exact same vehicle shape, ' +
  'proportions, body panels, doors, lights, glass, wheels and tyres, ride height and stance, ' +
  'the same camera angle and framing, the same background scene, and the same lighting and shadows. ' +
  'Do not redesign or restyle the vehicle. Do not add or remove any features. ' +
  'Photorealistic result, consistent with the original photograph. ' +
  'No visible logos, badges, brand names or text anywhere.';

function loadImagePart(relPath) {
  const buf = readFileSync(join(OUT_ROOT, relPath));
  return { inlineData: { mimeType: 'image/png', data: buf.toString('base64') } };
}

async function generate(basePart, color, dest) {
  const body = {
    contents: [{ parts: [{ text: INSTRUCTION(color) }, basePart] }],
    generationConfig: { responseModalities: ['IMAGE'] },
  };
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`HTTP ${res.status}: ${txt.slice(0, 300)}`);
  }
  const data = await res.json();
  const parts = data?.candidates?.[0]?.content?.parts ?? [];
  const imgPart = parts.find((p) => p.inlineData?.data);
  if (!imgPart) {
    throw new Error('No image in response: ' + JSON.stringify(data).slice(0, 300));
  }
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, Buffer.from(imgPart.inlineData.data, 'base64'));
}

const onlyModel = process.argv[2];
const force = process.argv.includes('--force');

let ok = 0;
let total = 0;
for (const [model, def] of Object.entries(VEHICLES)) {
  if (onlyModel && onlyModel !== '--force' && model !== onlyModel) continue;
  const basePart = loadImagePart(def.base);
  for (const color of def.colors) {
    total++;
    const file = `vehicles/${model}-${color.id}.png`;
    const dest = join(OUT_ROOT, file);
    if (existsSync(dest) && !force) {
      console.log(`  skip (exists): ${file}`);
      ok++;
      continue;
    }
    try {
      process.stdout.write(`  generating ${file} (${color.paint}) ... `);
      await generate(basePart, color, dest);
      console.log('done');
      ok++;
    } catch (e) {
      console.log('FAILED');
      console.error('    ' + e.message);
    }
  }
}
console.log(`\n${ok}/${total} colour variants ready in ${OUT_ROOT}/vehicles`);
