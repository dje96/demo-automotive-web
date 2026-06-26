/**
 * Generate AI imagery for the NOMAD demo using Google's Gemini image model ("Nano Banana").
 * Reads NANOBANANA_API_KEY from .env. Writes PNGs into public/images/{heroes,vehicles}.
 *
 * Run: node scripts/generate-images.mjs [onlyFilename]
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

const STYLE =
  'Photorealistic cinematic automotive photography of a fictional premium ELECTRIC ADVENTURE vehicle brand. ' +
  'Rugged-premium design language: clean surfaces, matte finishes, distinctive vertical LED light bars, raised off-road stance, roof rails. ' +
  'Original design — NOT any real manufacturer. Absolutely NO visible logos, badges, brand names, or text anywhere. ' +
  'Natural golden-hour light, shallow depth of field, high detail, warm earthy palette. ';

const IMAGES = [
  { file: 'heroes/home-hero.png', prompt: 'Wide 16:9 cinematic shot of a silver electric adventure pickup truck driving a winding mountain pass at golden hour, pine forest and distant snow peaks, dramatic sky.' },
  { file: 'heroes/ridge-hero.png', prompt: 'Front three-quarter hero shot of a rugged matte-green electric pickup truck parked on a rocky alpine ridge, dramatic mountain backdrop, golden hour, wide landscape composition.' },
  { file: 'heroes/basin-hero.png', prompt: 'Front three-quarter hero shot of a large matte-white electric adventure SUV beside a still alpine lake surrounded by evergreen forest, mist, golden hour, wide landscape.' },
  { file: 'heroes/drift-hero.png', prompt: 'Front three-quarter hero shot of a compact ember-orange electric crossover on a coastal cliff highway at sunset, ocean behind, wide cinematic landscape.' },
  { file: 'vehicles/ridge-side.png', prompt: 'Side profile of a matte sand-coloured electric pickup truck at a desert campsite at dusk, rooftop tent folded, warm campfire glow, wide composition.' },
  { file: 'vehicles/ridge-interior.png', prompt: 'Interior of a minimalist premium electric truck cabin: large central touchscreen, light ash wood trim, woven wool seats, panoramic glass roof, clean uncluttered dashboard, soft daylight.' },
  { file: 'vehicles/basin-side.png', prompt: 'Side profile of a matte deep-green three-row electric adventure SUV parked lakeside with kayaks on the roof rack, forest reflection, soft morning light, wide composition.' },
  { file: 'vehicles/basin-interior.png', prompt: 'Interior of a spacious three-row electric SUV cabin: forest-green leather seats, light wood accents, large landscape touchscreen, panoramic roof, bright airy daylight.' },
  { file: 'vehicles/drift-side.png', prompt: 'Side profile of a glacier-white compact electric crossover on a winding canyon road at golden hour, sport wheels, dynamic stance, wide composition.' },
  { file: 'vehicles/drift-interior.png', prompt: 'Interior of a modern compact electric crossover cabin: slate-grey seats, minimalist dashboard with floating touchscreen, ambient lighting, clean Scandinavian feel, daylight.' },
];

const OUT_ROOT = join(process.cwd(), 'public/images');

async function generate(img) {
  const body = {
    contents: [{ parts: [{ text: STYLE + img.prompt }] }],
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
  const buf = Buffer.from(imgPart.inlineData.data, 'base64');
  const dest = join(OUT_ROOT, img.file);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, buf);
  return dest;
}

const only = process.argv[2];
const queue = only ? IMAGES.filter((i) => i.file.includes(only)) : IMAGES;

let ok = 0;
for (const img of queue) {
  const dest = join(OUT_ROOT, img.file);
  if (existsSync(dest) && !only) {
    console.log(`  skip (exists): ${img.file}`);
    ok++;
    continue;
  }
  try {
    process.stdout.write(`  generating ${img.file} ... `);
    await generate(img);
    console.log('done');
    ok++;
  } catch (e) {
    console.log('FAILED');
    console.error('    ' + e.message);
  }
}
console.log(`\n${ok}/${queue.length} images ready in ${OUT_ROOT}`);
