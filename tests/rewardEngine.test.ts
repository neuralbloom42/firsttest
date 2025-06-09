import { calculateReward } from '../src/modules/rewards/rewardEngine';

test('calculate reward for 10000 steps', () => {
  expect(calculateReward(10000)).toBeCloseTo(0.1 * Math.sqrt(10000));
});
