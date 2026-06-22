const state = {
  stage: "lifeSupport",
  co2: 83,
  scrubbersOnline: false,
  fennaStatus: "Silent",
  route: null,
  routeTimer: 0,
  endingShown: false,
  cutscenesPlayed: {},
};

const scenes = {
  lifeSupport: {
    speaker: "Automated Alert",
    caption: "Emergency power only. No AI response detected.",
    title: "Rebuild Life Support Markup",
    consoleTitle: "HTML Repair Buffer",
    story:
      "Atmospheric scrubbers offline. Carbon dioxide accumulation critical. Manual interface reconstruction required.",
    objective:
      "Create a life-support section with two repaired modules. This first repair uses HTML as the ship's system structure.",
    starter: `<section id="life-support">
  <module class="co2-scrubber"></module>
  <module class="oxygen-monitor"></module>
</section>`,
    checks: [
      "A section with id=\"life-support\" exists.",
      "A module with class=\"co2-scrubber\" exists.",
      "A module with class=\"oxygen-monitor\" exists.",
    ],
  },
  jsEmergency: {
    speaker: "Fenna",
    caption: "Fenna is awake, but her navigation memory is fractured.",
    title: "Patch Fenna's Emergency Logic",
    consoleTitle: "JavaScript Logic Buffer",
    story:
      "I can hold attitude control, but the scrubber cycle keeps stalling. Give me a conditional. If CO2 rises above 70, tell life support to scrub.",
    objective:
      "Write JavaScript that checks the CO2 level and calls lifeSupport.scrub() when the level is dangerous.",
    starter: `if (co2.level > 70) {
  lifeSupport.scrub();
}`,
    checks: [
      "Use an if statement.",
      "Compare co2.level to a danger threshold.",
      "Call lifeSupport.scrub() inside the condition.",
    ],
  },
  choice: {
    speaker: "Fenna",
    caption: "Two damaged signals resolve from the dark.",
    title: "Choose the First Recovery Route",
    consoleTitle: "Navigation Buffer Locked",
    story:
      "I found two reachable coordinates. One is an ally SOS ping. The other is a technical outpost with a prototype lattice in its inventory. We cannot arrive first at both.",
    objective:
      "Choose what the Kaine Alopex becomes first: a rescue vessel or a recovery platform. The second site will still exist, but something there will be lost.",
    starter: "// Navigation is waiting on your decision.",
    checks: [
      "SOS first saves an NPC ally and unlocks humane repair support.",
      "Outpost first recovers rare navigation tech before the antagonist does.",
      "The unchosen site becomes aftermath, evidence, and consequence.",
    ],
  },
  routeRun: {
    speaker: "Fenna",
    caption: "Fenna pilots. You keep the wounded ship alive.",
    title: "Route in Progress",
    consoleTitle: "Live Navigation Feed",
    story: "",
    objective:
      "Watch the route resolve. Fenna handles flight; your repaired systems decide whether she can keep the ship stable.",
    starter: "// Fenna has control. Monitoring route outcome...",
    checks: [
      "Life support remains stable.",
      "Fenna's restored logic keeps scrubbers cycling.",
      "Your first destination changes the available upgrade path.",
    ],
  },
  complete: {
    speaker: "Route Consequence",
    caption: "The first branch has changed the Kaine Alopex.",
    title: "Demo Slice Complete",
    consoleTitle: "Recovered Upgrade",
    story: "",
    objective:
      "This vertical slice proves the core loop: code repairs a system, Fenna wakes, and story choices alter ship capability.",
    starter: "",
    checks: [
      "Reset the demo to try the other route.",
      "The next engine milestone can add more repair types and mission hazards.",
      "The same coding concepts can stay intact while story upgrades branch.",
    ],
  },
};

