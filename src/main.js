// Pollinations API Gateway: https://gen.pollinations.ai
import {
    PETE_ROSTER,
    PETE_TAGLINES,
    HOME_TAGLINES,
    buildFightBill,
    makeChallengerFromBill,
    deriveAdaptation,
    simulateBillFight,
    makeFighter,
    makeChallenger,
    simulateFight,
    validateContenderLine,
} from "./engine.js?v=circuit13";
import { connectPollinations, disconnectPollinations, getAccessToken, takeDraft } from "./auth.js?v=circuit6";
import { forgeFighter, loadFighterAvatar, generateCustomBill, generateCustomEdges } from "./pollinations.js?v=circuit18";
import { isSoundEnabled, toggleSound, playBell, playHit, playExploit, playMiss, playWin, playLoss } from "./audio.js?v=circuit6";
import { unknowns, petes, venues, unknownPortrait, petePortrait, venueScenery, uiIcon } from "./offline-art.js?v=circuit14";
import { encodeBillTape, decodeTape } from "./tape.js?v=circuit1";

const $ = (selector) => document.querySelector(selector);
const lineInput = $("#fighter-line");
const count = $("[data-count]");
const billCount = $("[data-bill-count]");
const billPeteName = $("[data-bill-pete-name]");
const billPeteHabit = $("[data-bill-pete-habit]");
const billRuleVenue = $("[data-bill-rule-venue]");
const billRuleTitle = $("[data-bill-rule-title]");
const billRuleDesc = $("[data-bill-rule-desc]");
const billEdgesWrap = $("[data-bill-edges]");
const billEdgeKind = $("[data-bill-edge-kind]");
const billEdgeSummary = $("[data-bill-edge-summary]");
const cycleBillButton = $('[data-action="cycle-bill"]');
const rollBillButton = $('[data-action="roll-bill"]');
const cutmanButton = $('[data-action="cutman-edges"]');
const betweenEdgesWrap = $("[data-between-edges]");
const betweenEdgeChips = $("[data-between-edge-chips]");
const homeLookBadge = $("[data-home-look]");
const awayLookBadge = $("[data-away-look]");
const stageAwayName = $("[data-stage-away-name]");
const form = $("[data-fighter-form]");
const submitButton = form.querySelector("[type='submit']");
const status = $("[data-status]");

function showRequestError(error, fallback) {
    status.textContent = error instanceof Error ? error.message : fallback;
    if (!error?.fixUrl) return;
    const link = document.createElement("a");
    link.href = error.fixUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Open Pollinations billing";
    status.append(" ", link);
}

const fightPanel = $("[data-fight-panel]");
const dossierGrid = $("[data-dossier-grid]");
const ringPreparation = $("[data-ring-preparation]");
const ringStep = $("[data-ring-step]");
const boutResult = $("[data-bout-result]");
const tapeEmpty = $("[data-tape-empty]");
const tapeLog = $("[data-tape-log]");
const roundLog = $("[data-round-log]");
const roundFeed = $("[data-round-feed]");
const cornerBreak = $("[data-corner-break]");
const cornerHeading = $("#corner-heading");
const cornerMood = $("[data-corner-mood]");
const reserveDistraction = $("[data-reserve-distraction]");
const reserveInput = reserveDistraction.querySelector("input");
const resultNavigation = $("[data-result-navigation]");
const resultTitle = $("[data-result-title]");
const fightPhase = $("[data-fight-phase]");
const connectButton = $("[data-action='connect']");
const soundToggle = $("[data-action='toggle-sound']");
const soundLabel = $("[data-sound-label]");
const authState = $("[data-auth-state]");
const howDialog = $("[data-how-dialog]");
const startFightButton = $("[data-action='start-fight']");
const returnCornerButton = $("[data-action='return-corner']");
const shareButton = $("[data-action='share']");
const seriesStamp = $("[data-series-stamp]");
const matchmakerSub = $("[data-matchmaker-sub]");
const homeHpVal = $("[data-home-hp-val]");
const homeHpBar = $("[data-home-hp-bar]");
const awayHpVal = $("[data-away-hp-val]");
const awayHpBar = $("[data-away-hp-bar]");
const zoomDialog = $("[data-zoom-dialog]");
const zoomMedia = $("[data-zoom-media]");
const zoomName = $("[data-zoom-name]");
const zoomTag = $("[data-zoom-tag]");
const closeZoomButton = $("[data-action='close-zoom']");
const homeAvatar = $("[data-home-avatar]");
const awayAvatar = $("[data-away-avatar]");
const stageHomeArt = $("[data-stage-home-art]");
const stageAwayArt = $("[data-stage-away-art]");
const homeMark = $("[data-home-mark]");
const homeRingName = $(".corner-home .corner-label b");
const ringScenery = $("[data-ring-scenery]");
const stageVenue = $("[data-stage-venue]");
const challengerName = $("[data-challenger-name]");
const challengerTraits = $("[data-challenger-traits]");
const challengerMoves = $("[data-challenger-moves]");
const seriesRecap = $("[data-series-recap]");
const liveCorners = Object.fromEntries(
    [...document.querySelectorAll("[data-live-corner]")].map((panel) => [
        panel.dataset.liveCorner,
        {
            portrait: panel.querySelector("[data-live-portrait]"),
            name: panel.querySelector("[data-live-name]"),
            hp: panel.querySelector("[data-live-hp]"),
            meter: panel.querySelector("meter"),
            power: panel.querySelector("[data-live-power]"),
            guard: panel.querySelector("[data-live-guard]"),
            speed: panel.querySelector("[data-live-speed]"),
            fatigue: panel.querySelector("[data-live-fatigue]"),
        },
    ]),
);
const boutStripLeft = $("[data-bout-strip-left]");
const boutStripRight = $("[data-bout-strip-right]");
const stageMark = $("[data-stage-mark]");
const stageCaption = $("[data-stage-caption]");
const boutFooterLeft = $("[data-bout-footer-left]");
const boutFooterRight = $("[data-bout-footer-right]");
const forgePanel = $("[data-forge-panel]");
const forgeHeading = $("[data-forge-heading]");
const forgeStep = $("[data-forge-step]");
const forgeMessages = [
    "Weighing the contender and testing the gloves…",
    "Signing three moves with the promoter…",
    "Setting the opening odds…",
];
let forgeTimer = null;

const MAX_BOUTS = 3;
let boutNumber = 1;
const seriesResults = [];
let fightInProgress = false;
let draftRequest = "";
let currentLine = "";
let currentFighter = null;
let lastFightTape = null;
let petePortraitFighter = null;
let cornerSketch = null;

const artSets = { unknown: unknowns, pete: petes, venue: venues };
const openingArtwork = pickOpeningArtwork();
let artwork = openingArtwork;

function pickOpeningArtwork() {
    const storageKey = "basement-circuit:last-ring-art";
    let last;
    try {
        last = JSON.parse(sessionStorage.getItem(storageKey));
    } catch {}
    const chosen = Object.fromEntries(Object.entries(artSets).map(([part, options]) => {
        const pool = options.filter((option) => option.id !== last?.[part]);
        return [part, pool[Math.floor(Math.random() * pool.length)]];
    }));
    try {
        sessionStorage.setItem(storageKey, JSON.stringify(artworkIds(chosen)));
    } catch {}
    return chosen;
}

function artworkIds(selection) {
    return Object.fromEntries(Object.entries(selection).map(([part, item]) => [part, item.id]));
}

function randomSeed32() {
    return crypto.getRandomValues(new Uint32Array(1))[0];
}

let currentPeteIndex = Math.floor(Math.random() * PETE_ROSTER.length);
let activeBill = buildFightBill(artwork.venue.id, currentPeteIndex, randomSeed32());
let selectedEdgeId = activeBill.edges[0].id;
let seriesBill = null;
let seriesEdgeId = selectedEdgeId;
let edgeSpent = false;
let adaptation = null;
let legacyReplayState = null;

function renderVenue() {
    const { id, name, accent, wall, floor } = artwork.venue;
    const stage = ringScenery.parentElement;
    stage.dataset.venue = id;
    stage.closest(".bout").setAttribute("aria-label", `Current challenger at ${name}`);
    stage.style.setProperty("--venue-accent", accent);
    stage.style.setProperty("--venue-wall", wall);
    stage.style.setProperty("--venue-floor", floor);
    ringScenery.innerHTML = venueScenery(artwork.venue);
    stageVenue.textContent = name;
}

