/**
 * Regenerate full-bleed HERO images at high resolution (2816×1536, 16:9) using Imagen 4.
 * These are the images shown fullscreen/large; the side & interior shots stay at the
 * standard size since they render in small containers.
 *
 * Run: node scripts/generate-heroes.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';

const env = {};
for (const l of readFileSync(join(process.cwd(), '.env'), 'utf8').split('\n')) {
  const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (m) env[m[1]] = m[2];
}
const KEY = env.NANOBANANA_API_KEY || env.GOOGLE_AI_API_KEY;
if (!KEY) { console.error('No API key in .env'); process.exit(1); }

const MODEL = 'imagen-4.0-generate-001';
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:predict?key=${KEY}`;

const STYLE =
  'Photorealistic cinematic automotive photography of a fictional premium ELECTRIC ADVENTURE vehicle brand. ' +
  'Rugged-premium design language: clean surfaces, matte finishes, distinctive vertical LED light bars, raised off-road stance, roof rails. ' +
  'Original design — NOT any real manufacturer. Absolutely NO visible logos, badges, brand names, or text anywhere. ' +
  'Natural golden-hour light, shallow depth of field, high detail, warm earthy palette. ';

const HEROES = [
  { file: 'heroes/home-hero.png', prompt: 'Wide cinematic shot of a silver electric adventure pickup truck driving a winding mountain pass at golden hour, pine forest and distant snow peaks, dramatic sky, full landscape composition.' },
  { file: 'heroes/ridge-hero.png', prompt: 'Front three-quarter hero shot of a rugged matte-green electric pickup truck parked on a rocky alpine ridge, dramatic mountain backdrop, golden hour, wide landscape composition.' },
  { file: 'heroes/basin-hero.png', prompt: 'Front three-quarter hero shot of a large matte-white electric adventure SUV beside a still alpine lake surrounded by evergreen forest, mist, golden hour, wide landscape composition.' },
  { file: 'heroes/drift-hero.png', prompt: 'Front three-quarter hero shot of a compact ember-orange electric crossover on a coastal cliff highway at sunset, ocean behind, wide cinematic landscape composition.' },
];

const OUT_ROOT = join(process.cwd(), 'public/images');

async function generate(h) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      instances: [{ prompt: STYLE + h.prompt }],
      parameters: { sampleCount: 1, aspectRatio: '16:9', sampleImageSize: '2K' },
    }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const d = await res.json();
  const pred = d?.predictions?.[0];
  const b64 = pred?.bytesBase64Encoded || pred?.image?.bytesBase64Encoded;
  if (!b64) throw new Error('No image: ' + JSON.stringify(d).slice(0, 200));
  const buf = Buffer.from(b64, 'base64');
  const dest = join(OUT_ROOT, h.file);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, buf);
  const w = buf.readUInt32BE(16), ht = buf.readUInt32BE(20);
  return `${w}x${ht} ${(buf.length / 1024).toFixed(0)}KB`;
}

let ok = 0;
for (const h of HEROES) {
  try {
    process.stdout.write(`  ${h.file} ... `);
    const info = await generate(h);
    console.log(info);
    ok++;
  } catch (e) {
    console.log('FAILED\n    ' + e.message);
  }
}
console.log(`\n${ok}/${HEROES.length} hero images regenerated at high resolution.`);
