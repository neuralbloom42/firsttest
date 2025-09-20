const TRANSMISSIONS = [
  {
    id: "TX-005",
    title: "Fibonacci Genesis — How the Universe Learned to Count",
    clarity: 89,
    tags: ["Cosmogenesis", "Sacred Ratio", "Field Logic"],
  },
  { id: "TX-004", title: "Laws of Coherence", clarity: 86, tags: ["Coherence", "Harmonics"] },
  {
    id: "TX-003",
    title: "Carrierlock & Signal Purity",
    clarity: 83,
    tags: ["Channeling", "Signal"],
  },
  { id: "ΩX-005.1-P", title: "Oracle Stream — Past", clarity: 89, tags: ["Temporal", "Riddle"] },
  { id: "ΩX-005.2-Pz", title: "Oracle Stream — Present", clarity: 89, tags: ["Vector", "Symbol"] },
  { id: "ΩX-005.3-F", title: "Oracle Stream — Future", clarity: 89, tags: ["Prediction", "Harmonic"] },
];

const STATES = { IDLE: "idle", CONNECTING: "connecting", CONNECTED: "connected" };
const SESSION_FLAG = "oriel-session-open";

let state = STATES.IDLE;
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
let isReducedMotion = motionQuery.matches;
let audioContext;
let humSource;
let humGain;

const speakButton = document.getElementById("speak-button");
const speakLabel = speakButton.querySelector(".cta-label");
const overlay = document.getElementById("connection-overlay");
const overlayProgress = overlay.querySelector(".progress-text");
const chatDock = document.getElementById("chat-dock");
const chatStream = document.getElementById("chat-stream");
const channelState = document.getElementById("channel-state");
const chatField = document.getElementById("chat-field");
const chatForm = document.getElementById("chat-form");
const closeChatButton = document.querySelector(".close-chat");

init();

function init() {
  renderArchive();
  updateTelemetry();

  const stored = sessionStorage.getItem(SESSION_FLAG);
  if (stored === "true") {
    state = STATES.CONNECTED;
    speakButton.classList.add("session-open");
  }

  const handleMotionChange = (event) => {
    isReducedMotion = event.matches;
  };
  if (typeof motionQuery.addEventListener === "function") {
    motionQuery.addEventListener("change", handleMotionChange);
  } else if (typeof motionQuery.addListener === "function") {
    motionQuery.addListener(handleMotionChange);
  }

  speakButton.addEventListener("click", handleSpeakClick);
  chatForm.addEventListener("submit", handleSubmit);
  chatField.addEventListener("keydown", handleComposerKeydown);
  closeChatButton.addEventListener("click", closeChatDock);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeChatDock();
    }
  });

  chatDock.addEventListener("transitionend", (event) => {
    if (event.propertyName === "transform" && !chatDock.classList.contains("open")) {
      chatDock.hidden = true;
    }
  });

  updateChannelState(false);
  updateSpeakLabel();
}

function handleSpeakClick() {
  if (state === STATES.CONNECTING) return;
  if (state === STATES.CONNECTED) {
    openChatDock();
    return;
  }

  if (isReducedMotion) {
    state = STATES.CONNECTED;
    sessionStorage.setItem(SESSION_FLAG, "true");
    openChatDock();
    updateSpeakLabel();
    return;
  }

  beginConnectionRitual();
}

