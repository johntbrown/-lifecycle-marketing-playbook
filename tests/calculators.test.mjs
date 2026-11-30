// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { holdout, rate } from '../docs/tools/calculator.mjs';

const group = (assigned, buyers, revenue) => ({ assigned, buyers, revenue });
const baseline = group(1000, 100, 8000);
const check = (result, points, buyers, revenue) => {
  assert.ok(Math.abs(result.percentagePoints - points) < 1e-9);
  assert.ok(Math.abs(result.incrementalBuyers - buyers) < 1e-9);
  assert.equal(result.incrementalRevenue, revenue);
};

test('equal groups yield 2 points, 20 buyers, and $1,600', () => {
  check(holdout(group(1000, 120, 9600), baseline), 2, 20, 1600);
});
test('unequal groups scale control to treatment size', () => {
  check(holdout(group(500, 60, 4800), baseline), 2, 10, 800);
});
test('negative lift retains its sign', () => {
  check(holdout(group(500, 40, 3200), baseline), -2, -10, -800);
});
test('zero buyers and negative net revenue are valid', () => {
  check(holdout(group(10, 0, -100), group(20, 0, 0)), 0, 0, -100);
});
test('holdout rejects zero denominators in either arm', () => {
  assert.throws(() => holdout(group(0, 0, 0), baseline), RangeError);
  assert.throws(() => holdout(baseline, group(0, 0, 0)), RangeError);
});
test('holdout rejects invalid counts and nonfinite revenue', () => {
  for (const invalid of [
    group(10, 11, 0), group(10, -1, 0), group(2.5, 2, 0),
    group(10, 1, NaN), group(10, 1, Infinity), group(10, 1.5, 0)
  ]) assert.throws(() => holdout(invalid, baseline), RangeError);
});
test('renewal completion is 80 percent and dunning recovery is 50 percent', () => {
  assert.equal(rate(80, 100), 80);
  assert.equal(rate(25, 50), 50);
  assert.equal(rate(0, 50), 0);
});
test('renewal and dunning reject invalid or zero denominators and impossible counts', () => {
  for (const [successes, eligible] of [[0, 0], [1, -1], [0, NaN], [2, 1], [-1, 1], [0.5, 1]]) {
    assert.throws(() => rate(successes, eligible), RangeError);
  }
});