function renderOpeningArtwork(silhouette = activeBill.pete.silhouette) {
    renderVenue();
    homeRingName.textContent = artwork.unknown.name;
    homeMark.textContent = "";
    stageHomeArt.replaceChildren(homeMark);
    stageHomeArt.insertAdjacentHTML("beforeend", unknownPortrait(artwork.unknown));
    stageAwayArt.innerHTML = petePortrait(artwork.pete, silhouette);
    if (stageAwayName) stageAwayName.textContent = activeBill.pete.name.toUpperCase();
}

function renderEdgeButtons(container, edges, chosenId, disabled, onPick) {
    container.replaceChildren(...edges.map((edge) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "edge-chip";
        button.setAttribute("role", "radio");
        button.setAttribute("aria-checked", String(edge.id === chosenId));
        button.disabled = disabled;
        button.textContent = edge.name;
        button.title = edge.summary;
        button.addEventListener("click", () => onPick(edge.id));
        return button;
    }));
}

function renderFightBill() {
    const { pete, rule, edges } = activeBill;
    const isCustom = pete.id.startsWith("ai-pete-");
    if (billCount) {
        billCount.textContent = isCustom
            ? "✦ CUSTOM BILL"
            : `BILL ${String(currentPeteIndex + 1).padStart(2, "0")} / ${String(PETE_ROSTER.length).padStart(2, "0")}`;
    }
    if (billPeteName) billPeteName.textContent = pete.name;
    if (billPeteHabit) billPeteHabit.textContent = pete.habit;
    if (billRuleVenue) billRuleVenue.textContent = artwork.venue.name.toUpperCase();
    if (billRuleTitle) billRuleTitle.textContent = rule.title;
    if (billRuleDesc) billRuleDesc.textContent = rule.description;

    const activeEdge = edges.find((edge) => edge.id === selectedEdgeId) || edges[0];
    selectedEdgeId = activeEdge.id;
    if (billEdgeKind) billEdgeKind.textContent = activeEdge.kind === "active" ? "1/SERIES CALL" : "PASSIVE";
    if (billEdgeSummary) billEdgeSummary.textContent = activeEdge.summary;

    const locked = Boolean(draftRequest || currentFighter);
    renderEdgeButtons(billEdgesWrap, edges, selectedEdgeId, locked, (edgeId) => {
        if (draftRequest || currentFighter) return;
        selectedEdgeId = edgeId;
        renderFightBill();
    });
    if (!currentFighter) {
        if (stageAwayName) stageAwayName.textContent = pete.name.toUpperCase();
        stageAwayArt.innerHTML = petePortrait(artwork.pete, pete.silhouette);
    }
    syncDraftControls();
}

function syncDraftControls() {
    const locked = Boolean(draftRequest || currentFighter);
    cycleBillButton.disabled = locked;
    rollBillButton.disabled = locked;
    cutmanButton.disabled = locked || lineInput.value.trim().length < 3;
    for (const chip of billEdgesWrap.querySelectorAll(".edge-chip")) chip.disabled = locked;
    submitButton.disabled = locked;
    lineInput.readOnly = draftRequest === "forge" || Boolean(currentFighter);
}

function randomizeTaglines(preserveHomeIfDossier = false) {
    if (awayLookBadge) {
        awayLookBadge.textContent = PETE_TAGLINES[Math.floor(Math.random() * PETE_TAGLINES.length)];
    }
    if (homeLookBadge && (!preserveHomeIfDossier || !currentFighter)) {
        homeLookBadge.textContent = HOME_TAGLINES[Math.floor(Math.random() * HOME_TAGLINES.length)];
    }
}

const draft = takeDraft();
if (draft) {
    lineInput.value = draft;
    count.textContent = String(draft.length);
}

lineInput.addEventListener("input", () => {
    count.textContent = String(lineInput.value.length);
    status.textContent = "";
    syncDraftControls();
});

cycleBillButton?.addEventListener("click", () => {
    if (draftRequest || currentFighter) return;
    currentPeteIndex = (currentPeteIndex + 1) % PETE_ROSTER.length;
    activeBill = buildFightBill(artwork.venue.id, currentPeteIndex, randomSeed32());
    selectedEdgeId = activeBill.edges[0].id;
    status.textContent = "";
    renderFightBill();
});

rollBillButton?.addEventListener("click", async () => {
    if (draftRequest || currentFighter) return;
    const token = getAccessToken();
    if (!token) {
        status.textContent = "Connect Pollinations to roll a custom bill.";
        connectButton.focus({ preventScroll: true });
        return;
    }
    draftRequest = "bill";
    syncDraftControls();
    const labelSpan = rollBillButton.querySelector("span");
    if (labelSpan) labelSpan.textContent = "ROLLING…";
    status.textContent = "Drawing a fresh challenger and ring rule…";
    try {
        activeBill = await generateCustomBill(token, artwork.venue);
        selectedEdgeId = activeBill.edges[0].id;
        status.textContent = `${activeBill.pete.name} signed onto tonight’s bill.`;
        renderFightBill();
    } catch (err) {
        showRequestError(err, "Couldn’t reach the matchmaker.");
    } finally {
        draftRequest = "";
        if (labelSpan) labelSpan.textContent = "✦ ROLL NEW BILL";
        syncDraftControls();
    }
});

cutmanButton?.addEventListener("click", async () => {
    if (draftRequest || currentFighter) return;
    const line = lineInput.value.trim().replace(/\s+/g, " ");
    const validation = validateContenderLine(line);
    if (!validation.ok) {
        status.textContent = validation.reason;
        lineInput.focus({ preventScroll: true });
        return;
    }
    const token = getAccessToken();
    if (!token) {
        status.textContent = "Connect Pollinations to slip the cutman.";
        connectButton.focus({ preventScroll: true });
        return;
    }
    draftRequest = "cutman";
    syncDraftControls();
    const labelSpan = cutmanButton.querySelector("span");
    if (labelSpan) labelSpan.textContent = "TAILORING…";
    status.textContent = "Cutman’s wrapping custom tricks for your line…";
    try {
        const customEdges = await generateCustomEdges(token, line, activeBill);
        const backup = activeBill.edges.find((edge) => !edge.id.startsWith("ai-edge-")) || activeBill.edges[2];
        activeBill = { ...activeBill, edges: [...customEdges, backup] };
        selectedEdgeId = customEdges[0].id;
        status.textContent = "Two custom Corner Edges added to the bill.";
        renderFightBill();
    } catch (err) {
        showRequestError(err, "The cutman slipped away.");
    } finally {
        draftRequest = "";
        if (labelSpan) labelSpan.textContent = "✦ SLIP THE CUTMAN";
        syncDraftControls();
    }
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (draftRequest || currentFighter) return;
    const line = lineInput.value.trim().replace(/\s+/g, " ");
    const validation = validateContenderLine(line);
    if (!validation.ok) {
        status.textContent = validation.reason;
        status.scrollIntoView({ behavior: "smooth", block: "center" });
        lineInput.focus({ preventScroll: true });
        return;
    }
    const token = getAccessToken();
    draftRequest = "forge";
    syncDraftControls();
    submitButton.innerHTML = 'INKING CARD <span aria-hidden="true">✦</span>';
    form.setAttribute("aria-busy", "true");
    $(".home-art")?.classList.add("is-inking");
    forgeHeading.textContent = token ? "The Pollinations press is running…" : "The house artist is sketching…";
    let stepIndex = 0;
    forgeStep.textContent = forgeMessages[stepIndex];
    clearInterval(forgeTimer);
    forgeTimer = setInterval(() => {
        stepIndex = (stepIndex + 1) % forgeMessages.length;
        forgeStep.textContent = forgeMessages[stepIndex];
    }, 1800);
    forgePanel.hidden = false;
    forgePanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    status.textContent = "";
    let fighter;
    try {
        fighter = token
            ? await forgeFighter(line, token)
            : { ...makeFighter(line), name: artwork.unknown.name };
        if (fighter.dq) {
            status.textContent = fighter.reason || "The referee’s called a foul. Try a different contender.";
            return;
        }
    } catch (error) {
        if (error?.status === 401) disconnectPollinations();
        showRequestError(error, "The press lost the thread. Try again.");
        return;
    } finally {
        clearInterval(forgeTimer);
        forgePanel.hidden = true;
        $(".home-art")?.classList.remove("is-inking");
        draftRequest = "";
        form.setAttribute("aria-busy", "false");
        syncDraftControls();
        renderAuthState();
    }
    currentLine = line;
    legacyReplayState = null;
    seriesBill = activeBill;
    seriesEdgeId = selectedEdgeId;
    edgeSpent = false;
    adaptation = null;
    boutNumber = 1;
    seriesResults.length = 0;
    showDossier(line, fighter, Boolean(token));
    await prepareRing(fighter);
});