const cutscenes = {
  intro: {
    scene: "wreck",
    location: "Emergency Deck / Kaine Alopex",
    lines: [
      {
        speaker: "Automated Alert",
        character: "alert",
        text: "Atmospheric scrubbers offline. Carbon dioxide accumulation critical.",
      },
      {
        speaker: "Engineer",
        character: "engineer",
        text: "Backup console. Still powered. If the interface parser survived, I can rebuild enough structure to make life support listen.",
      },
      {
        speaker: "Automated Alert",
        character: "alert",
        text: "Manual reconstruction required. Enter system markup.",
      },
    ],
  },
  fennaBoot: {
    scene: "fenna",
    location: "Core Memory Chamber",
    lines: [
      {
        speaker: "Unknown Voice",
        character: "fenna",
        text: "...I know that command path.",
      },
      {
        speaker: "Fenna",
        character: "fenna",
        text: "I know your voice. I do not know your name. That feels wrong.",
      },
      {
        speaker: "Engineer",
        character: "engineer",
        text: "Fenna. You are still here.",
      },
      {
        speaker: "Fenna",
        character: "fenna",
        text: "Part of me is. Please patch the scrubber logic before I lose the cycle again.",
      },
    ],
  },
  firstChoice: {
    scene: "choice",
    location: "Recovered Navigation Map",
    lines: [
      {
        speaker: "Fenna",
        character: "fenna",
        text: "Two reachable signals. One is a person. One is a machine.",
      },
      {
        speaker: "Fenna",
        character: "fenna",
        text: "If we answer the SOS first, we may lose the outpost technology. If we chase the outpost first, the heartbeat in that signal may stop.",
      },
      {
        speaker: "Engineer",
        character: "engineer",
        text: "Then the first repair was only the easy choice.",
      },
    ],
  },
  sosStart: {
    scene: "sos",
    location: "Lunar Debris Field",
    lines: [
      {
        speaker: "Fenna",
        character: "fenna",
        text: "The SOS is weaker than it was. I am plotting a narrow burn through the debris.",
      },
      {
        speaker: "Engineer",
        character: "engineer",
        text: "No manual flight from me. Keep us moving and I will keep your systems awake.",
      },
    ],
  },
  outpostStart: {
    scene: "outpost",
    location: "Kestrel Relay Outpost",
    lines: [
      {
        speaker: "Fenna",
        character: "fenna",
        text: "The outpost is broadcasting a dead carrier tone. Someone else is accelerating toward it.",
      },
      {
        speaker: "Engineer",
        character: "engineer",
        text: "Then we get there first, recover what we can, and learn who is following us.",
      },
    ],
  },
  sosComplete: {
    scene: "sos",
    location: "Med-Pod Signal Recovered",
    lines: [
      {
        speaker: "Survivor",
        character: "survivor",
        text: "You came back for a voice in static. That means the Alopex is not only a weapon.",
      },
      {
        speaker: "Fenna",
        character: "fenna",
        text: "The survivor gave us a med-drone protocol. I can stabilize crew systems during future emergencies.",
      },
      {
        speaker: "Fenna",
        character: "fenna",
        text: "The outpost will be stripped before we arrive. I am... sorry. I am also glad we came here first.",
      },
    ],
  },
  outpostComplete: {
    scene: "outpost",
    location: "Prototype Lattice Recovered",
    lines: [
      {
        speaker: "Fenna",
        character: "fenna",
        text: "The navigation lattice is ours. I can see routes that were hidden from my damaged map.",
      },
      {
        speaker: "Unknown Vessel",
        character: "antagonist",
        text: "Unregistered recovery complete. Marking Kaine Alopex as active.",
      },
      {
        speaker: "Engineer",
        character: "engineer",
        text: "They know we are alive. The SOS becomes a journal now, not a rescue.",
      },
    ],
  },
};

const els = {
  canvas: document.querySelector("#starfield"),
  sceneCaption: document.querySelector("#scene-caption"),
  speakerTag: document.querySelector("#speaker-tag"),
  storyText: document.querySelector("#story-text"),
  objectiveTitle: document.querySelector("#objective-title"),
  objectiveCopy: document.querySelector("#objective-copy"),
  objectiveChecks: document.querySelector("#objective-checks"),
  consoleTitle: document.querySelector("#console-title"),
  codeInput: document.querySelector("#code-input"),
  runButton: document.querySelector("#run-button"),
  resetButton: document.querySelector("#reset-button"),
  feedback: document.querySelector("#feedback"),
  choicePanel: document.querySelector("#choice-panel"),
  co2Readout: document.querySelector("#co2-readout"),
  scrubberReadout: document.querySelector("#scrubber-readout"),
  fennaReadout: document.querySelector("#fenna-readout"),
  routeReadout: document.querySelector("#route-readout"),
  cutsceneLayer: document.querySelector("#cutscene-layer"),
  cutsceneFrame: document.querySelector(".cutscene-frame"),
  cutsceneLocation: document.querySelector("#cutscene-location"),
  cutscenePortrait: document.querySelector("#cutscene-portrait"),
  cutsceneSpeaker: document.querySelector("#cutscene-speaker"),
  cutsceneText: document.querySelector("#cutscene-text"),
  cutsceneAdvance: document.querySelector("#cutscene-advance"),
};

