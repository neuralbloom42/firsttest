// Minimal HTTP server exposing wallet, reward and trip planning endpoints.

declare var require: any;
declare var module: any;
declare var process: any;
const http = require('http');
const { createWallet } = require('./modules/auth/wallet');
const { calculateReward } = require('./modules/rewards/rewardEngine');
const { planTrip } = require('./modules/planner/planner');

function parseBody(req: any, cb: (data: any) => void) {
  let body = '';
  req.on('data', (chunk: any) => (body += chunk));
  req.on('end', () => {
    try {
      cb(JSON.parse(body || '{}'));
    } catch {
      cb({});
    }
  });
}

const server = http.createServer((req: any, res: any) => {
  if (req.method === 'POST' && req.url === '/wallet') {
    const wallet = createWallet();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(wallet));
  } else if (req.method === 'POST' && req.url === '/reward') {
    parseBody(req, (data) => {
      const reward = calculateReward(Number(data.steps || 0));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ reward }));
    });
  } else if (req.method === 'POST' && req.url === '/plan') {
    parseBody(req, (data) => {
      const result = planTrip(data.itinerary);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    });
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

export default server;

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  server.listen(PORT, () => {
    console.log(`TRiP-GO server running on port ${PORT}`);
  });
}