startFightButton.addEventListener("click", () => playFight());

returnCornerButton?.addEventListener("click", () => {
    if (boutNumber <= MAX_BOUTS && returnCornerButton.dataset.action === "return-corner") {
        fightPanel.scrollIntoView({ behavior: "smooth", block: "start" });
        randomizeTaglines(true);
        renderChallengerCard();
        renderBetweenEdgeSwitcher();
        startFightButton.disabled = false;
        returnCornerButton.disabled = true;
        startFightButton.focus({ preventScroll: true });
        if (homeHpVal && currentFighter) homeHpVal.textContent = `${currentFighter.maxHp} HP`;
        if (homeHpBar) homeHpBar.style.width = "100%";
        $("[data-fight-status]").textContent = "";
    } else {
        resetDraft();
    }
});

function resetDraft() {
    lineInput.readOnly = false;
    lineInput.value = "";
    count.textContent = "0";
    cycleBillButton.removeAttribute("title");
    rollBillButton.removeAttribute("title");
    form.setAttribute("aria-busy", "false");
    renderAuthState();
    currentFighter = null;
    legacyReplayState = null;
    boutNumber = 1;
    lastFightTape = null;
    edgeSpent = false;
    adaptation = null;
    petePortraitFighter = null;
    cornerSketch = null;
    betweenEdgesWrap.hidden = true;
    releasePortrait(homeAvatar);
    releasePortrait(awayAvatar);
    homeAvatar.replaceChildren();
    awayAvatar.replaceChildren();
    if (location.hash.startsWith("#fight=")) {
        history.replaceState(null, "", location.pathname + location.search);
    }
    fightPanel.hidden = true;
    boutResult.hidden = true;
    artwork = openingArtwork;
    currentPeteIndex = Math.floor(Math.random() * PETE_ROSTER.length);
    activeBill = buildFightBill(artwork.venue.id, currentPeteIndex, randomSeed32());
    selectedEdgeId = activeBill.edges[0].id;
    seriesBill = null;
    seriesEdgeId = selectedEdgeId;
    injectStatLabelIcons();
renderOpeningArtwork();
    renderFightBill();
    if (boutStripLeft) boutStripLeft.textContent = "TONIGHT’S MAIN EVENT";
    if (boutStripRight) {
        boutStripRight.textContent = "RULES: MOSTLY FAIR";
        boutStripRight.style.color = "";
    }
    if (stageMark) {
        stageMark.textContent = "VS";
        stageMark.className = "stage-mark";
    }
    if (stageCaption) {
        stageCaption.textContent = "SOMEONE HAS TO LOSE";
        stageCaption.className = "stage-caption";
    }
    if (boutFooterLeft) boutFooterLeft.textContent = "SEVEN ROUNDS OR A KNOCKOUT";
    if (boutFooterRight) boutFooterRight.textContent = "THE HOUSE TAKES NO RESPONSIBILITY";
    $(".corner-home")?.classList.remove("is-series-winner", "is-series-loser");
    $(".corner-away")?.classList.remove("is-series-winner", "is-series-loser");
    const healthStatus = $(".health-row span");
    if (healthStatus) {
        healthStatus.textContent = "WAITING ON THE INTRODUCTIONS";
        healthStatus.className = "";
    }
    if (seriesStamp) seriesStamp.textContent = "BOUT 01 / 03";
    if (matchmakerSub) matchmakerSub.textContent = "BOUT 01 / 03 · SEVEN ROUNDS";
    status.textContent = "";
    $("#top")?.scrollIntoView({ behavior: "smooth", block: "start" });
    lineInput.focus();
}

function renderBetweenEdgeSwitcher() {
    if (legacyReplayState || edgeSpent || boutNumber > MAX_BOUTS) {
        betweenEdgesWrap.hidden = true;
        return;
    }
    betweenEdgesWrap.hidden = false;
    renderEdgeButtons(betweenEdgeChips, seriesBill.edges, seriesEdgeId, false, (edgeId) => {
        seriesEdgeId = edgeId;
        selectedEdgeId = edgeId;
        renderBetweenEdgeSwitcher();
        renderFightBill();
    });
}

shareButton.addEventListener("click", shareFight);
$("[data-action='how']").addEventListener("click", showHowToPlay);
connectButton.addEventListener("click", async () => {
    if (getAccessToken()) {
        disconnectPollinations();
        renderAuthState();
        status.textContent = "Pollinations disconnected.";
        return;
    }
    try {
        await connectPollinations(lineInput.value.trim());
    } catch (error) {
        status.textContent = error instanceof Error ? error.message : "Couldn’t open Pollinations sign-in.";
    }
});

function makeTrait(label, value) {
    const card = document.createElement("div");
    const head = document.createElement("div");
    const icon = document.createElement("span");
    const name = document.createElement("span");
    const trait = document.createElement("b");
    const kindKey = label.toLowerCase();
    card.className = `trait-card trait-${kindKey}`;
    head.className = "trait-head";
    icon.className = "trait-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = uiIcon(kindKey);
    name.textContent = label;
    head.append(icon, name);
    if (["Power", "Speed", "Guard"].includes(label)) {
        const num = Math.max(1, Math.min(8, Math.round(Number(value)) || 1));
        const pips = Array.from({ length: 8 }, (_, i) => `<i class="${i < num ? "pip-on" : "pip-off"}"></i>`).join("");
        trait.className = "trait-stat-row";
        trait.innerHTML = `<span class="stat-val">${num}</span><span class="stat-pips" aria-hidden="true">${pips}</span>`;
    } else {
        const text = String(value || "").trim();
        trait.textContent = text ? text[0].toLocaleUpperCase("en-GB") + text.slice(1) : "";
    }
    card.append(head, trait);
    return card;
}

function renderMoveChips(container, moves = []) {
    if (!container) return;
    container.replaceChildren(...moves.map((move) => {
        const chip = document.createElement("span");
        const kind = ["strike", "feint", "trick", "brace"].includes(move?.kind) ? move.kind : "strike";
        const icon = document.createElement("span");
        const label = document.createElement("span");
        const badge = document.createElement("small");
        chip.className = "move-chip";
        chip.dataset.kind = kind;
        icon.innerHTML = uiIcon(kind);
        label.textContent = move.name.toLocaleLowerCase("en-GB").replace(/\b\p{L}/gu, (letter) => letter.toLocaleUpperCase("en-GB"));
        badge.textContent = kind.toUpperCase();
        chip.append(icon.firstElementChild, label, badge);
        return chip;
    }));
}

function injectStatLabelIcons() {
    for (const el of document.querySelectorAll("[data-stat-label]")) {
        const kind = el.dataset.statLabel;
        if (!el.querySelector(".ui-icon")) {
            el.insertAdjacentHTML("afterbegin", uiIcon(kind));
        }
    }
}

function fighterStyle(line, look = "") {
    const text = `${line} ${look}`.toLocaleLowerCase("en-GB");
    const styles = [
        ["shell", /\b(turtle|tortoise|shell|armadillo)\b/, "SHELL"],
        ["wing", /\b(bird|pigeon|owl|hawk|wing|feather|flying)\b/, "WING"],
        ["machine", /\b(robot|android|machine|clockwork|mechanical|automaton)\b/, "GEAR"],
        ["spectre", /\b(ghost|haunted|spirit|phantom|spectre|specter|wraith)\b/, "WISP"],
        ["deep", /\b(fish|shark|whale|octopus|submarine|ocean|sea)\b/, "DEEP"],
    ];
    const match = styles.find(([, pattern]) => pattern.test(text));
    return match ? [match[0], match[2]] : ["corner", "CORNER"];
}

function releasePortrait(avatar) {
    const image = avatar.querySelector("img");
    if (image?.src.startsWith("blob:")) URL.revokeObjectURL(image.src);
}

function renderContenderPortrait() {
    releasePortrait(homeAvatar);
    stageHomeArt.replaceChildren(homeMark);
    stageHomeArt.insertAdjacentHTML("beforeend", unknownPortrait(artwork.unknown));
    homeAvatar.replaceChildren(cropPortrait(stageHomeArt.querySelector("svg")));
    resetPortraitCheck(false);
}