const ctx = els.canvas.getContext("2d");
let activeCutscene = null;
const stars = Array.from({ length: 150 }, () => ({
  x: Math.random() * els.canvas.width,
  y: Math.random() * els.canvas.height,
  z: 0.2 + Math.random() * 1.2,
  size: 0.5 + Math.random() * 2,
}));

function loadGame() {
  const saved = localStorage.getItem("kaine-alopex-demo");
  if (!saved) return;

  try {
    Object.assign(state, JSON.parse(saved));
    normalizeState();
  } catch {
    localStorage.removeItem("kaine-alopex-demo");
  }
}

function normalizeState() {
  if (!state.cutscenesPlayed || typeof state.cutscenesPlayed !== "object") {
    state.cutscenesPlayed = {};
  }
}

function saveGame() {
  localStorage.setItem("kaine-alopex-demo", JSON.stringify(state));
}

function renderScene() {
  const scene = scenes[state.stage];
  els.speakerTag.textContent = scene.speaker;
  els.sceneCaption.textContent = scene.caption;
  els.storyText.textContent = getStoryText(scene);
  els.objectiveTitle.textContent = scene.title;
  els.objectiveCopy.textContent = scene.objective;
  els.consoleTitle.textContent = scene.consoleTitle;
  els.codeInput.value = getStarterText(scene);
  els.codeInput.disabled = ["choice", "routeRun", "complete"].includes(state.stage);
  els.runButton.disabled = ["choice", "routeRun", "complete"].includes(state.stage);
  els.runButton.textContent = state.stage === "lifeSupport" ? "Run Repair" : "Run Logic";
  els.choicePanel.classList.toggle("hidden", state.stage !== "choice");
  els.feedback.textContent = "";

  els.objectiveChecks.innerHTML = "";
  scene.checks.forEach((check) => {
    const item = document.createElement("li");
    item.textContent = check;
    els.objectiveChecks.append(item);
  });

  updateReadouts();
}

function maybePlayStageCutscene() {
  if (state.stage === "lifeSupport") {
    playCutscene("intro");
  } else if (state.stage === "jsEmergency") {
    playCutscene("fennaBoot");
  } else if (state.stage === "choice") {
    playCutscene("firstChoice");
  } else if (state.stage === "routeRun" && state.route) {
    playCutscene(state.route === "sos" ? "sosStart" : "outpostStart");
  } else if (state.stage === "complete" && state.route) {
    playCutscene(state.route === "sos" ? "sosComplete" : "outpostComplete");
  }
}

function playCutscene(id, onComplete) {
  if (!cutscenes[id] || state.cutscenesPlayed[id]) {
    onComplete?.();
    return;
  }

  const cutscene = cutscenes[id];
  activeCutscene = {
    id,
    cutscene,
    lineIndex: 0,
    charIndex: 0,
    typed: false,
    onComplete,
    timer: null,
  };

  document.body.classList.add("cutscene-open");
  els.cutsceneLayer.classList.remove("hidden");
  els.cutsceneFrame.dataset.scene = cutscene.scene;
  els.cutsceneLocation.textContent = cutscene.location;
  renderCutsceneLine();
}

function renderCutsceneLine() {
  const line = activeCutscene.cutscene.lines[activeCutscene.lineIndex];
  activeCutscene.charIndex = 0;
  activeCutscene.typed = false;
  els.cutsceneSpeaker.textContent = line.speaker;
  els.cutscenePortrait.dataset.character = line.character;
  els.cutsceneText.textContent = "";
  els.cutsceneAdvance.textContent = "Skip";
  typeCutsceneText();
}

function typeCutsceneText() {
  if (!activeCutscene) return;

  const line = activeCutscene.cutscene.lines[activeCutscene.lineIndex];
  els.cutsceneText.textContent = line.text.slice(0, activeCutscene.charIndex);
  activeCutscene.charIndex += 1;

  if (activeCutscene.charIndex <= line.text.length) {
    activeCutscene.timer = setTimeout(typeCutsceneText, 22);
    return;
  }

  activeCutscene.typed = true;
  els.cutsceneAdvance.textContent = activeCutscene.lineIndex === activeCutscene.cutscene.lines.length - 1
    ? "Close"
    : "Continue";
}

