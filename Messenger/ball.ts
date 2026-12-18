// Ported from Zilar's @zilar/ball-avatar (a glossy 3D ball from a seed), with OKLCH colors and top lighting so white initials stay readable on every hue.

function hashSeed(seed: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function makeRandom(seed: number): () => number {
  let state = seed === 0 ? 0x9e3779b9 : seed;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 0x100000000;
  };
}

// Similar names give similar FNV hashes, and xorshift's first draw keeps that (most hues landed on green): mix before seeding.
function mix(value: number): number {
  let h = value;
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

const round = (value: number) => Math.round(value * 100) / 100;

const escapeXml = (text: string) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function ballSvg(seed: string, label = ''): string {
  const random = makeRandom(mix(hashSeed(seed)));
  // Hues 125..420: skips 60..125, where any shade dark enough for white initials turns olive.
  const hue = Math.round(random() * 295 + 125) % 360;
  const rim = Math.round((hue + 30 + random() * 120) % 360);
  // Light from above, far enough out that the shine stays off the initials.
  const angle = ((210 + random() * 120) * Math.PI) / 180;
  const distance = 0.38 + random() * 0.06;

  const lightX = round(50 + Math.cos(angle) * distance * 100);
  const lightY = round(50 + Math.sin(angle) * distance * 100);
  const backX = round(50 - Math.cos(angle) * 28);
  const backY = round(50 - Math.sin(angle) * 28);
  const id = `b${hashSeed(seed).toString(36).slice(0, 5)}`;

  return (
    `<svg class="msgr-ball" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">` +
    `<defs>` +
    `<radialGradient id="${id}-body" cx="${lightX}%" cy="${lightY}%" r="75%">` +
    `<stop offset="0" stop-color="oklch(0.76 0.15 ${hue})"/>` +
    `<stop offset="0.55" stop-color="oklch(0.54 0.18 ${hue})"/>` +
    `<stop offset="1" stop-color="oklch(0.3 0.1 ${hue})"/>` +
    `</radialGradient>` +
    `<radialGradient id="${id}-rim" cx="${backX}%" cy="${backY}%" r="55%">` +
    `<stop offset="0.6" stop-color="oklch(0.78 0.14 ${rim})" stop-opacity="0"/>` +
    `<stop offset="1" stop-color="oklch(0.78 0.14 ${rim})" stop-opacity="0.55"/>` +
    `</radialGradient>` +
    `<radialGradient id="${id}-gloss" cx="${lightX}%" cy="${lightY}%" r="12%">` +
    `<stop offset="0" stop-color="#fff" stop-opacity="0.9"/>` +
    `<stop offset="1" stop-color="#fff" stop-opacity="0"/>` +
    `</radialGradient>` +
    `<filter id="${id}-shade" x="-20%" y="-20%" width="140%" height="140%">` +
    `<feDropShadow dx="0" dy="1.5" stdDeviation="1.6" flood-color="#000" flood-opacity="0.5"/>` +
    `</filter>` +
    `</defs>` +
    `<circle cx="50" cy="50" r="50" fill="url(#${id}-body)"/>` +
    `<circle cx="50" cy="50" r="50" fill="url(#${id}-rim)"/>` +
    `<circle cx="50" cy="50" r="50" fill="url(#${id}-gloss)"/>` +
    (label
      ? `<text x="50" y="52" text-anchor="middle" dominant-baseline="central" fill="#fff" filter="url(#${id}-shade)" ` +
        `font-family="-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif" font-weight="600" ` +
        `font-size="${Array.from(label).length > 1 ? 38 : 46}">${escapeXml(label)}</text>`
      : '') +
    `</svg>`
  );
}

/** Zilar's name seed: the same name draws the same ball however it is spaced or cased. */
export const nameSeed = (name: string) => name.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();

const uris = new Map<string, string>();

export function ballUri(seed: string, label = ''): string {
  const key = `${seed}\n${label}`;
  let uri = uris.get(key);
  if (!uri) {
    uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(ballSvg(seed, label))}`;
    uris.set(key, uri);
  }
  return uri;
}