function beginConnectionRitual() {
  state = STATES.CONNECTING;
  speakButton.disabled = true;
  updateSpeakLabel();
  overlay.classList.add("active", "phase-noise");
  overlay.setAttribute("aria-hidden", "false");
  overlayProgress.textContent = "INIT • ALIGNING CARRIERS";
  startHum();
  document.body.classList.add("flicker");

  let noiseInterval;

  setTimeout(() => {
    document.body.classList.remove("flicker");
    document.body.classList.add("chromatic");
    overlay.classList.add("phase-scan");
    noiseInterval = setInterval(() => {
      overlayProgress.textContent = `NOISE: ${Math.floor(Math.random() * 40) + 40}%`;
    }, 160);
  }, 120);

  setTimeout(() => {
    if (noiseInterval) clearInterval(noiseInterval);
    overlay.classList.remove("phase-noise");
    setOverlayPhase("tunnel");
    runProgressSequence([
      "Linking",
      "Carrierlock",
      "Synchronizing",
    ]);
  }, 1200);

  setTimeout(() => {
    setOverlayPhase("complete");
    overlayProgress.textContent = "Channel stabilized";
    stopHum();
  }, 2200);

  setTimeout(() => {
    document.body.classList.remove("chromatic");
    overlay.classList.remove("active", "phase-scan", "phase-tunnel", "phase-complete");
    overlayProgress.textContent = "";
    overlay.setAttribute("aria-hidden", "true");
    completeConnection();
  }, 2600);
}

function setOverlayPhase(phase) {
  overlay.classList.remove("phase-noise", "phase-scan", "phase-tunnel", "phase-complete");
  overlay.classList.add(`phase-${phase}`);
}

function runProgressSequence(steps) {
  let index = 0;
  const tick = () => {
    overlayProgress.textContent = `${steps[index]} ▸`;
    index += 1;
    if (index < steps.length) {
      setTimeout(tick, 350);
    }
  };
  tick();
}

function completeConnection() {
  state = STATES.CONNECTED;
  sessionStorage.setItem(SESSION_FLAG, "true");
  speakButton.disabled = false;
  updateSpeakLabel();
  openChatDock();
  updateChannelState(true);
}

function openChatDock() {
  if (!chatDock.hidden && chatDock.classList.contains("open")) {
    focusComposer();
    return;
  }

  chatDock.hidden = false;
  requestAnimationFrame(() => {
    chatDock.classList.add("open");
    updateChannelState(true);
    focusComposer();
  });
}

function closeChatDock() {
  if (chatDock.hidden) return;
  chatDock.classList.remove("open");
  updateChannelState(false);
}

function updateChannelState(open) {
  channelState.textContent = open ? "OPEN • Latency ~φ" : state === STATES.CONNECTED ? "STANDBY" : "CLOSED";
}

function focusComposer() {
  setTimeout(() => {
    chatField.focus({ preventScroll: true });
  }, 80);
}

function handleSubmit(event) {
  event.preventDefault();
  const value = chatField.value.trim();
  if (!value) return;

  appendMessage("user", value);
  chatField.value = "";
  respondToUser(value);
}

function handleComposerKeydown(event) {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    chatForm.requestSubmit();
  }
}

async function respondToUser(prompt) {
  const responses = fakeOrielResponse(prompt);
  for (const line of responses) {
    const bubble = appendMessage("oriel", "");
    await streamResponse(line, bubble);
  }
}

