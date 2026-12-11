/**
 * Credits & Elen Neon-Pink Spotlight SVG Card Generator for habNoir
 * Seamless Canvas Match (#0D1117) blending Emerald Forest & Neon Pink accents
 */

const fs = require('fs');
const path = require('path');

const PHOTO_PATH = path.join(__dirname, '..', 'assets', 'elen-neon.jpg');
const OUTPUT_PATH = path.join(__dirname, '..', 'assets', 'credits.svg');

function main() {
  if (!fs.existsSync(PHOTO_PATH)) {
    throw new Error(`Missing portrait image at ${PHOTO_PATH}`);
  }

  const photoBase64 = fs.readFileSync(PHOTO_PATH).toString('base64');
  const dataUri = `data:image/jpeg;base64,${photoBase64}`;

  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 960 350" width="100%" height="350">
  <defs>
    <style>
      text { font-family: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace; }
    </style>

    <!-- Seamless Canvas Match (#0D1117) fading Emerald (left) into Neon Pink Dark Plum (right) -->
    <linearGradient id="credits-bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0d1117" />
      <stop offset="35%" stop-color="#0e1f18" />
      <stop offset="72%" stop-color="#190c17" />
      <stop offset="100%" stop-color="#0d1117" />
    </linearGradient>

    <linearGradient id="credits-border-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#165b38" />
      <stop offset="55%" stop-color="#165b38" />
      <stop offset="78%" stop-color="#9d174d" />
      <stop offset="100%" stop-color="#ff2a85" />
    </linearGradient>

    <linearGradient id="divider-grad" gradientUnits="userSpaceOnUse" x1="618" y1="54" x2="618" y2="292">
      <stop offset="0%" stop-color="#165b38" />
      <stop offset="50%" stop-color="#ec4899" />
      <stop offset="100%" stop-color="#9d174d" />
    </linearGradient>

    <radialGradient id="emerald-ambient" cx="25%" cy="55%" r="45%">
      <stop offset="0%" stop-color="#22c55e" stop-opacity="0.07" />
      <stop offset="100%" stop-color="#0d1117" stop-opacity="0" />
    </radialGradient>

    <radialGradient id="pink-ambient" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ff1e8e" stop-opacity="0.34" />
      <stop offset="55%" stop-color="#ec4899" stop-opacity="0.11" />
      <stop offset="100%" stop-color="#0d1117" stop-opacity="0" />
    </radialGradient>

    <filter id="green-glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>

    <filter id="pink-glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4.5" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>

    <clipPath id="elen-clip">
      <rect x="688" y="60" width="196" height="196" rx="18" />
    </clipPath>
  </defs>

  <!-- Seamless Canvas Background (#0D1117) -->
  <rect width="960" height="350" rx="14" fill="url(#credits-bg-grad)" stroke="url(#credits-border-grad)" stroke-width="1.2" />
  <rect width="960" height="350" rx="14" fill="url(#emerald-ambient)" />
  <rect x="1.5" y="1.5" width="957" height="347" rx="12.5" fill="none" stroke="url(#credits-border-grad)" stroke-width="0.7" stroke-opacity="0.35" />

  <!-- Terminal Window Top Bar -->
  <path d="M 0 14 Q 0 0 14 0 L 946 0 Q 960 0 960 14 L 960 36 L 0 36 Z" fill="#161b22" />
  <line x1="0" y1="36" x2="960" y2="36" stroke="#21262d" stroke-width="1" />

  <!-- Window Dots -->
  <circle cx="24" cy="18" r="5" fill="#15803d" opacity="0.9" />
  <circle cx="40" cy="18" r="5" fill="#22c55e" opacity="0.9" />
  <circle cx="56" cy="18" r="5" fill="#4ade80" opacity="0.9" />

  <!-- Terminal Command Header -->
  <text x="76" y="22" font-size="11" font-weight="600" fill="#a7f3d0">
    habnoir@arch-forest:~$ <tspan fill="#4ade80">cat</tspan> <tspan fill="#86efac">/etc/credits</tspan> <tspan fill="#f472b6">--thanks</tspan>
  </text>

  <!-- Top Right Meta -->
  <text x="935" y="22" text-anchor="end" font-size="10" fill="#86efac">
    <tspan fill="#ff2a85">♥</tspan> SPECIAL THANKS <tspan fill="#f0fdf4" font-weight="bold">// CREDITS</tspan>
  </text>

  <!-- Left Section: Gratitude & Credits List -->
  <text x="28" y="62" font-size="12" font-weight="bold" fill="#4ade80" letter-spacing="1">SPECIAL THANKS &amp; CREDITS</text>
  <text x="28" y="77" font-size="9" fill="#86efac" opacity="0.85">Terima kasih buat semua yang selalu ada di balik project &amp; prosesnya.</text>

  <g transform="translate(28, 92)">
    <!-- 01: Allah SWT -->
    <g transform="translate(0, 0)">
      <rect width="564" height="44" rx="8" fill="#161b22" stroke="#165b38" stroke-width="1" />
      <rect x="0" y="8" width="3" height="28" rx="1.5" fill="#4ade80" />
      <text x="16" y="19" font-size="11" font-weight="bold" fill="#f0fdf4">Allah SWT</text>
      <text x="548" y="19" text-anchor="end" font-size="8.5" fill="#4ade80">[01 // GRATITUDE]</text>
      <text x="16" y="34" font-size="9.5" fill="#a7f3d0" opacity="0.92">Atas segala rahmat, nikmat, dan kelancaran di setiap langkah.</text>
    </g>

    <!-- 02: Orang Tua -->
    <g transform="translate(0, 52)">
      <rect width="564" height="44" rx="8" fill="#161b22" stroke="#165b38" stroke-width="1" />
      <rect x="0" y="8" width="3" height="28" rx="1.5" fill="#22c55e" />
      <text x="16" y="19" font-size="11" font-weight="bold" fill="#f0fdf4">Orang Tua</text>
      <text x="548" y="19" text-anchor="end" font-size="8.5" fill="#4ade80">[02 // FAMILY]</text>
      <text x="16" y="34" font-size="9.5" fill="#a7f3d0" opacity="0.92">Untuk doa, dukungan, dan restu yang tidak pernah putus.</text>
    </g>

    <!-- 03: Teman-teman -->
    <g transform="translate(0, 104)">
      <rect width="564" height="44" rx="8" fill="#161b22" stroke="#165b38" stroke-width="1" />
      <rect x="0" y="8" width="3" height="28" rx="1.5" fill="#16a34a" />
      <text x="16" y="19" font-size="11" font-weight="bold" fill="#f0fdf4">Teman-teman</text>
      <text x="548" y="19" text-anchor="end" font-size="8.5" fill="#86efac">[03 // FRIENDS]</text>
      <text x="16" y="34" font-size="9.5" fill="#a7f3d0" opacity="0.92">Buat support, diskusi teknis, dan kebersamaan selama ngoding.</text>
    </g>

    <!-- 04: Elen (Neon Pink Highlight) -->
    <g transform="translate(0, 156)">
      <rect width="564" height="44" rx="8" fill="#1a1019" stroke="#ff2a85" stroke-width="1.1" />
      <rect x="0" y="8" width="3" height="28" rx="1.5" fill="#ff2a85" />
      <text x="16" y="19" font-size="11" font-weight="bold" fill="#fdf2f8">Elen <tspan fill="#ff2a85">♥</tspan></text>
      <text x="548" y="19" text-anchor="end" font-size="8.5" fill="#f472b6">[04 // SPECIAL ONE]</text>
      <text x="16" y="34" font-size="9.5" fill="#fbcfe8">Cewe gw yang selalu dukung &amp; nemenin di balik layar project ini.</text>
    </g>
  </g>

  <!-- Center Divider -->
  <line x1="618" y1="54" x2="618" y2="292" stroke="url(#divider-grad)" stroke-width="1.2" />
  <circle cx="618" cy="173" r="3.5" fill="#ff2a85" filter="url(#pink-glow)" />

  <!-- Right Section: Elen Neon Pink Portrait Frame -->
  <circle cx="786" cy="158" r="126" fill="url(#pink-ambient)" />

  <!-- Outer Glowing Neon Pink Halo Frame -->
  <rect x="684" y="56" width="204" height="204" rx="20" fill="none" stroke="#ec4899" stroke-width="2.2" stroke-opacity="0.45" filter="url(#pink-glow)" />
  <rect x="684" y="56" width="204" height="204" rx="20" fill="#050507" stroke="#ff2a85" stroke-width="1.6" />

  <!-- Corner HUD Brackets -->
  <path d="M 676 70 L 676 52 Q 676 48 680 48 L 698 48" fill="none" stroke="#f472b6" stroke-width="1.5" stroke-linecap="round" />
  <path d="M 874 48 L 892 48 Q 896 48 896 52 L 896 70" fill="none" stroke="#f472b6" stroke-width="1.5" stroke-linecap="round" />
  <path d="M 676 246 L 676 264 Q 676 268 680 268 L 698 268" fill="none" stroke="#ff2a85" stroke-width="1.5" stroke-linecap="round" />
  <path d="M 874 268 L 892 268 Q 896 268 896 264 L 896 246" fill="none" stroke="#ff2a85" stroke-width="1.5" stroke-linecap="round" />

  <!-- Embedded Elen Portrait -->
  <image x="688" y="60" width="196" height="196" preserveAspectRatio="xMidYMid slice" clip-path="url(#elen-clip)" href="${dataUri}" xlink:href="${dataUri}" />

  <!-- Elen Caption Pill -->
  <g transform="translate(740, 272)">
    <rect width="92" height="24" rx="12" fill="#1b0e17" stroke="#ff2a85" stroke-width="1.1" />
    <circle cx="15" cy="12" r="3.5" fill="#ff2a85" filter="url(#pink-glow)" />
    <text x="55" y="16" text-anchor="middle" font-size="10" font-weight="bold" fill="#fce7f3" letter-spacing="0.8">ELEN <tspan fill="#ff2a85">♥</tspan></text>
  </g>

  <!-- Bottom Footer Bar -->
  <g transform="translate(28, 310)">
    <line x1="0" y1="0" x2="904" y2="0" stroke="#21262d" stroke-width="1" />
    <circle cx="6" cy="19" r="3.5" fill="#4ade80" filter="url(#green-glow)" />
    <text x="18" y="22" font-size="9" fill="#86efac">
      MAINTAIN: <tspan fill="#4ade80" font-weight="bold">TG @habbNoir</tspan> | <tspan fill="#f0fdf4" font-weight="bold">WA 628138174768</tspan>
    </text>
    <text x="904" y="22" text-anchor="end" font-size="9" fill="#86efac">
      <tspan fill="#ff2a85">♥</tspan> HABNOIR // <tspan fill="#f472b6" font-weight="bold">2026</tspan>
    </text>
  </g>
</svg>`;

  fs.writeFileSync(OUTPUT_PATH, svgContent, 'utf-8');
  console.log(`[✔] Custom Credits SVG written to: ${OUTPUT_PATH} (${(Buffer.byteLength(svgContent) / 1024).toFixed(1)} KB)`);
}

main();
