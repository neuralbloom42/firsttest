# Vos Arkana ORIEL Transmissions Prototype

Welcome to the static prototype for the Vos Arkana ORIEL transmissions experience. This repository captures the in-browser ritual for tuning into transmissions, previewing the interface layout, and exploring early interaction concepts without any backend services.

## Quick start

The prototype is a static site—no build tools or package managers are required.

- **Open directly:** Double-click `index.html` (or open it from your browser's **File → Open** menu) to launch the experience locally.
- **Serve locally (optional):** From this directory you can run a lightweight static server, e.g.:
  ```bash
  python3 -m http.server 8080
  ```
  Then visit [http://localhost:8080/index.html](http://localhost:8080/index.html).

## Prototype structure

- `index.html` – The main ORIEL transmissions page. It frames the connection ritual entry point, renders the chat dock for live exchanges, and lays out the transmission grid that cycles through incoming signals.
- `styles.css` – All visual styling for the ritual atmosphere, including typography, energy field gradients, chat dock states, and responsive behavior for the transmission grid.
- `app.js` – Handles lightweight client-side behavior: animating the connection ritual steps, updating chat dock threads, simulating grid refreshes, and wiring any interactive toggles.

These files live side-by-side in the repository root so they can be served statically without a build pipeline.

## Legacy Node/TypeScript backend (archived)

Earlier iterations of this project experimented with a Node/TypeScript service. That code remains in `src/` and `tests/` for reference, but it is **not required** to experience the ORIEL prototype. If you still need to explore the legacy service, you can install dependencies and run the scripts below.

```bash
npm install
npm run build
npm start
npm test
```

