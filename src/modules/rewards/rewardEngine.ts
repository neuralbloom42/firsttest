export function calculateReward(steps: number, crowdFactor: number = 1): number {
  const coef = 0.1;
  if (steps <= 0) return 0;
  return coef * Math.sqrt(steps) / crowdFactor;
}
