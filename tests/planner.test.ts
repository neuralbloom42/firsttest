import { planTrip } from '../src/modules/planner/planner';

test('plan trip within budget', () => {
  const result = planTrip({ destination: 'Paris', days: 3, budget: 500 });
  expect(result.message).toBe('Trip planned successfully.');
});

test('plan trip over budget', () => {
  const result = planTrip({ destination: 'Paris', days: 10, budget: 500 });
  expect(result.message).toBe('Budget too low for desired trip.');
});
