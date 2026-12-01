// Generates favicons, logo.png and the default Open Graph image from SVG.
// Run: npm run og   (uses sharp, which ships with Astro)
import sharp from 'sharp';
import { mkdir, readFile } from 'node:fs/promises';

const pub = new URL('../public/', import.meta.url);
await mkdir(new URL('og/', pub), { recursive: true });

const icon = await readFile(new URL('favicon.svg', pub));
for (const [file, size] of [['favicon-32.png', 32], ['favicon-192.png', 192], ['apple-touch-icon.png', 180], ['logo.png', 512]]) {
  await sharp(icon, { density: 1200 }).resize(size, size).png().toFile(new URL(file, pub).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
}

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0e0d0c"/><stop offset="1" stop-color="#1c1915"/>
    </linearGradient>
    <linearGradient id="t" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#c9a96e"/><stop offset="1" stop-color="#e6cf9f"/>
    </linearGradient>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9bd88"/><stop offset="1" stop-color="#806036"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1080" cy="80" r="260" fill="#c9a96e" opacity="0.08"/>
  <g transform="translate(80 80)">
    <rect width="64" height="64" rx="18" fill="url(#g)"/>
    <path d="M20 46V18h24M20 32h16" stroke="#0e0d0c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <circle cx="44" cy="44" r="5" fill="#f5f0e8"/>
    <text x="84" y="46" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="800" fill="#f5f0e8">Fidorn</text>
  </g>
  <text x="80" y="300" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="800" fill="#f5f0e8">Financial reports in hours.</text>
  <text x="80" y="385" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="800" fill="url(#t)">Audit-ready every day.</text>
  <text x="80" y="465" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#b8b4ae">AI for finance teams · Reporting · Integration · Audit readiness</text>
  <rect x="80" y="520" width="220" height="56" rx="28" fill="#f5f0e8"/>
  <text x="190" y="556" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" fill="#0e0d0c">fidorn.com</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile(new URL('og/og-default.png', pub).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
console.log('Generated icons and OG image in /public');