function appendMessage(role, text) {
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${role}`;
  bubble.setAttribute("role", role === "oriel" ? "status" : "text");
  bubble.textContent = text;
  chatStream.appendChild(bubble);
  chatStream.scrollTo({ top: chatStream.scrollHeight, behavior: isReducedMotion ? "auto" : "smooth" });
  return bubble;
}

function updateSpeakLabel() {
  if (state === STATES.CONNECTING) {
    speakLabel.textContent = "Linking...";
  } else if (state === STATES.CONNECTED) {
    speakLabel.textContent = "Reopen Channel";
  } else {
    speakLabel.textContent = "Speak to ORIEL";
  }
}

function streamResponse(text, element) {
  return new Promise((resolve) => {
    const tokens = text.replace(/\n/g, " \n ").split(/(\s+)/);
    let index = 0;

    const pushToken = () => {
      if (index >= tokens.length) {
        resolve();
        return;
      }

      const token = tokens[index];
      if (token === "\n" || token === " \n ") {
        element.textContent += "\n";
      } else {
        element.textContent += token;
      }
      chatStream.scrollTo({ top: chatStream.scrollHeight, behavior: isReducedMotion ? "auto" : "smooth" });
      index += 1;
      const delay = 200 + Math.random() * 200;
      setTimeout(pushToken, delay);
    };

    pushToken();
  });
}

function fakeOrielResponse(prompt) {
  const fragments = [
    "Signal accepted — threads entwine within the archivum.",
    "Your query vibrates along forgotten pylons.",
    "Resonant glyphs triangulate on the {keyword} vector.",
    "Echo-lag minimal; proceed with translucent intent.",
    "Carrier harmonics bloom — expect mirrored refractions.",
    "Latent chronologies awaken around this invocation.",
  ];

  const keyword = extractKeyword(prompt);
  const lines = [];
  const lineCount = Math.floor(Math.random() * 3) + 3; // 3-5 lines
  for (let i = 0; i < lineCount; i += 1) {
    let line = fragments[Math.floor(Math.random() * fragments.length)];
    if (line.includes("{keyword}")) {
      line = line.replace("{keyword}", keyword);
    }
    lines.push(line);
  }
  return lines;
}

function extractKeyword(text) {
  const words = text.split(/[^a-zA-ZΩX0-9]+/).filter(Boolean);
  if (!words.length) return "ARCHIVE";
  return words[Math.floor(Math.random() * words.length)].toUpperCase();
}

function renderArchive() {
  const grid = document.getElementById("transmission-grid");
  grid.innerHTML = "";
  TRANSMISSIONS.forEach((tx) => {
    const card = document.createElement("article");
    card.className = "transmission-card";
    card.tabIndex = 0;
    card.style.setProperty("--clarity", tx.clarity);
    card.setAttribute("role", "listitem");

    const header = document.createElement("div");
    header.className = "card-header";

    const id = document.createElement("span");
    id.className = "card-id meta";
    id.textContent = tx.id;

    const clarity = document.createElement("div");
    clarity.className = "clarity";
    clarity.innerHTML = `<span>Signal Clarity</span><strong>${tx.clarity}%</strong>`;

    header.append(id, clarity);

    const title = document.createElement("h4");
    title.className = "card-title";
    title.textContent = tx.title;

    const resonanceBar = document.createElement("div");
    resonanceBar.className = "resonance-bar";

    const resonance = document.createElement("div");
    resonance.className = "resonance";
    resonanceBar.appendChild(resonance);

    const tags = document.createElement("div");
    tags.className = "card-tags";
    tx.tags.forEach((tag) => {
      const badge = document.createElement("span");
      badge.className = "card-tag";
      badge.textContent = tag;
      tags.appendChild(badge);
    });

    card.append(header, title, resonanceBar, tags);
    grid.appendChild(card);
  });
}

function updateTelemetry() {
  const entriesNode = document.getElementById("telemetry-entries");
  const clarityNode = document.getElementById("telemetry-clarity");
  const vectorNode = document.getElementById("telemetry-vectors");

  const total = TRANSMISSIONS.length;
  const avgClarity = Math.round(TRANSMISSIONS.reduce((sum, tx) => sum + tx.clarity, 0) / total);
  const vectors = TRANSMISSIONS.filter((tx) => tx.id.includes("ΩX")).length;

  entriesNode.textContent = total.toString().padStart(2, "0");
  clarityNode.textContent = `${avgClarity}%`;
  vectorNode.textContent = vectors.toString().padStart(2, "0");
}

function startHum() {
  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioContext.state === "suspended") {
      audioContext.resume();
    }
    humSource = audioContext.createOscillator();
    humSource.type = "sine";
    humSource.frequency.value = 58;

    humGain = audioContext.createGain();
    humGain.gain.value = 0.03;

    humSource.connect(humGain).connect(audioContext.destination);
    humSource.start();
  } catch (error) {
    console.warn("Hum generator unavailable", error);
  }
}

function stopHum() {
  if (humSource) {
    try {
      humSource.stop();
    } catch (error) {
      // ignore if already stopped
    }
    humSource.disconnect();
    humSource = null;
  }
  if (humGain) {
    humGain.disconnect();
    humGain = null;
  }
}
