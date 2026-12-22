// Three light colours out of the pixels of a picture. No browser APIs.

export const SPECTRUM = [
  [0.25, 0.5, 1],
  [0.94, 0.95, 1],
  [1, 0.6, 0.18],
];
const SILVER = [
  [0.55, 0.62, 0.75],
  [0.95, 0.96, 1],
  [0.7, 0.68, 0.66],
];
const SECTORS = 12;

/** Lifts a colour to full light: the background glows, it does not repeat dark pixels. */
function toLight(color) {
  const max = Math.max(...color);
  const saturated = color.map((value) => (value / max) ** 1.25);
  return saturated.map((value) => Math.round((0.08 + value * 0.92) * 100) / 100);
}

/** `pixels` is RGBA data of a small copy of the picture. */
export function pickPalette(pixels) {
  const sectors = Array.from({ length: SECTORS }, () => ({ weight: 0, sum: [0, 0, 0] }));
  let seen = 0;
  let vivid = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 128) continue;
    seen += 1;
    const [r, g, b] = [pixels[i], pixels[i + 1], pixels[i + 2]];
    const max = Math.max(r, g, b);
    const range = max - Math.min(r, g, b);
    if (max < 40 || range / max < 0.2) continue;
    const hue = max === r ? ((g - b) / range + 6) % 6 : max === g ? (b - r) / range + 2 : (r - g) / range + 4;
    const sector = sectors[Math.floor((hue / 6) * SECTORS) % SECTORS];
    const weight = (range / max) * (max / 255);
    vivid += weight;
    sector.weight += weight;
    [r, g, b].forEach((value, channel) => {
      sector.sum[channel] += value * weight;
    });
  }
  if (!seen) return SPECTRUM;
  if (vivid < seen * 0.03) return SILVER;
  const colors = sectors
    .filter(({ weight }) => weight > vivid * 0.06)
    .sort((a, b) => b.weight - a.weight)
    .map(({ sum, weight }) => toLight(sum.map((value) => value / weight / 255)));
  // The middle stays almost white, as in a ray that has just met a prism.
  const [first, second = first] = colors;
  return [first, first.map((value) => Math.round((0.75 + value * 0.25) * 100) / 100), second];
}
