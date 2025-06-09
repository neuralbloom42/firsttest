import express from 'express';
import bodyParser from 'body-parser';
import { createWallet } from './modules/auth/wallet';
import { calculateReward } from './modules/rewards/rewardEngine';
import { planTrip } from './modules/planner/planner';

const app = express();
app.use(bodyParser.json());

app.post('/wallet', (req, res) => {
  const wallet = createWallet();
  res.json(wallet);
});

app.post('/reward', (req, res) => {
  const { steps } = req.body;
  const reward = calculateReward(steps);
  res.json({ reward });
});

app.post('/plan', (req, res) => {
  const { itinerary } = req.body;
  const result = planTrip(itinerary);
  res.json(result);
});

export default app;

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`TRiP-GO server running on port ${PORT}`);
  });
}
