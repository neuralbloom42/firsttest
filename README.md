# TRiP-GO Walk-to-Earn Travel Companion

TRiP-GO is a proof-of-concept travel app that rewards users with crypto tokens for the steps they take while traveling. This repository contains a minimal Node/TypeScript backend showing the core logic for wallet creation, reward calculation, trip planning and booking.

## Requirements
- Node.js
- npm

## Install
```bash
npm install
```

## Build
```bash
npm run build
```

## Start Server
```bash
npm start
```

## Tests
```bash
npm test
```

## Project Structure
- `src/app.ts` – Express server.
- `src/modules/auth` – wallet management.
- `src/modules/rewards` – reward engine.
- `src/modules/planner` – simple trip planner.
- `src/modules/booking` – booking service stub.
- `src/modules/calendar` – calendar event generator.
- `src/modules/notifications` – notification stub.
- `src/modules/social` – leaderboard stub.
- `tests` – jest tests for reward engine and planner.

## Smart Contracts
The reward engine is designed to interact with an EVM-compatible smart contract for minting TRiP tokens. Deploy the contract on a testnet like Polygon Mumbai and update the backend accordingly.

## Running Locally
1. `npm install` to install dependencies.
2. `npm run build` to compile TypeScript.
3. `npm start` to launch the API server.
4. Use tools like Postman to call the `/wallet`, `/reward`, and `/plan` endpoints.