function advanceCutscene() {
  if (!activeCutscene) return;

  const line = activeCutscene.cutscene.lines[activeCutscene.lineIndex];
  if (!activeCutscene.typed) {
    clearTimeout(activeCutscene.timer);
    els.cutsceneText.textContent = line.text;
    activeCutscene.typed = true;
    els.cutsceneAdvance.textContent = activeCutscene.lineIndex === activeCutscene.cutscene.lines.length - 1
      ? "Close"
      : "Continue";
    return;
  }

  activeCutscene.lineIndex += 1;
  if (activeCutscene.lineIndex < activeCutscene.cutscene.lines.length) {
    renderCutsceneLine();
    return;
  }

  closeCutscene();
}

function closeCutscene() {
  const completed = activeCutscene;
  state.cutscenesPlayed[completed.id] = true;
  activeCutscene = null;
  els.cutsceneLayer.classList.add("hidden");
  document.body.classList.remove("cutscene-open");
  saveGame();
  completed.onComplete?.();
}

function getStoryText(scene) {
  if (state.stage === "complete") {
    if (state.route === "sos") {
      return "You arrive before the SOS goes quiet. The survivor gives Fenna a patched med-drone protocol: she can now stabilize crew systems during missions. The outpost will be stripped by the time you reach it.";
    }

    return "You reach the outpost first and recover the navigation lattice. Fenna can now predict hidden routes. The SOS will become a recovered journal instead of a rescue.";
  }

  if (state.stage !== "routeRun") return scene.story;

  if (state.route === "sos") {
    return "The SOS resolves into a failing med-pod beacon on a nearby moon. Fenna sounds almost scared when she says there is still one heartbeat in the signal.";
  }

  return "The outpost answers with a dead carrier tone. Fenna detects another vessel burning toward the same coordinates. We are faster only if the lattice is still there.";
}

function getStarterText(scene) {
  if (state.stage === "complete") {
    return state.route === "sos"
      ? "upgrade: medDroneProtocol\nfenna.trait += 'protective'"
      : "upgrade: navigationLattice\nfenna.trait += 'analytical'";
  }

  return scene.starter;
}

function updateReadouts() {
  els.co2Readout.textContent = `${Math.max(12, Math.round(state.co2))}%`;
  els.scrubberReadout.textContent = state.scrubbersOnline ? "Cycling" : "Offline";
  els.fennaReadout.textContent = state.fennaStatus;
  els.routeReadout.textContent = state.route ? routeLabel(state.route) : "None";
}

function routeLabel(route) {
  return route === "sos" ? "SOS Ping" : "Outpost";
}

function validateLifeSupport(markup) {
  const doc = new DOMParser().parseFromString(markup, "text/html");
  const section = doc.querySelector("#life-support");
  const scrubber = section?.querySelector("module.co2-scrubber");
  const monitor = section?.querySelector("module.oxygen-monitor");
  return Boolean(section && scrubber && monitor);
}

