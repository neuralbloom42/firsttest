import { test } from 'node:test';
import assert from 'node:assert';
import { planTrip } from '../src/modules/planner/planner';

test('plan trip within budget', () => {
  const result = planTrip({ destination: 'Paris', days: 3, budget: 500 });
  assert.strictEqual(result.message, 'Trip planned successfully.');
});

test('plan trip over budget', () => {
  const result = planTrip({ destination: 'Paris', days: 10, budget: 500 });
  assert.strictEqual(result.message, 'Budget too low for desired trip.');
});
