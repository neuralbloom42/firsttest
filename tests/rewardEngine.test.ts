import { test } from 'node:test';
import assert from 'node:assert';
import { calculateReward } from '../src/modules/rewards/rewardEngine';

test('calculate reward for 10000 steps', () => {
  const expected = 0.1 * Math.sqrt(10000);
  assert.strictEqual(calculateReward(10000), expected);
});
