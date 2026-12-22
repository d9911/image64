import assert from 'node:assert/strict';
import test from 'node:test';
import { describe, FORMATS, toBytes, toDataUrl } from './image-code.js';

test('keeps a Data URL and completes bare Base64', () => {
  assert.equal(toDataUrl(' data:image/webp;base64,AA== '), 'data:image/webp;base64,AA==');
  assert.equal(toDataUrl('AA=='), 'data:image/png;base64,AA==');
  assert.equal(toDataUrl('/9j/\n4AAQ'), 'data:image/jpeg;base64,/9j/4AAQ');
});

test('every format can be pasted back', () => {
  const dataUrl = 'data:image/gif;base64,R0lGODlhAQAB';
  for (const format of Object.values(FORMATS)) assert.equal(toDataUrl(format(dataUrl)), dataUrl);
});

test('reads type, extension and size', () => {
  assert.deepEqual(describe('data:image/svg+xml;base64,QUJD'), { type: 'image/svg+xml', extension: 'svg', bytes: 3 });
  assert.deepEqual(describe('data:image/jpeg;base64,QUI='), { type: 'image/jpeg', extension: 'jpg', bytes: 2 });
  assert.equal(describe('data:image/svg+xml,%3Csvg').bytes, 4);
});

test('gives the bytes of the file', () => {
  assert.deepEqual([...toBytes('data:image/png;base64,iVBO\nRw==')], [0x89, 0x50, 0x4e, 0x47]);
  assert.deepEqual([...toBytes('data:image/png;base64,%2B/8%3D')], [0xfb, 0xff]);
  const svg = new TextDecoder().decode(toBytes('data:image/svg+xml,%3Csvg width="100%" fill="#fff"/>'));
  assert.equal(svg, '<svg width="100%" fill="#fff"/>');
});

test('opens SVG written as text', () => {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg"><path fill="#fff"/></svg>';
  assert.equal(new TextDecoder().decode(toBytes(toDataUrl(svg))), svg);
  assert.equal(toDataUrl('data:image/svg+xml,<svg fill="#f60"/>'), 'data:image/svg+xml,<svg fill="%23f60"/>');
});
