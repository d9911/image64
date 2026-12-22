import assert from 'node:assert/strict';
import test from 'node:test';
import { pickPalette, SPECTRUM } from './palette.js';

const fill = (...colors) => colors.flatMap((color) => Array(10).fill([...color, 255]).flat());

test('takes the two strongest hues of the picture', () => {
  const [first, middle, second] = pickPalette(fill([200, 20, 20], [200, 20, 20], [20, 40, 180]));
  assert.ok(first[0] > first[2], 'red comes first');
  assert.ok(second[2] > second[0], 'blue comes second');
  assert.ok(Math.min(...middle) > 0.7, 'the middle is almost white');
});

test('a grey picture gives silver, an empty one keeps the spectrum', () => {
  for (const color of pickPalette(fill([90, 90, 90]))) assert.ok(Math.max(...color) - Math.min(...color) < 0.25);
  assert.equal(pickPalette([0, 0, 0, 0]), SPECTRUM);
});
