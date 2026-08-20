// Procedurally generated "Basic Forms" practice pack so DrawGym is usable
// immediately without requiring the user to import photos first.
// Each entry is a self-contained SVG data URI: simple still-life-style
// arrangements of spheres/cubes/cylinders/cones at varied angles, good
// fodder for warm-up form and shading studies.

function svgToDataUri(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function rand(seed) {
  // deterministic pseudo-random so demo pack is stable across sessions
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function shape(kind, x, y, size, rnd) {
  const shade = 30 + Math.floor(rnd() * 15);
  const light = shade + 35;
  const fill = `hsl(${20 + rnd() * 20}, 8%, ${shade}%)`;
  const highlight = `hsl(${20 + rnd() * 20}, 8%, ${light}%)`;

  if (kind === 'sphere') {
    const r = size / 2;
    return `
      <defs>
        <radialGradient id="g${x}${y}" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stop-color="${highlight}" />
          <stop offset="100%" stop-color="${fill}" />
        </radialGradient>
      </defs>
      <circle cx="${x}" cy="${y}" r="${r}" fill="url(#g${x}${y})" />`;
  }
  if (kind === 'cube') {
    const s = size;
    const d = s * 0.35;
    return `
      <g>
        <polygon points="${x - s / 2},${y - s / 2} ${x + s / 2},${y - s / 2} ${x + s / 2},${y + s / 2} ${x - s / 2},${y + s / 2}" fill="${fill}" />
        <polygon points="${x + s / 2},${y - s / 2} ${x + s / 2 + d},${y - s / 2 - d} ${x + s / 2 + d},${y + s / 2 - d} ${x + s / 2},${y + s / 2}" fill="${highlight}" opacity="0.55" />
        <polygon points="${x - s / 2},${y - s / 2} ${x + s / 2},${y - s / 2} ${x + s / 2 + d},${y - s / 2 - d} ${x - s / 2 + d},${y - s / 2 - d}" fill="${highlight}" opacity="0.85" />
      </g>`;
  }
  // cylinder
  const w = size * 0.6;
  const h = size;
  const ry = w * 0.22;
  return `
    <g>
      <rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="${fill}" />
      <ellipse cx="${x}" cy="${y - h / 2}" rx="${w / 2}" ry="${ry}" fill="${highlight}" />
      <ellipse cx="${x}" cy="${y + h / 2}" rx="${w / 2}" ry="${ry}" fill="${fill}" stroke="${fill}" />
    </g>`;
}

function buildScene(seed) {
  const rnd = rand(seed);
  const W = 800;
  const H = 800;
  const kinds = ['sphere', 'cube', 'cylinder'];
  const count = 2 + Math.floor(rnd() * 3);
  let shapes = '';
  for (let i = 0; i < count; i += 1) {
    const kind = kinds[Math.floor(rnd() * kinds.length)];
    const x = 180 + rnd() * (W - 360);
    const y = 380 + rnd() * (H - 480);
    const size = 140 + rnd() * 160;
    shapes += shape(kind, x, y, size, rnd);
  }

  const bg = `hsl(${30 + rnd() * 15}, 12%, ${86 + rnd() * 6}%)`;
  const floor = `hsl(${30 + rnd() * 15}, 10%, ${70 + rnd() * 6}%)`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="${bg}" />
    <rect x="0" y="${H * 0.62}" width="${W}" height="${H * 0.38}" fill="${floor}" />
    ${shapes}
  </svg>`;

  return svgToDataUri(svg);
}

export function buildDemoPack(count = 12) {
  const images = Array.from({ length: count }, (_, i) => ({
    id: `demo-${i}`,
    src: buildScene(i * 7919 + 13),
    order: i
  }));
  return {
    id: 'demo-pack',
    name: 'Basic Forms (starter pack)',
    imageCount: images.length,
    isDemo: true,
    images
  };
}