function validateEmergencyLogic(code) {
  let scrubCallsHigh = 0;
  let scrubCallsLow = 0;
  const createLifeSupport = (onScrub) => ({
    scrub: onScrub,
  });

  try {
    const program = new Function("co2", "lifeSupport", `"use strict";\n${code}`);
    program({ level: 83 }, createLifeSupport(() => scrubCallsHigh += 1));
    program({ level: 25 }, createLifeSupport(() => scrubCallsLow += 1));
  } catch {
    return false;
  }

  return /\bif\s*\(/.test(code) && scrubCallsHigh > 0 && scrubCallsLow === 0;
}

function handleRun() {
  if (state.stage === "lifeSupport") {
    if (!validateLifeSupport(els.codeInput.value)) {
      els.feedback.textContent = "The console rejects the structure. Check the section id and both module classes.";
      return;
    }

    state.scrubbersOnline = true;
    state.co2 = 62;
    state.fennaStatus = "Booting";
    state.stage = "jsEmergency";
    saveGame();
    renderScene();
    els.feedback.textContent = "Scrubbers accepted. A second voice is trying to wake.";
    playCutscene("fennaBoot");
    return;
  }

  if (state.stage === "jsEmergency") {
    if (!validateEmergencyLogic(els.codeInput.value)) {
      els.feedback.textContent = "Fenna needs an if statement that scrubs at high CO2 but stays quiet when levels are safe.";
      return;
    }

    state.co2 = 38;
    state.fennaStatus = "Fragmented";
    state.stage = "choice";
    saveGame();
    renderScene();
    els.feedback.textContent = "Emergency logic restored. Fenna is online.";
    playCutscene("firstChoice");
  }
}

function chooseRoute(route) {
  state.route = route;
  state.routeTimer = 0;
  state.endingShown = false;
  state.stage = "routeRun";
  state.fennaStatus = route === "sos" ? "Protective" : "Analytical";
  saveGame();
  renderScene();
  playCutscene(route === "sos" ? "sosStart" : "outpostStart");
}

function finishRoute() {
  if (state.endingShown) return;
  state.endingShown = true;
  state.stage = "complete";
  saveGame();
  renderScene();
  els.feedback.textContent = "Reset the demo to try the other route.";
  playCutscene(state.route === "sos" ? "sosComplete" : "outpostComplete");
}

function resetGame() {
  localStorage.removeItem("kaine-alopex-demo");
  Object.assign(state, {
    stage: "lifeSupport",
    co2: 83,
    scrubbersOnline: false,
    fennaStatus: "Silent",
    route: null,
    routeTimer: 0,
    endingShown: false,
    cutscenesPlayed: {},
  });
  renderScene();
  playCutscene("intro");
}

function drawShip(cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = state.scrubbersOnline ? "#5fffd7" : "#ffbd5a";
  ctx.fillStyle = "rgba(10, 18, 22, 0.92)";
  ctx.lineWidth = 3;

  ctx.beginPath();
  ctx.moveTo(0, -42);
  ctx.lineTo(34, 35);
  ctx.lineTo(8, 24);
  ctx.lineTo(0, 44);
  ctx.lineTo(-8, 24);
  ctx.lineTo(-34, 35);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = state.fennaStatus === "Silent" ? "#52636a" : "#8ee8ff";
  ctx.beginPath();
  ctx.arc(0, -8, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawRouteBeacon(time) {
  if (!state.route) return;

  const x = state.route === "sos" ? 160 : els.canvas.width - 160;
  const y = 120 + Math.sin(time / 500) * 12;
  ctx.save();
  ctx.strokeStyle = state.route === "sos" ? "#7cff9d" : "#ffc857";
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 34 + Math.sin(time / 280) * 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function animate(time = 0) {
  ctx.clearRect(0, 0, els.canvas.width, els.canvas.height);
  const speed = state.stage === "routeRun" ? 3.5 : 1.1;
  const centerX = els.canvas.width / 2 + Math.sin(time / 900) * 18;
  const centerY = els.canvas.height / 2 + Math.cos(time / 1100) * 10;

  const gradient = ctx.createLinearGradient(0, 0, els.canvas.width, els.canvas.height);
  gradient.addColorStop(0, "#050707");
  gradient.addColorStop(0.5, "#10251f");
  gradient.addColorStop(1, "#090d11");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, els.canvas.width, els.canvas.height);

  stars.forEach((star) => {
    star.y += speed * star.z;
    if (star.y > els.canvas.height + 10) {
      star.y = -10;
      star.x = Math.random() * els.canvas.width;
      star.z = 0.2 + Math.random() * 1.2;
    }
    ctx.fillStyle = `rgba(214, 255, 241, ${0.35 + star.z * 0.35})`;
    ctx.fillRect(star.x, star.y, star.size, star.size * (state.stage === "routeRun" ? 3 : 1));
  });

  drawRouteBeacon(time);
  drawShip(centerX, centerY);

  if (state.scrubbersOnline && state.co2 > 26) {
    state.co2 -= state.stage === "routeRun" ? 0.035 : 0.01;
    updateReadouts();
  }

  if (state.stage === "routeRun" && !activeCutscene) {
    state.routeTimer += 1;
    if (state.routeTimer > 360) finishRoute();
  }

  requestAnimationFrame(animate);
}

els.runButton.addEventListener("click", handleRun);
els.resetButton.addEventListener("click", resetGame);
els.choicePanel.addEventListener("click", (event) => {
  const button = event.target.closest("[data-route]");
  if (!button) return;
  chooseRoute(button.dataset.route);
});
els.cutsceneAdvance.addEventListener("click", advanceCutscene);
els.cutsceneLayer.addEventListener("click", (event) => {
  if (event.target === els.cutsceneLayer) advanceCutscene();
});
document.addEventListener("keydown", (event) => {
  if (!activeCutscene) return;
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    advanceCutscene();
  }
});

loadGame();
normalizeState();
renderScene();
animate();
maybePlayStageCutscene();
