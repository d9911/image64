// Image code: a Data URL, bare Base64, or either of them inside CSS or HTML. No browser APIs.

const SIGNATURES = [
  ['/9j/', 'image/jpeg'],
  ['R0lGOD', 'image/gif'],
  ['UklGR', 'image/webp'],
  ['PHN2Zy', 'image/svg+xml'],
  ['PD94bWwg', 'image/svg+xml'],
  ['AAABAA', 'image/x-icon'],
  ['Qk', 'image/bmp'],
];

const EXTENSIONS = { 'svg+xml': 'svg', jpeg: 'jpg', 'x-icon': 'ico', 'vnd.microsoft.icon': 'ico' };

/** The type is read from the first characters of Base64; an unknown one is treated as PNG. */
export function detectType(base64) {
  return SIGNATURES.find(([start]) => base64.startsWith(start))?.[1] ?? 'image/png';
}

/** In an unencoded Data URL "#" would cut the picture off. */
const keepHash = (dataUrl) => (/^[^,]*;base64,/i.test(dataUrl) ? dataUrl : dataUrl.replaceAll('#', '%23'));

/** Finds the image in pasted text and returns its Data URL. */
export function toDataUrl(text) {
  const code = text.trim();
  if (/^data:image\//i.test(code)) return keepHash(code);
  if (/^(<\?xml|<!--|<!doctype svg|<svg)/i.test(code)) return `data:image/svg+xml,${encodeURIComponent(code)}`;
  const inside = code.match(/data:image\/[^"')\s]+/i);
  if (inside) return keepHash(inside[0]);
  const base64 = code.replace(/\s/g, '');
  return `data:${detectType(base64)};base64,${base64}`;
}

export const FORMATS = {
  url: (dataUrl) => dataUrl,
  base64: (dataUrl) => dataUrl.slice(dataUrl.indexOf(',') + 1),
  css: (dataUrl) => `background-image: url("${dataUrl.replaceAll('"', '%22')}");`,
  html: (dataUrl) => `<img src="${dataUrl.replaceAll('"', '%22')}" alt="">`,
};

/** Bytes of the picture, for saving it as a real file. */
export function toBytes(dataUrl) {
  const comma = dataUrl.indexOf(',');
  const body = dataUrl.slice(comma + 1);
  if (/;base64$/i.test(dataUrl.slice(0, comma))) {
    const base64 = body.replace(/%[0-9a-f]{2}/gi, decodeURIComponent).replace(/[\s=]/g, '');
    return Uint8Array.from(atob(base64), (symbol) => symbol.charCodeAt(0));
  }
  // A lone % is allowed in a Data URL, but decodeURIComponent does not accept it.
  return new TextEncoder().encode(decodeURIComponent(body.replace(/%(?![0-9a-f]{2})/gi, '%25')));
}

/** Type, file extension and size in bytes, read from the Data URL itself. */
export function describe(dataUrl) {
  const comma = dataUrl.indexOf(',');
  const [type, ...rest] = dataUrl.slice(5, comma).toLowerCase().split(';');
  const body = dataUrl.slice(comma + 1);
  const name = type.split('/')[1];
  const bytes = rest.includes('base64')
    ? Math.floor((body.replace(/[\s=]/g, '').length * 3) / 4)
    : body.replace(/%[0-9a-f]{2}/gi, '.').length;
  return { type, extension: EXTENSIONS[name] ?? name, bytes };
}