function cropPortrait(portrait) {
    const closeUp = portrait.cloneNode(true);
    closeUp.setAttribute("viewBox", "35 4 150 150");
    return closeUp;
}

function resetPortraitCheck(isPete) {
    const panel = $(isPete ? '[data-portrait-check="away"]' : '[data-portrait-check="home"]');
    panel.querySelector("[data-portrait-status]").textContent = "";
    const details = panel.querySelector("details");
    details.hidden = true;
    details.open = false;
    details.querySelector("ul").replaceChildren();
    panel.querySelector("[data-portrait-retry]").hidden = true;
    return panel;
}

const portraitProblems = {
    moderation: "Pollinations blocked the image under its content policy.",
    network: "The image request could not reach Pollinations.",
    timeout: "The image request timed out.",
    unreadable: "Pollinations returned an unreadable image.",
};

function portraitProblem({ problem, status: code }) {
    if (problem) return portraitProblems[problem];
    if (code === 401) return "Session rejected. Reconnect to retry.";
    if (code === 402) return "Balance could not cover the image.";
    if (code === 403) return "Access denied for the image request.";
    if (code === 429) return "Rate-limited. Wait a moment before retrying.";
    if (code >= 500) return "Image service unavailable.";
    return `Image rejected (HTTP ${code}).`;
}

function showPortraitFailure(panel, attempts) {
    const last = attempts.at(-1);
    panel.querySelector("[data-portrait-status]").textContent = `${portraitProblem(last)} Showing house sketch.`;
    const details = panel.querySelector("details");
    details.querySelector("ul").replaceChildren(...attempts.map((attempt) => {
        const item = document.createElement("li");
        const code = attempt.status ? `HTTP ${attempt.status}` : "";
        const result = attempt.problem ? portraitProblem(attempt) : "";
        const reference = attempt.requestId ? `Request ID ${attempt.requestId}` : "";
        item.textContent = [attempt.model, code, result, reference].filter(Boolean).join(" · ");
        return item;
    }));
    details.hidden = false;
    panel.querySelector("[data-portrait-retry]").hidden =
        last.problem === "moderation" || (!last.problem && ![402, 429].includes(last.status) && last.status < 500);
}

async function inkPortrait(fighter, isPete) {
    const seriesFighter = currentFighter;
    const panel = resetPortraitCheck(isPete);
    const note = panel.querySelector("[data-portrait-status]");
    const avatar = isPete ? awayAvatar : homeAvatar;
    const token = getAccessToken();
    if (!token) {
        note.textContent = "Reconnect Pollinations to generate this portrait.";
        return;
    }
    note.textContent = isPete ? `Inking ${fighter.name}…` : "Inking contender…";
    const seriesSeed = isPete ? String(seriesBill?.seed || legacyReplayState?.ticket?.seed || "") : "";
    const { url, attempts } = await loadFighterAvatar(fighter, isPete, token, seriesSeed);
    const image = new Image();
    if (url) {
        image.src = url;
        image.alt = fighter.name || "Contender";
    }
    const ready = url && await image.decode().then(() => true, () => false);
    if (seriesFighter !== currentFighter) {
        if (url) URL.revokeObjectURL(url);
        return;
    }
    if (!ready) {
        if (url) {
            URL.revokeObjectURL(url);
            attempts.at(-1).problem = "unreadable";
        }
        showPortraitFailure(panel, attempts);
        return;
    }
    note.textContent = "";
    const stage = isPete ? stageAwayArt : stageHomeArt;
    const frame = document.createElement("span");
    frame.className = "fighter-stage-frame";
    frame.title = "Click to inspect portrait";
    frame.append(image.cloneNode());
    const mark = stage.querySelector("[data-home-mark]");
    releasePortrait(avatar);
    stage.replaceChildren(...(mark ? [mark, frame] : [frame]));
    avatar.replaceChildren(image);
    if (!boutResult.hidden) {
        liveCorners[isPete ? "away" : "home"].portrait.replaceChildren(image.cloneNode());
    }
    if (zoomDialog.open && zoomDialog.dataset.corner === (isPete ? "away" : "home")) {
        zoomMedia.replaceChildren(image.cloneNode());
    }
    return true;
}

function renderChallengerCard() {
    const challenger = legacyReplayState
        ? makeChallenger(legacyReplayState.rumour, legacyReplayState.rematch, legacyReplayState.ticket)
        : makeChallengerFromBill(seriesBill, boutNumber - 1, adaptation);

    if (challengerName) challengerName.textContent = challenger.name;
    if (stageAwayName) stageAwayName.textContent = challenger.name.toUpperCase();
    const billing = $("[data-house-billing]");
    billing.textContent = challenger.title;
    billing.hidden = false;
    const memory = $("[data-house-memory]");
    memory.textContent = adaptation ? adaptation.summary : "";
    awayLookBadge.textContent = challenger.title;
    if (awayHpVal) awayHpVal.textContent = `${challenger.maxHp} HP`;
    if (awayHpBar) awayHpBar.style.width = "100%";

    if (challengerTraits) {
        challengerTraits.replaceChildren(
            makeTrait("Strength", challenger.strength),
            makeTrait("Weakness", challenger.weakness),
            makeTrait("Quirk", challenger.quirk),
            makeTrait("Power", String(challenger.stats.power)),
            makeTrait("Speed", String(challenger.stats.speed)),
            makeTrait("Guard", String(challenger.stats.guard)),
        );
        if (challenger.look) challengerTraits.append(makeTrait("Look", challenger.look));
    }
    renderMoveChips(challengerMoves, challenger.moves);
    const drawing = document.createElement("template");
    drawing.innerHTML = petePortrait(artwork.pete, challenger.silhouette || challenger.kit || "pigeon");
    const portrait = drawing.content.firstElementChild;
    cornerSketch = cropPortrait(portrait);
    return { challenger, portrait };
}

