import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';

const shader = readFileSync(new URL('../shaders.ts', import.meta.url), 'utf8');
const smooth = (lo, hi, x) => {
  const t = Math.min(1, Math.max(0, (x - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
};

test('jade density uses an ordered WGSL ramp while preserving the stock profile', () => {
  assert.match(shader, /let base_density = 1\.0 - smoothstep\(-0\.3, 0\.1, d\);/);
  const density = (d) => 1 - smooth(-0.3, 0.1, d);
  assert.equal(density(-0.4), 1);
  assert.equal(density(0.2), 0);
  assert.ok(Math.abs(density(-0.1) - 0.5) < 1e-12);
  for (let i = -100; i <= 100; i++) {
    const d = i / 100;
    assert.ok(Math.abs(density(d) - smooth(0.1, -0.3, d)) < 1e-12);
  }
});
