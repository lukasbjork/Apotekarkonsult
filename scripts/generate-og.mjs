/**
 * Genererar og-bilden (1200×630) i profilfärgerna.
 * Körs med: npm run og  →  skriver public/og/og-default.png
 */
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const COLORS = {
  benvit: '#faf7f1',
  flaska: '#1b4d3e',
  flaskaMork: '#0f3428',
  salva: '#eaf1ea',
  blad: '#b9cfc0',
  barnsten: '#b07d2e',
  skiffer: '#4d616b',
};

function hexPoints(cx, cy, r, w) {
  return [
    [cx, cy - r],
    [cx + w, cy - r / 2],
    [cx + w, cy + r / 2],
    [cx, cy + r],
    [cx - w, cy + r / 2],
    [cx - w, cy - r / 2],
  ]
    .map(([x, y]) => `${x},${y}`)
    .join(' ');
}

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="${COLORS.benvit}"/>

  <!-- Stor bakgrundshexagon till höger -->
  <polygon points="${hexPoints(985, 315, 250, 216)}" fill="${COLORS.salva}"/>
  <polygon points="${hexPoints(985, 315, 250, 216)}" fill="none" stroke="${COLORS.blad}" stroke-width="3"/>

  <!-- Molekylkedja -->
  <g stroke="${COLORS.flaska}" stroke-width="4" fill="none" stroke-linejoin="round">
    <polygon points="${hexPoints(880, 220, 52, 45)}"/>
    <polygon points="${hexPoints(1010, 320, 52, 45)}"/>
    <polygon points="${hexPoints(920, 435, 52, 45)}"/>
    <line x1="925" y1="245" x2="965" y2="295"/>
    <line x1="985" y1="365" x2="950" y2="400"/>
  </g>
  <circle cx="880" cy="220" r="9" fill="${COLORS.barnsten}"/>
  <circle cx="1010" cy="320" r="9" fill="${COLORS.barnsten}"/>
  <circle cx="920" cy="435" r="9" fill="${COLORS.barnsten}"/>

  <!-- Litet hexagonmärke med blad -->
  <g transform="translate(84,84)">
    <polygon points="${hexPoints(30, 32, 30, 26)}" fill="${COLORS.salva}" stroke="${COLORS.flaska}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M30 18c8.5 4.8 10.2 15 0 26.2C19.8 33 21.5 22.8 30 18Z" fill="${COLORS.flaska}"/>
  </g>

  <!-- Text -->
  <text x="84" y="295" font-family="Georgia, 'Times New Roman', serif" font-size="84" font-weight="700" fill="${COLORS.flaskaMork}">Apotekar</text>
  <text x="84" y="385" font-family="Georgia, 'Times New Roman', serif" font-size="84" font-weight="700" fill="${COLORS.flaska}">Konsult</text>
  <text x="84" y="448" font-family="'Segoe UI', Arial, sans-serif" font-size="30" fill="${COLORS.skiffer}">Legitimerad apotekare på konsultbasis</text>

  <!-- Tjänstepiller -->
  <g font-family="'Segoe UI', Arial, sans-serif" font-size="22" font-weight="600">
    <rect x="84" y="486" rx="22" width="176" height="44" fill="#ffffff" stroke="${COLORS.blad}"/>
    <text x="108" y="515" fill="${COLORS.flaska}">Bemanning</text>
    <rect x="276" y="486" rx="22" width="86" height="44" fill="#ffffff" stroke="${COLORS.blad}"/>
    <text x="300" y="515" fill="${COLORS.flaska}">LMA</text>
    <rect x="378" y="486" rx="22" width="290" height="44" fill="#ffffff" stroke="${COLORS.blad}"/>
    <text x="402" y="515" fill="${COLORS.flaska}">Läkemedelsgenomgångar</text>
    <rect x="684" y="486" rx="22" width="150" height="44" fill="#ffffff" stroke="${COLORS.blad}"/>
    <text x="708" y="515" fill="${COLORS.flaska}">Utbildning</text>
  </g>
</svg>
`;

await mkdir('public/og', { recursive: true });
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile('public/og/og-default.png');
console.log('✓ public/og/og-default.png (1200×630) genererad');
