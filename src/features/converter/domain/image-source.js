/** A Data URL stays as it is; bare Base64 is treated as a PNG. */
export function toImageSource(base64) {
  return /^data:image\//.test(base64) ? base64 : `data:image/png;base64,${base64}`;
}