function showDossier(line, fighter, fromPollinations) {
    currentFighter = fighter;
    syncDraftControls();
    submitButton.textContent = "LINE SEALED";
    cycleBillButton.title = "Locked for active series";
    rollBillButton.title = "Locked for active series";
    betweenEdgesWrap.hidden = true;
    if (boutStripLeft) boutStripLeft.textContent = "TONIGHT’S MAIN EVENT";
    if (boutStripRight) {
        boutStripRight.textContent = legacyReplayState ? "RULES: MOSTLY FAIR" : `RULE: ${seriesBill.rule.title.toUpperCase()}`;
        boutStripRight.style.color = "";
    }
    if (stageMark) {
        stageMark.textContent = "VS";
        stageMark.className = "stage-mark";
    }
    if (stageCaption) {
        stageCaption.textContent = "SOMEONE HAS TO LOSE";
        stageCaption.className = "stage-caption";
    }
    if (boutFooterLeft) boutFooterLeft.textContent = "SEVEN ROUNDS OR A KNOCKOUT";
    if (boutFooterRight) boutFooterRight.textContent = "THE HOUSE TAKES NO RESPONSIBILITY";
    $(".corner-home")?.classList.remove("is-series-winner", "is-series-loser");
    $(".corner-away")?.classList.remove("is-series-winner", "is-series-loser");
    $("[data-fighter-name]").textContent = fighter.name;
    homeRingName.textContent = fighter.name;
    if (homeHpVal) homeHpVal.textContent = `${fighter.maxHp} HP`;
    if (homeHpBar) homeHpBar.style.width = "100%";
    if (seriesStamp) seriesStamp.textContent = "BOUT 01 / 03";
    if (matchmakerSub) matchmakerSub.textContent = "BOUT 01 / 03 · SEVEN ROUNDS";
    startFightButton.disabled = true;
    const [style, mark] = fighterStyle(line, fighter.look);
    $("[data-home-look]").textContent = `${mark} DIVISION · CONTENDER`;
    const homeArt = $(".home-art");
    homeMark.textContent = mark;
    homeArt.style.setProperty("--fighter-accent", ({ shell: "#bda4d6", wing: "#d4e35f", machine: "#e6a13c", spectre: "#c7b1df", deep: "#9bc9c1", corner: "#e65032" })[style]);
    const traits = $("[data-fighter-traits]");
    traits.replaceChildren(
        makeTrait("Strength", fighter.strength),
        makeTrait("Weakness", fighter.weakness),
        makeTrait("Quirk", fighter.quirk),
        makeTrait("Power", String(fighter.stats.power)),
        makeTrait("Speed", String(fighter.stats.speed)),
        makeTrait("Guard", String(fighter.stats.guard)),
    );
    if (fighter.look) traits.append(makeTrait("Look", fighter.look));
    renderMoveChips($("[data-fighter-moves]"), fighter.moves);
    renderContenderPortrait();
    const { challenger, portrait } = renderChallengerCard();
    releasePortrait(awayAvatar);
    stageAwayArt.replaceChildren(portrait);
    awayAvatar.replaceChildren(cornerSketch.cloneNode(true));
    resetPortraitCheck(true);
    petePortraitFighter = fromPollinations ? challenger : null;
    $("[data-fight-status]").textContent = "";
    fightPanel.hidden = false;
    boutResult.hidden = true;
    fightPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function prepareRing(fighter) {
    const connected = Boolean(petePortraitFighter);
    const fightStatus = $("[data-fight-status]");
    const steps = connected
        ? ["Inking both portraits…", "Waiting on the portrait press…"]
        : ["Setting the ring…"];
    let step = 0;
    ringStep.textContent = steps[step];
    ringPreparation.hidden = false;
    dossierGrid.inert = true;
    startFightButton.textContent = "Preparing…";
    fightStatus.textContent = "";
    const timer = connected ? setInterval(() => {
        step = Math.min(step + 1, steps.length - 1);
        if (ringStep.textContent !== steps[step]) ringStep.textContent = steps[step];
    }, 2800) : null;
    const portraits = connected ? [inkPortrait(fighter, false), inkPortrait(petePortraitFighter, true)] : [];
    const [, ...results] = await Promise.allSettled([wait(750), ...portraits]);
    clearInterval(timer);
    const usedSketch = results.some((result) => result.status !== "fulfilled" || !result.value);
    ringPreparation.hidden = true;
    dossierGrid.inert = false;
    startFightButton.innerHTML = 'Ring Bout 1 <span aria-hidden="true">↗</span>';
    startFightButton.disabled = false;
    fightStatus.textContent = connected && usedSketch ? "A house sketch stands in for an uninked portrait." : "";
}

function makeRoundEntry(event) {
    const item = document.createElement("li");
    const round = document.createElement("b");
    const mark = document.createElement("span");
    const description = document.createElement("p");
    const damage = document.createElement("small");
    const awayLabel = (legacyReplayState ? "PIGEON PETE" : (seriesBill?.pete?.name || "PETE")).toUpperCase();

    round.textContent = event.round === 8 ? "Tie-Breaker" : `Round ${event.round}`;
    if (event.round === 8) item.className = "round-sudden-death ";
    mark.className = "event-mark";
    mark.setAttribute("aria-hidden", "true");
    description.textContent = event.text;

    if (event.edgeEvent) {
        item.className += "round-hit hit-exploit";
        mark.innerHTML = uiIcon("edge");
        damage.textContent = event.damage > 0 ? `-${event.damage} ${awayLabel}` : "EDGE";
    } else if (event.damage === 0) {
        item.className += "round-miss hit-miss";
        mark.innerHTML = event.moveKind === "brace" ? uiIcon("brace") : "↝";
        damage.textContent = event.braceHeal > 0 ? `+${event.braceHeal} HP` : event.moveKind === "brace" ? "BLOCK" : "0 damage";
    } else if (event.counter) {
        item.className += "round-hit hit-exploit";
        mark.innerHTML = uiIcon(event.moveKind || "trick");
        damage.textContent = `-${event.damage} ${awayLabel} (READ)`;
    } else if (event.isHome) {
        item.className += "round-hit hit-dealt";
        mark.innerHTML = uiIcon(event.moveKind || "strike");
        damage.textContent = `-${event.damage} ${awayLabel}`;
    } else {
        item.className += "round-hit hit-taken";
        mark.innerHTML = uiIcon(event.moveKind || "strike");
        damage.textContent = `-${event.damage} YOU`;
    }

    if (event.damage > 0) {
        const puff = document.createElement("span");
        puff.className = "dust-puff";
        puff.setAttribute("aria-hidden", "true");
        damage.append(puff);
    }

    item.append(round, mark, description, damage);
    return item;
}

function wait(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function callFromBillCorner(round, read, fighter, activeEdgeObj, canUseEdge) {
    const moveKeys = ["move-0", "move-1", "move-2"];
    const options = [...moveKeys];
    if (canUseEdge) options.push("edge");

    for (const button of cornerBreak.querySelectorAll("[data-call]")) {
        const call = button.dataset.call;
        button.hidden = !options.includes(call);
        delete button.dataset.kind;
        if (moveKeys.includes(call)) {
            const idx = Number(call.slice(-1));
            const move = fighter.moves[idx] || fighter.moves[0];
            const kind = ["strike", "feint", "trick", "brace"].includes(move.kind) ? move.kind : "strike";
            button.dataset.kind = kind;
            button.querySelector("b").textContent = move.name;
            const role = button.querySelector("span");
            role.className = "role-badge";
            role.textContent = ` ${kind.toUpperCase()}`;
            role.insertAdjacentHTML("afterbegin", uiIcon(kind));
        } else if (call === "edge" && activeEdgeObj) {
            button.querySelector("b").textContent = activeEdgeObj.name;
            const role = button.querySelector("span");
            role.className = "role-badge";
            role.textContent = " EDGE · COUNTS AS TURN";
            role.insertAdjacentHTML("afterbegin", uiIcon("edge"));
        }
    }
    cornerHeading.textContent = `Corner call · Before round ${round}`;
    if (cornerMood) {
        cornerMood.textContent = read?.mood || "";
        cornerMood.hidden = !read?.mood;
    }
    $("[data-corner-read]").textContent = read?.tell || "";
    reserveDistraction.hidden = true;
    setCornerBreak(true);

    const choice = await new Promise((resolve) => {
        function choose(event) {
            const call = event.target.closest("[data-call]")?.dataset.call;
            if (!options.includes(call)) return;
            cornerBreak.removeEventListener("click", choose);
            resolve(call);
        }
        cornerBreak.addEventListener("click", choose);
    });
    setCornerBreak(false);
    return choice;
}

async function callLegacyCorner(round, read, distractionAvailable, rumour) {
    const options = round === 6 ? ["rumour", "hold"] : ["push", "brace", "gamble"];
    if (round === 4 && distractionAvailable) options.push("rumour");
    for (const button of cornerBreak.querySelectorAll("[data-call]")) {
        button.hidden = !options.includes(button.dataset.call);
    }
    cornerHeading.textContent = `Your corner · Before round ${round}`;
    if (cornerMood) cornerMood.hidden = true;
    const prop = cornerBreak.querySelector("[data-call='rumour'] b");
    prop.textContent = rumour.action || rumour.moves?.[0]?.name || "Spring the rumour";
    $("[data-corner-read]").textContent = read;
    reserveDistraction.hidden = round !== 4 || !distractionAvailable;
    reserveInput.checked = false;
    setCornerBreak(true);
    const choice = await new Promise((resolve) => {
        function choose(event) {
            const call = event.target.closest("[data-call]")?.dataset.call;
            if (!options.includes(call)) return;
            cornerBreak.removeEventListener("click", choose);
            resolve({ call, offerLate: !reserveDistraction.hidden && reserveInput.checked && call !== "rumour" });
        }
        cornerBreak.addEventListener("click", choose);
    });
    setCornerBreak(false);
    return choice;
}

function setCornerBreak(open) {
    const following = followsCommentary();
    boutResult.toggleAttribute("data-corner-open", open);
    cornerBreak.hidden = !open;
    (open ? cornerHeading : resultTitle).focus({ preventScroll: true });
    if (following) roundFeed.scrollTop = roundLog.offsetHeight - roundFeed.clientHeight;
}

function followsCommentary(height = roundFeed.clientHeight) {
    return roundLog.offsetHeight - height - roundFeed.scrollTop <= 4;
}

let commentaryHeight = 0;
new ResizeObserver(() => {
    const height = roundFeed.clientHeight;
    if (height > 0 && height < commentaryHeight && followsCommentary(commentaryHeight)) {
        roundFeed.scrollTop = roundLog.offsetHeight - height;
    }
    commentaryHeight = height;
}).observe(roundFeed);

function appendRoundEntry(entry) {
    const following = followsCommentary();
    roundLog.append(entry);
    if (following) roundFeed.scrollTop = roundFeed.scrollHeight;
}

function updateLiveCorner(corner, hp, speed, baseSpeed) {
    corner.meter.value = hp;
    corner.hp.textContent = `${hp} / ${corner.meter.max}`;
    corner.speed.textContent = speed;
    const fatigue = baseSpeed - speed;
    corner.fatigue.textContent = hp === 0 ? "Knocked out" : fatigue > 0 ? `Fatigue · speed −${fatigue}` : "Fresh";
}

function setLiveCorner(corner, fighter, portrait, name = fighter.name) {
    corner.name.textContent = name;
    corner.portrait.replaceChildren(portrait.cloneNode(true));
    corner.meter.max = fighter.maxHp;
    corner.power.textContent = fighter.stats.power;
    corner.guard.textContent = fighter.stats.guard;
    updateLiveCorner(corner, fighter.maxHp, fighter.baseSpeed, fighter.baseSpeed);
}

async function playFight(replay = null) {
    if (!currentFighter || fightInProgress || (!replay && startFightButton.disabled)) return;
    fightInProgress = true;
    startFightButton.disabled = true;
    betweenEdgesWrap.hidden = true;
    resultNavigation.hidden = true;
    shareButton.disabled = true;
    shareButton.textContent = "SHARE THIS TAPE ↗";
    seriesRecap.hidden = true;

    const isLegacy = Boolean(replay?.mode === "legacy" || legacyReplayState);
    const fighter = currentFighter;
    const activeEdgeObj = !isLegacy
        ? (seriesBill.edges.find((item) => item.id === seriesEdgeId) || seriesBill.edges[0])
        : null;
    const boutStartEdgeSpent = replay ? Boolean(replay.edgeSpent) : edgeSpent;
    const phaseCalls = replay?.mode === "bill" ? { ...replay.phaseCalls } : {};
    let legacyTactic = replay?.mode === "legacy" ? replay.tactic : "hold";

    const runSim = () => isLegacy
        ? simulateFight(
            currentLine,
            legacyTactic,
            legacyReplayState.rematch,
            fighter,
            legacyReplayState.rumour,
            legacyReplayState.ticket,
        )
        : simulateBillFight(fighter, seriesBill, {
            boutIndex: boutNumber - 1,
            edgeId: seriesEdgeId,
            edgeSpent: boutStartEdgeSpent,
            phaseCalls,
            adaptation,
        });

    let bout = runSim();
    playBell();

    const homePips = Array.from(document.querySelectorAll(".health-row div:first-child i"));
    const awayPips = Array.from(document.querySelectorAll(".health-row .health-away i"));
    const healthStatus = $(".health-row span");
    homePips.forEach((pip) => pip.classList.add("pip-on"));
    awayPips.forEach((pip) => pip.classList.add("pip-on"));
    if (healthStatus) healthStatus.textContent = `BOUT ${boutNumber} OF 3 · UNDERWAY`;

    roundLog.replaceChildren();
    roundFeed.scrollTop = 0;
    $("[data-bout-label]").textContent = replay ? `Shared tape · Bout ${boutNumber}` : `The Odd Belt · Bout ${boutNumber} of ${MAX_BOUTS}`;
    resultTitle.textContent = "Ringside";
    fightPhase.textContent = "The bell goes";
    setLiveCorner(liveCorners.home, bout.fighter, homeAvatar.firstElementChild);
    setLiveCorner(liveCorners.away, bout.challenger, awayAvatar.querySelector("img") ?? cornerSketch, bout.challenger.name);
    if (homeHpVal && bout.fighter) homeHpVal.textContent = `${bout.fighter.maxHp} / ${bout.fighter.maxHp} HP`;
    if (homeHpBar) homeHpBar.style.width = "100%";
    if (awayHpVal && bout.challenger) awayHpVal.textContent = `${bout.challenger.maxHp} / ${bout.challenger.maxHp} HP`;
    if (awayHpBar) awayHpBar.style.width = "100%";
    boutResult.hidden = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    boutResult.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
    resultTitle.focus({ preventScroll: true });

    for (let index = 0; index < bout.log.length; index += 1) {
        const round = bout.log[index].round;
        const newRound = round !== bout.log[index - 1]?.round;

        if (!isLegacy && newRound && (round === 2 || round === 4 || round === 6)) {
            const read = bout.reads?.[round];
            const spentAlready = boutStartEdgeSpent || Object.values(phaseCalls).includes("edge");
            const canUseEdge = activeEdgeObj?.kind === "active" && !spentAlready;
            if (!replay) {
                fightPhase.textContent = "Corner call";
                const call = await callFromBillCorner(round, read, fighter, activeEdgeObj, canUseEdge);
                phaseCalls[round] = call;
                bout = runSim();
            }
            const usedCall = phaseCalls[round];
            if (usedCall) {
                const callLabel = usedCall === "edge"
                    ? `${activeEdgeObj.name}.`
                    : `${fighter.moves[Number(usedCall.slice(-1))]?.name || "Press"}.`;
                const note = document.createElement("li");
                note.className = "corner-note";
                note.textContent = `Before round ${round} · ${read?.mood || ""} · ${callLabel}`;
                appendRoundEntry(note);
            }
        } else if (isLegacy && legacyReplayState?.ticket && newRound) {
            const ticket = legacyReplayState.ticket;
            const prepared = fighter.hasExploit || fighter.hasCrisps;
            const lateCall = round === 6 && (ticket.offerLate || (replay?.legacyCornerPrompt && prepared && ticket.counterRound !== 4));
            if (round === 4 || lateCall) {
                const midBout = round === 4;
                const read = midBout ? bout.challenger.tell : "Pete’s watching your hands. The distraction is riskier this late.";
                if (!replay) {
                    fightPhase.textContent = "Corner break";
                    const { call, offerLate } = await callLegacyCorner(round, read, prepared, legacyReplayState.rumour);
                    if (midBout) {
                        legacyTactic = call;
                        ticket.offerLate = offerLate;
                    }
                    if (call === "rumour") ticket.counterRound = round;
                    bout = runSim();
                }
                const call = midBout ? legacyTactic : ticket.counterRound === 6 ? "rumour" : "hold";
                const calls = { push: "Push.", brace: "Block.", gamble: "Gamble.", rumour: "Spring the rumour.", hold: "Keep boxing." };
                const note = document.createElement("li");
                note.className = "corner-note";
                note.textContent = `Before round ${round} · ${read} ${calls[call]}`;
                appendRoundEntry(note);
            }
        }

        if (newRound) fightPhase.textContent = round === 8 ? "Sudden death" : `Round ${round} of 7`;
        const event = bout.log[index];
        appendRoundEntry(makeRoundEntry(event));
        updateLiveCorner(liveCorners.home, event.homeHp, event.homeSpeed, bout.fighter.baseSpeed);
        updateLiveCorner(liveCorners.away, event.awayHp, event.awaySpeed, bout.challenger.baseSpeed);

        const homePipsActive = Math.ceil((event.homeHp / event.homeMaxHp) * homePips.length);
        const awayPipsActive = Math.ceil((event.awayHp / event.awayMaxHp) * awayPips.length);
        homePips.forEach((pip, idx) => pip.classList.toggle("pip-on", idx < homePipsActive));
        awayPips.forEach((pip, idx) => pip.classList.toggle("pip-on", idx < awayPipsActive));

        if (homeHpVal) homeHpVal.textContent = `${Math.max(0, event.homeHp)} / ${event.homeMaxHp} HP`;
        if (homeHpBar) homeHpBar.style.width = `${Math.max(0, Math.min(100, (event.homeHp / event.homeMaxHp) * 100))}%`;
        if (awayHpVal) awayHpVal.textContent = `${Math.max(0, event.awayHp)} / ${event.awayMaxHp} HP`;
        if (awayHpBar) awayHpBar.style.width = `${Math.max(0, Math.min(100, (event.awayHp / event.awayMaxHp) * 100))}%`;

        if (healthStatus) {
            const roundLabel = event.round === 8 ? "TIE-BREAKER" : `ROUND ${event.round} OF 7`;
            healthStatus.textContent = `BOUT ${boutNumber} · ${roundLabel} · ${event.homeHp}HP vs ${event.awayHp}HP`;
        }

        if (event.damage > 0 && !reducedMotion) {
            const defender = liveCorners[event.isHome ? "away" : "home"].portrait;
            defender.animate([
                { transform: "translateX(0)" },
                { transform: `translateX(${event.isHome ? 4 : -4}px)`, offset: 0.35 },
                { transform: "translateX(0)" },
            ], { duration: 180 });
        }

        if (event.edgeEvent || event.counter) {
            playExploit();
        } else if (event.damage === 0) {
            playMiss();
        } else {
            playHit(event.critical);
        }

        const next = bout.log[index + 1];
        await wait(reducedMotion ? 40 : next?.round !== event.round ? 580 : 380);
    }

    const finalEvent = bout.log.at(-1);
    if (finalEvent) {
        if (homeHpVal) homeHpVal.textContent = finalEvent.homeHp <= 0 ? `0 / ${finalEvent.homeMaxHp} HP (KO'D)` : `${finalEvent.homeHp} / ${finalEvent.homeMaxHp} HP`;
        if (awayHpVal) awayHpVal.textContent = finalEvent.awayHp <= 0 ? `0 / ${finalEvent.awayMaxHp} HP (KO'D)` : `${finalEvent.awayHp} / ${finalEvent.awayMaxHp} HP`;
    }

    if (!replay) seriesResults.push(bout);
    if (bout.won) playWin();
    else playLoss();
    if (healthStatus) {
        healthStatus.textContent = `${bout.winner.toUpperCase()} WINS · ${bout.verdict} (${bout.rounds} ROUNDS)`;
    }

    resultTitle.textContent = `${bout.winner} wins`;
    fightPhase.textContent = `${bout.verdict.toLowerCase()} · ${bout.rounds} rounds`;

    const tape = replay?.rawJson ?? encodeBillTape({
        line: currentLine,
        fighter,
        bill: seriesBill,
        edgeId: seriesEdgeId,
        edgeSpent: boutStartEdgeSpent,
        boutIndex: boutNumber - 1,
        phaseCalls,
        adaptation,
        artworkIds: artworkIds(artwork),
    });

    if (!replay && !isLegacy) {
        edgeSpent = Boolean(bout.edgeSpentOut);
        if (boutNumber < MAX_BOUTS) {
            adaptation = deriveAdaptation({ ...bout, boutIndex: boutNumber - 1 }, adaptation);
        }
    }

    const peteUpper = (seriesBill?.pete?.name || "PIGEON PETE").toUpperCase();
    if (replay) {
        startFightButton.textContent = "Tape complete";
        if (matchmakerSub) matchmakerSub.textContent = `RECORDED BOUT ${boutNumber}`;
        returnCornerButton.textContent = "DRAFT NEW CONTENDER ↑";
        returnCornerButton.dataset.action = "new-card";
        returnCornerButton.disabled = false;
        $("[data-fight-status]").textContent = "";
    } else if (boutNumber < MAX_BOUTS) {
        boutNumber += 1;
        startFightButton.disabled = true;
        startFightButton.innerHTML = `Ring Bout 0${boutNumber} <span aria-hidden="true">↗</span>`;
        if (matchmakerSub) matchmakerSub.textContent = `BOUT 0${boutNumber} / 03 · SEVEN ROUNDS`;
        if (seriesStamp) seriesStamp.textContent = `BOUT 0${boutNumber} / 03`;
        if (returnCornerButton) {
            returnCornerButton.textContent = `NEXT BOUT CORNER (0${boutNumber}) ↑`;
            returnCornerButton.dataset.action = "return-corner";
            returnCornerButton.disabled = false;
        }
        $("[data-fight-status]").textContent = "";
    } else {
        startFightButton.disabled = true;
        startFightButton.innerHTML = 'Series Complete <span aria-hidden="true">✓</span>';
        const seriesWins = seriesResults.filter(({ won }) => won).length;
        const seriesLosses = seriesResults.length - seriesWins;
        const seriesWon = seriesWins > seriesLosses;
        const seriesVerdict = seriesWon ? "SERIES WON" : "SERIES LOST";
        const winnerName = seriesWon ? (currentFighter?.name?.toUpperCase() || "YOU") : peteUpper;
        const score = `${seriesWins}-${seriesLosses}`;
        renderSeriesRecap(seriesWon, score);

        if (boutStripLeft) boutStripLeft.textContent = "SERIES CONCLUDED · 3 BOUTS";
        if (boutStripRight) {
            boutStripRight.textContent = `CHAMPION: ${winnerName} (${score})`;
            boutStripRight.style.color = seriesWon ? "var(--acid)" : "#f77a63";
        }
        if (stageMark) {
            stageMark.textContent = score;
            stageMark.className = `stage-mark ${seriesWon ? "is-series-win" : "is-series-loss"}`;
        }
        if (stageCaption) {
            stageCaption.textContent = seriesWon ? "SERIES CHAMPION" : "HOUSE RETAINS BELT";
            stageCaption.classList.add("is-series-verdict");
        }
        if (healthStatus) {
            healthStatus.textContent = `${winnerName} WINS THE SERIES (${score})`;
            healthStatus.className = `is-series-verdict ${seriesWon ? "is-win" : "is-loss"}`;
        }
        const cornerHome = $(".corner-home");
        const cornerAway = $(".corner-away");
        if (cornerHome && cornerAway) {
            cornerHome.classList.toggle("is-series-winner", seriesWon);
            cornerHome.classList.toggle("is-series-loser", !seriesWon);
            cornerAway.classList.toggle("is-series-winner", !seriesWon);
            cornerAway.classList.toggle("is-series-loser", seriesWon);
        }
        if (boutFooterLeft) boutFooterLeft.textContent = `FINAL STANDING: ${seriesWins} WINS · ${seriesLosses} LOSSES`;
        if (boutFooterRight) boutFooterRight.textContent = seriesWon ? "ODD BELT CLAIMED · CONTENDER TRIUMPHS" : "HOUSE RETAINS THE PURSE";
        if (matchmakerSub) matchmakerSub.textContent = `SERIES CONCLUDED · ${seriesWins}W - ${seriesLosses}L`;
        if (seriesStamp) seriesStamp.textContent = `${seriesWins}W - ${seriesLosses}L`;
        if (returnCornerButton) {
            returnCornerButton.textContent = `SERIES ${seriesVerdict} (${score}) · NEW CARD ↑`;
            returnCornerButton.dataset.action = "new-card";
            returnCornerButton.disabled = false;
        }
        $("[data-fight-status]").textContent = "";
    }

    lastFightTape = tape;
    shareButton.disabled = false;
    resultNavigation.hidden = false;
    fightInProgress = false;
    if (replay) return;
    saveBout({
        line: currentLine,
        won: bout.won,
        winner: bout.winner,
        verdict: bout.verdict,
        rounds: bout.rounds,
    });
}

function renderSeriesRecap(won, score) {
    const finishes = {
        KNOCKOUT: "by knockout",
        "SUDDEN-DEATH KNOCKOUT": "by knockout in sudden death",
        "TIE-BREAKER DECISION": "on a tie-break",
        "SPLIT DECISION": "by split decision",
        "UNANIMOUS DECISION": "on points",
        "UNDERGROUND VERDICT": "on the house’s call",
    };
    const peteName = seriesBill?.pete?.name || "Pete";
    $("[data-series-verdict]").textContent = won ? "Odd Belt claimed" : `${peteName} keeps the Odd Belt`;
    $("[data-series-score]").textContent = score;
    $("[data-series-bouts]").replaceChildren(...seriesResults.map((bout, index) => {
        const item = document.createElement("li");
        const style = document.createElement("span");
        const result = document.createElement("b");
        style.textContent = `Bout ${index + 1} · ${bout.challenger.title}`;
        result.textContent = `${bout.won ? "Won" : "Lost"} ${finishes[bout.verdict]}`;
        item.append(style, result);
        return item;
    }));
    const clincherIndex = seriesResults[0].won === seriesResults[1].won ? 1 : 2;
    const clincher = seriesResults[clincherIndex];
    const finishingHit = clincher.verdict.endsWith("KNOCKOUT") ? clincher.log.at(-1) : null;
    const highlight = finishingHit ?? clincher.log.reduce((best, event) =>
        event.isHome === clincher.won && event.damage > (best?.damage ?? 0) ? event : best, null);
    const finish = `${clincher.winner} clinched the series ${finishes[clincher.verdict]} in bout ${clincherIndex + 1}.`;
    const moment = highlight
        ? ` ${highlight.round === 8 ? "Sudden death" : `Round ${highlight.round}`} · ${highlight.text.replace(/^\[SUDDEN DEATH\] /, "")}`
        : "";
    $("[data-series-highlight]").textContent = finish + moment;
    seriesRecap.hidden = false;
}

function clearTape() {
    try {
        localStorage.removeItem("basement-circuit:tape");
        localStorage.removeItem("last-line:tape");
    } catch {}
    renderTape([]);
}

function readTape() {
    try {
        const records = JSON.parse(localStorage.getItem("basement-circuit:tape") ?? localStorage.getItem("last-line:tape") ?? "[]");
        return Array.isArray(records)
            ? records.filter((record) => record && typeof record.line === "string" && typeof record.won === "boolean" && Number.isFinite(record.rounds)).slice(0, 10)
            : [];
    } catch {
        return [];
    }
}

function saveBout(record) {
    const records = [{ ...record, date: Date.now() }, ...readTape()].slice(0, 10);
    try {
        localStorage.setItem("basement-circuit:tape", JSON.stringify(records));
    } catch {
        status.textContent = "Couldn’t save tape to browser storage.";
    }
    renderTape(records);
}

function renderTape(records = readTape()) {
    tapeEmpty.hidden = records.length > 0;
    tapeLog.replaceChildren(...records.map((record) => {
        const item = document.createElement("li");
        const result = document.createElement("strong");
        const line = document.createElement("span");
        const mark = document.createElement("b");
        result.textContent = record.won ? "WIN" : "LOSS";
        result.className = record.won ? "tape-win" : "tape-loss";
        line.textContent = record.line;
        const winnerLabel = record.winner ? (record.won ? "YOU WON" : `${record.winner.toUpperCase()} WON`) : (record.won ? "WIN" : "PETE WON");
        mark.textContent = `${winnerLabel} · ${record.verdict ?? "DECISION"} (${record.rounds}R)`;
        item.append(result, line, mark);
        return item;
    }));
}

async function shareFight() {
    if (!lastFightTape) return;
    const url = new URL(window.location.href);
    url.hash = new URLSearchParams({ fight: lastFightTape }).toString();
    try {
        await navigator.clipboard.writeText(url.href);
        shareButton.textContent = "TAPE COPIED ✓";
    } catch {
        window.prompt("Copy this fight tape link", url.href);
    }
}

function openSharedFight() {
    const hash = window.location.hash;
    if (!hash.startsWith("#fight=")) return;
    const tapeUnavailable = "This tape is missing information needed to replay the bout.";
    let rawJson;
    try {
        if (hash.length <= 32000) rawJson = new URLSearchParams(hash.slice(1)).get("fight");
    } catch {
        status.textContent = tapeUnavailable;
        return;
    }
    const decoded = rawJson ? decodeTape(rawJson) : null;
    if (!decoded) {
        status.textContent = tapeUnavailable;
        return;
    }
    currentLine = decoded.line;
    currentFighter = decoded.fighter;
    artwork = Object.fromEntries(Object.entries(artSets).map(([part, options]) =>
        [part, options.find((option) => option.id === decoded.artwork?.[part]) ?? openingArtwork[part]]
    ));
    lineInput.value = currentLine;
    count.textContent = String(currentLine.length);

    if (decoded.mode === "legacy") {
        legacyReplayState = decoded;
        seriesBill = null;
        boutNumber = decoded.rematch + 1;
        adaptation = null;
        renderVenue();
        renderFightBill();
        showDossier(currentLine, currentFighter, false);
        if (seriesStamp) seriesStamp.textContent = `SHARED TAPE · BOUT ${boutNumber}`;
        if (matchmakerSub) matchmakerSub.textContent = `REPLAYING BOUT ${boutNumber}`;
        status.textContent = "";
        playFight({
            mode: "legacy",
            rawJson,
            tactic: decoded.tactic,
            legacyCornerPrompt: decoded.version < 5,
        });
        return;
    }

    legacyReplayState = null;
    activeBill = decoded.bill;
    seriesBill = decoded.bill;
    selectedEdgeId = decoded.edgeId;
    seriesEdgeId = decoded.edgeId;
    edgeSpent = decoded.edgeSpent;
    adaptation = decoded.adaptation;
    boutNumber = decoded.boutIndex + 1;
    const rosterIdx = PETE_ROSTER.findIndex((item) => item.id === decoded.bill.pete.id);
    if (rosterIdx >= 0) currentPeteIndex = rosterIdx;
    renderOpeningArtwork(decoded.bill.pete.silhouette);
    renderFightBill();
    showDossier(currentLine, currentFighter, false);
    if (seriesStamp) seriesStamp.textContent = `SHARED TAPE · BOUT ${boutNumber}`;
    if (matchmakerSub) matchmakerSub.textContent = `REPLAYING BOUT ${boutNumber}`;
    status.textContent = "";
    playFight({
        mode: "bill",
        rawJson,
        edgeSpent: decoded.edgeSpent,
        phaseCalls: decoded.phaseCalls,
    });
}

function renderAuthState() {
    const connected = Boolean(getAccessToken());
    authState.textContent = connected ? "POLLINATIONS CONNECTED" : "LOCAL CORNER";
    connectButton.textContent = connected ? "DISCONNECT" : "CONNECT POLLINATIONS";
    connectButton.setAttribute("aria-label", connected ? "Disconnect Pollinations on this device" : "Connect your Pollinations account");
    if (!lineInput.readOnly) submitButton.textContent = connected ? "Ink with Pollinations" : "Make practice card";
}

function renderSoundState() {
    const active = isSoundEnabled();
    if (soundLabel) soundLabel.textContent = active ? "ON" : "OFF";
    if (soundToggle) soundToggle.setAttribute("aria-label", `Sound effects ${active ? "on" : "off"}`);
}

soundToggle?.addEventListener("click", () => {
    toggleSound();
    renderSoundState();
});

function showHowToPlay() {
    howDialog.showModal();
}

$("[data-action='close-how']").addEventListener("click", () => howDialog.close());
howDialog?.addEventListener("click", (event) => {
    const rect = howDialog.getBoundingClientRect();
    const isInDialog = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
    );
    if (!isInDialog) howDialog.close();
});

function openZoom(isChallenger) {
    if (!zoomDialog) return;
    zoomDialog.dataset.corner = isChallenger ? "away" : "home";
    const stageArt = isChallenger ? stageAwayArt : stageHomeArt;
    const avatarEl = isChallenger ? awayAvatar : homeAvatar;
    const name = isChallenger
        ? (legacyReplayState ? "Pigeon Pete" : (seriesBill?.pete?.name || activeBill.pete.name))
        : currentFighter?.name || artwork.unknown.name;
    const img = stageArt?.querySelector("img") || avatarEl?.querySelector("img");
    const svg = stageArt?.querySelector("svg") || avatarEl?.querySelector("svg");
    if (zoomMedia) {
        if (img) {
            const portrait = document.createElement("img");
            portrait.src = img.src;
            portrait.alt = name;
            zoomMedia.replaceChildren(portrait);
        } else if (svg) {
            zoomMedia.replaceChildren(svg.cloneNode(true));
        }
    }
    if (zoomTag) zoomTag.textContent = isChallenger ? "TONIGHT’S PETE PORTRAIT" : "CONTENDER PORTRAIT";
    if (zoomName) zoomName.textContent = name;
    zoomDialog.showModal();
}

homeAvatar?.addEventListener("click", () => openZoom(false));
awayAvatar?.addEventListener("click", () => openZoom(true));
for (const button of document.querySelectorAll("[data-portrait-retry]")) {
    const isPete = button.closest("[data-portrait-check]").dataset.portraitCheck === "away";
    button.addEventListener("click", () => {
        const fighter = isPete ? petePortraitFighter : currentFighter;
        if (fighter) void inkPortrait(fighter, isPete);
    });
}
stageHomeArt?.addEventListener("click", () => openZoom(false));
stageAwayArt?.addEventListener("click", () => openZoom(true));
closeZoomButton?.addEventListener("click", () => zoomDialog?.close());
zoomDialog?.addEventListener("click", (event) => {
    const card = zoomDialog.querySelector(".zoom-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const isInCard = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
    );
    if (!isInCard) zoomDialog.close();
});

$("[data-action='clear-tape']")?.addEventListener("click", () => clearTape());

injectStatLabelIcons();
renderOpeningArtwork();
renderFightBill();
randomizeTaglines(false);
renderTape();
renderAuthState();
renderSoundState();
openSharedFight();
