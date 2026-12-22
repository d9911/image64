import assert from 'node:assert/strict';
import test from 'node:test';
import { toImageSource } from './image-source.js';

test('keeps a Data URL and completes bare Base64', () => {
  assert.equal(toImageSource('data:image/webp;base64,AA=='), 'data:image/webp;base64,AA==');
  assert.equal(toImageSource('AA=='), 'data:image/png;base64,AA==');
});
