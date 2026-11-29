// Pollinations API Gateway: https://gen.pollinations.ai
import { makeFighter, makeChallenger, restoreFighter, simulateFight, validateContenderLine, CORNER_RUMOURS, PETE_TAGLINES, HOME_TAGLINES } from "./engine.js?v=circuit11";
import { connectPollinations, disconnectPollinations, getAccessToken, takeDraft } from "./auth.js?v=circuit6";
import { forgeFighter, loadFighterAvatar, generateCustomRumour } from "./pollinations.js?v=circuit16";
import { isSoundEnabled, toggleSound, playBell, playHit, playExploit, playMiss, playWin, playLoss } from "./audio.js?v=circuit6";
import { unknowns, petes, venues, unknownPortrait, petePortrait, venueScenery } from "./offline-art.js?v=circuit12";

const $ = (selector) => document.querySelector(selector);
const lineInput = $("#fighter-line");
const count = $("[data-count]");
const scoutCount = $("[data-scout-count]");
const scoutQuestion = $("[data-scout-question]");
const scoutAnswer = $("[data-scout-answer]");
const scoutButton = $('[data-action="scout"]');
const cycleScoutButton = $('[data-action="cycle-scout"]');
const bribeButton = $('[data-action="bribe-scout"]');
const homeLookBadge = $("[data-home-look]");
const awayLookBadge = $("[data-away-look]");
const form = $("[data-fighter-form]");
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
const boutResult = $("[data-bout-result]");
const tapeEmpty = $("[data-tape-empty]");
const tapeLog = $("[data-tape-log]");
const roundLog = $("[data-round-log]");
const cornerBreak = $("[data-corner-break]");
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
const zoomLine = $("[data-zoom-line]");
const zoomTag = $("[data-zoom-tag]");
const closeZoomButton = $("[data-action='close-zoom']");
const homeAvatar = $("[data-home-avatar]");
const awayAvatar = $("[data-away-avatar]");
const stageHomeArt = $("[data-stage-home-art]");
const stageAwayArt = $("[data-stage-away-art]");
const ringRopes = $(".ring-ropes");
const homeMark = $("[data-home-mark]");
const homeRingName = $(".corner-home .corner-label b");
const ringScenery = $("[data-ring-scenery]");
const stageVenue = $("[data-stage-venue]");
const challengerName = $("[data-challenger-name]");
const challengerLine = $("[data-challenger-line]");
const challengerTraits = $("[data-challenger-traits]");
const challengerMoves = $("[data-challenger-moves]");
const resultStampWrap = $("[data-result-stamp-wrap]");
const resultStamp = $("[data-result-stamp]");
const seriesRecap = $("[data-series-recap]");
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
    "Scouting the one-line description for quirks…",
    "Signing three surprise moves with the promoter…",
    "Setting the opening odds against Pigeon Pete…",
];
let forgeTimer = null;
const MAX_BOUTS = 3;
let boutNumber = 1;
const seriesResults = [];
let fightInProgress = false;
let tactic = "push";
let currentLine = "";
let currentFighter = null;
let rematch = 0;
let lastFightTape = null;
let ticket = null;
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

function renderOpeningArtwork() {
    renderVenue();
    homeRingName.textContent = artwork.unknown.name;
    homeMark.textContent = "";
    stageHomeArt.replaceChildren(homeMark);
    stageHomeArt.insertAdjacentHTML("beforeend", unknownPortrait(artwork.unknown));
    stageAwayArt.innerHTML = petePortrait(artwork.pete);
}

function pickInitialRumourIndex() {
    let lastRumourId = null;
    try {
        lastRumourId = localStorage.getItem("basement-circuit:last-rumour");
    } catch {}
    const candidates = CORNER_RUMOURS.map((r, i) => ({ id: r.id, index: i }))
        .filter((r) => r.id !== lastRumourId);
    const pool = candidates.length > 0 ? candidates : CORNER_RUMOURS.map((r, i) => ({ id: r.id, index: i }));
    const picked = pool[Math.floor(Math.random() * pool.length)];
    try {
        localStorage.setItem("basement-circuit:last-rumour", picked.id);
    } catch {}
    return picked.index;
}

let currentRumourIndex = pickInitialRumourIndex();

function applyRumour(index) {
    currentRumourIndex = (index + CORNER_RUMOURS.length) % CORNER_RUMOURS.length;
    const rumour = CORNER_RUMOURS[currentRumourIndex];
    if (scoutCount) {
        scoutCount.textContent = rumour.scout || `SCOUT ${String(currentRumourIndex + 1).padStart(2, "0")} / ${String(CORNER_RUMOURS.length).padStart(2, "0")}`;
    }
    if (scoutQuestion) scoutQuestion.textContent = rumour.question;
    scoutAnswer.hidden = true;
    scoutAnswer.textContent = "";
    scoutButton.disabled = false;
    scoutButton.querySelector("span").textContent = "ASK AROUND";
    if (fightPanel && !fightPanel.hidden) {
        renderChallengerCard(rumour);
    }
}

function randomizeTaglines(preserveHomeIfDossier = false) {
    if (awayLookBadge) {
        const awayTag = PETE_TAGLINES[Math.floor(Math.random() * PETE_TAGLINES.length)];
        awayLookBadge.textContent = awayTag;
    }
    if (homeLookBadge && (!preserveHomeIfDossier || !currentFighter)) {
        const homeTag = HOME_TAGLINES[Math.floor(Math.random() * HOME_TAGLINES.length)];
        homeLookBadge.textContent = homeTag;
    }
}

const draft = takeDraft();
if (draft) {
    lineInput.value = draft;
    count.textContent = String(draft.length);
}

lineInput.addEventListener("input", () => {
    count.textContent = String(lineInput.value.length);
    if (status.classList.contains("is-scout-warning") && status.textContent !== "Get the word from the corner before you write your contender.") {
        status.classList.remove("is-scout-warning");
        status.textContent = "A good line can beat a bad matchup.";
    }
});

scoutButton.addEventListener("click", () => {
    if (currentFighter) return;
    const rumour = CORNER_RUMOURS[currentRumourIndex];
    scoutAnswer.textContent = rumour.clue;
    scoutAnswer.hidden = false;
    scoutButton.disabled = true;
    scoutButton.querySelector("span").textContent = "THE WORD IS OUT";
    if (status.classList.contains("is-scout-warning")) {
        status.classList.remove("is-scout-warning");
        status.textContent = "Corner whispered. Now write your contender below.";
    }
});

cycleScoutButton?.addEventListener("click", () => {
    if (currentFighter) return;
    const available = CORNER_RUMOURS.map((_, i) => i).filter((i) => i !== currentRumourIndex);
    const nextIndex = available.length > 0 ? available[Math.floor(Math.random() * available.length)] : 0;
    applyRumour(nextIndex);
    try {
        localStorage.setItem("basement-circuit:last-rumour", CORNER_RUMOURS[nextIndex].id);
    } catch {}
});

bribeButton?.addEventListener("click", async () => {
    if (currentFighter) return;
    const token = getAccessToken();
    if (!token) {
        status.classList.remove("is-scout-warning");
        status.textContent = "Connect Pollinations to bribe the informant for live AI rumours.";
        connectButton.focus({ preventScroll: true });
        return;
    }
    bribeButton.disabled = true;
    const labelSpan = bribeButton.querySelector("span");
    if (labelSpan) labelSpan.textContent = "BRIBING…";
    else bribeButton.textContent = "BRIBING…";
    status.classList.remove("is-scout-warning");
    status.textContent = "Passing coins across the table for the latest cellar whisper…";
    try {
        const customRumour = await generateCustomRumour(token);
        CORNER_RUMOURS.unshift(customRumour);
        applyRumour(0);
        scoutAnswer.textContent = customRumour.clue;
        scoutAnswer.hidden = false;
        scoutButton.disabled = true;
        scoutButton.querySelector("span").textContent = "THE WORD IS OUT";
        try {
            localStorage.setItem("basement-circuit:last-rumour", customRumour.id);
        } catch {}
        status.textContent = "The informant took the bribe. Read the secret flaw above!";
    } catch (err) {
        showRequestError(err, "The informant pocketed your coins and slipped away.");
    } finally {
        bribeButton.disabled = false;
        if (labelSpan) labelSpan.textContent = "✦ BRIBE INFORMANT";
        else bribeButton.textContent = "✦ BRIBE INFORMANT";
    }
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    currentLine = lineInput.value.trim().replace(/\s+/g, " ");
    if (!scoutAnswer.textContent) {
        status.classList.add("is-scout-warning");
        status.innerHTML = `
            <span class="status-manicule" aria-hidden="true">
                <svg viewBox="0 0 32 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M30 4v12" />
                    <path d="M26 3v14" />
                    <path d="M22 3v14" />
                    <path d="M22 6c-2-3-6-3-8-1l-3 3" />
                    <path d="M12 8H3c-1.1 0-2 .9-2 2s.9 2 2 2h9" />
                    <path d="M12 12h4c1.1 0 2 .7 2 1.5s-.9 1.5-2 1.5h-3" />
                    <path d="M13 15h4c1.1 0 2 .7 2 1.5s-.9 1.5-2 1.5h-4" />
                </svg>
            </span>
            <span>Get the word from the corner before you write your contender.</span>
        `;
        status.scrollIntoView({ behavior: "smooth", block: "center" });
        scoutButton.focus({ preventScroll: true });
        return;
    }
    status.classList.remove("is-scout-warning");
    const validation = validateContenderLine(currentLine);
    if (!validation.ok) {
        status.classList.add("is-scout-warning");
        status.textContent = validation.reason;
        status.scrollIntoView({ behavior: "smooth", block: "center" });
        lineInput.focus({ preventScroll: true });
        return;
    }
    status.classList.remove("is-scout-warning");
    boutNumber = 1;
    seriesResults.length = 0;
    rematch = 0;
    roundLog.replaceChildren();
    boutResult.hidden = true;
    if (resultStampWrap) resultStampWrap.hidden = true;
    const token = getAccessToken();
    const submitButton = form.querySelector("[type='submit']");
    submitButton.disabled = true;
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
    status.textContent = token ? "The artist’s got your line. Give them a moment." : "The house artist’s sketching a practice card.";
    try {
        const activeRumour = CORNER_RUMOURS[currentRumourIndex];
        const fighter = token
            ? await forgeFighter(currentLine, token, activeRumour)
            : { ...makeFighter(currentLine, activeRumour), name: artwork.unknown.name };
        clearInterval(forgeTimer);
        forgePanel.hidden = true;
        $(".home-art")?.classList.remove("is-inking");
        if (fighter.dq) {
            status.textContent = fighter.reason || "The referee’s called a foul. Try a different contender.";
            submitButton.innerHTML = 'Make the intro <span aria-hidden="true">↗</span>';
            submitButton.disabled = false;
            form.setAttribute("aria-busy", "false");
            return;
        }
        ticket = { seed: crypto.getRandomValues(new Uint32Array(1))[0], wary: false, adapts: true, counterRound: 0 };
        showDossier(currentLine, fighter, Boolean(token));
    } catch (error) {
        clearInterval(forgeTimer);
        forgePanel.hidden = true;
        $(".home-art")?.classList.remove("is-inking");
        if (error?.status === 401) {
            disconnectPollinations();
            renderAuthState();
        }
        showRequestError(error, "The press lost the thread. Try again.");
        submitButton.innerHTML = 'Make the intro <span aria-hidden="true">↗</span>';
        submitButton.disabled = false;
        form.setAttribute("aria-busy", "false");
    }
});

$("[data-action='start-fight']").addEventListener("click", () => playFight());
returnCornerButton?.addEventListener("click", () => {
    if (boutNumber <= MAX_BOUTS && returnCornerButton.dataset.action === "return-corner") {
        fightPanel.scrollIntoView({ behavior: "smooth", block: "start" });
        randomizeTaglines(true);
        renderChallengerCard(CORNER_RUMOURS[currentRumourIndex]);
        startFightButton.disabled = false;
        returnCornerButton.disabled = true;
        if (homeHpVal && currentFighter) homeHpVal.textContent = `${currentFighter.maxHp} HP`;
        if (homeHpBar) homeHpBar.style.width = "100%";
        $("[data-fight-status]").textContent = `Corner sponge down complete. HP restored to full (${currentFighter?.maxHp || 76} HP) for Bout 0${boutNumber}.`;
    } else {
        lineInput.readOnly = false;
        lineInput.value = "";
        count.textContent = "0";
        const submitButton = form.querySelector("[type='submit']");
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.innerHTML = 'Make the intro <span aria-hidden="true">↗</span>';
        }
        if (cycleScoutButton) {
            cycleScoutButton.disabled = false;
            cycleScoutButton.removeAttribute("title");
        }
        if (bribeButton) {
            bribeButton.disabled = false;
            bribeButton.removeAttribute("title");
        }
        form.setAttribute("aria-busy", "false");
        renderAuthState();
        currentFighter = null;
        boutNumber = 1;
        rematch = 0;
        lastFightTape = null;
        ticket = null;
        petePortraitFighter = null;
        cornerSketch = null;
        releasePortrait(homeAvatar);
        releasePortrait(awayAvatar);
        homeAvatar.replaceChildren();
        awayAvatar.replaceChildren();
        if (location.hash.startsWith("#fight=")) {
            history.replaceState(null, "", location.pathname + location.search);
        }
        fightPanel.hidden = true;
        boutResult.hidden = true;
        applyRumour(currentRumourIndex);
        artwork = openingArtwork;
        renderOpeningArtwork();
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
        const cornerHome = $(".corner-home");
        const cornerAway = $(".corner-away");
        cornerHome?.classList.remove("is-series-winner", "is-series-loser");
        cornerAway?.classList.remove("is-series-winner", "is-series-loser");
        const healthStatus = $(".health-row span");
        if (healthStatus) {
            healthStatus.textContent = "WAITING ON THE INTRODUCTIONS";
            healthStatus.className = "";
        }
        if (seriesStamp) seriesStamp.textContent = `BOUT 01 / 03`;
        if (matchmakerSub) matchmakerSub.textContent = `BOUT 01 / 03 · SEVEN ROUNDS`;
        status.textContent = "A good line can beat a bad matchup.";
        $("#top")?.scrollIntoView({ behavior: "smooth", block: "start" });
        lineInput.focus();
    }
});
shareButton.addEventListener("click", shareFight);
$("[data-action='how']").addEventListener("click", showHowToPlay);
connectButton.addEventListener("click", async () => {
    if (getAccessToken()) {
        disconnectPollinations();
        renderAuthState();
        status.textContent = "Pollinations disconnected on this device.";
        return;
    }
    try {
        await connectPollinations(lineInput.value.trim());
    } catch (error) {
        status.textContent = error instanceof Error ? error.message : "Couldn’t open the Pollinations sign-in.";
    }
});

function makeTrait(label, value) {
    const card = document.createElement("div");
    const icon = document.createElement("span");
    const name = document.createElement("span");
    const trait = document.createElement("b");
    card.className = `trait-card trait-${label.toLowerCase()}`;
    icon.className = "trait-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = ({ Strength: "✦", Weakness: "◌", Quirk: "✳", Power: "◆", Speed: "↗", Guard: "⬡", Look: "◉" })[label] ?? "·";
    name.textContent = label;
    if (["Power", "Speed", "Guard"].includes(label)) {
        const num = Math.max(1, Math.min(8, Math.round(Number(value)) || 1));
        const pips = Array.from({ length: 8 }, (_, i) => `<i class="${i < num ? "pip-on" : "pip-off"}"></i>`).join("");
        trait.className = "trait-stat-row";
        trait.innerHTML = `<span class="stat-val">${num}</span><span class="stat-pips" aria-hidden="true">${pips}</span>`;
    } else {
        trait.textContent = value;
    }
    card.append(icon, name, trait);
    return card;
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

function renderContenderPortrait(fighter, generatePortrait) {
    releasePortrait(homeAvatar);
    stageHomeArt.replaceChildren(homeMark);
    stageHomeArt.insertAdjacentHTML("beforeend", unknownPortrait(artwork.unknown));
    homeAvatar.replaceChildren(cropPortrait(stageHomeArt.querySelector("svg")));
    resetPortraitCheck(false);
    if (generatePortrait) void inkPortrait(fighter, false);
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
    network: "The image request could not reach or finish talking to Pollinations.",
    timeout: "The image request timed out.",
    unreadable: "Pollinations returned an image the browser could not read.",
};

function portraitProblem({ problem, status }) {
    if (problem) return portraitProblems[problem];
    if (status === 401) return "The Pollinations session was rejected. Reconnect to try again.";
    if (status === 402) return "The Pollinations budget or balance could not cover the image.";
    if (status === 403) return "Pollinations denied access to the image request.";
    if (status === 429) return "Pollinations rate-limited the image request. Wait a moment before retrying.";
    if (status >= 500) return "The image service was unavailable.";
    return `Pollinations rejected the image request (HTTP ${status}).`;
}

function showPortraitFailure(panel, attempts) {
    const last = attempts.at(-1);
    panel.querySelector("[data-portrait-status]").textContent = portraitProblem(last) + " Showing the house sketch.";
    const details = panel.querySelector("details");
    details.querySelector("ul").replaceChildren(...attempts.map((attempt) => {
        const item = document.createElement("li");
        const status = attempt.status ? `HTTP ${attempt.status}` : "";
        const result = attempt.problem ? portraitProblem(attempt) : "";
        const reference = attempt.requestId ? `Request ID ${attempt.requestId}` : "";
        item.textContent = [attempt.model, status, result, reference].filter(Boolean).join(" · ");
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
    note.textContent = isPete ? "Inking Pete’s portrait…" : "Inking your portrait…";
    const { url, attempts } = await loadFighterAvatar(fighter, isPete, token, isPete ? ticket.seed : "");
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
    if (zoomDialog.open && zoomDialog.dataset.corner === (isPete ? "away" : "home")) {
        zoomMedia.replaceChildren(image.cloneNode());
    }
}

function renderChallengerCard(rumour) {
    const challenger = makeChallenger(rumour, rematch, ticket);
    if (challengerName) challengerName.textContent = challenger.name;
    const billing = $("[data-house-billing]");
    billing.textContent = challenger.title;
    billing.hidden = false;
    const memory = $("[data-house-memory]");
    memory.textContent = ticket?.wary ? rematchRead(rumour.id, ticket.adapts) : "";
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
    if (challengerMoves) {
        challengerMoves.replaceChildren(...(challenger.moves ?? []).map((move) => {
            const chip = document.createElement("span");
            chip.className = "move-chip";
            chip.textContent = move.name.toLocaleLowerCase("en-GB").replace(/\b\p{L}/gu, (letter) => letter.toLocaleUpperCase("en-GB"));
            return chip;
        }));
    }
    const drawing = document.createElement("template");
    drawing.innerHTML = petePortrait(artwork.pete, challenger.kit);
    const portrait = drawing.content.firstElementChild;
    cornerSketch = cropPortrait(portrait);
    return { challenger, portrait };
}

function showDossier(line, fighter, fromPollinations = false, rumour = CORNER_RUMOURS[currentRumourIndex]) {
    currentFighter = fighter;
    lineInput.readOnly = true;
    form.querySelector("[type='submit']").disabled = true;
    form.querySelector("[type='submit']").textContent = "LINE SEALED";
    form.setAttribute("aria-busy", "false");
    if (cycleScoutButton) {
        cycleScoutButton.disabled = true;
        cycleScoutButton.title = "Rumour locked for the active bout series";
    }
    if (bribeButton) {
        bribeButton.disabled = true;
        bribeButton.title = "Matchup sealed. Bribe available when drafting a new card";
    }
    if (scoutButton) {
        scoutButton.disabled = true;
    }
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
    $("[data-fighter-name]").textContent = fighter.name;
    homeRingName.textContent = fighter.name;
    if (homeHpVal) homeHpVal.textContent = `${fighter.maxHp} HP`;
    if (homeHpBar) homeHpBar.style.width = "100%";
    if (seriesStamp) seriesStamp.textContent = `BOUT 01 / 03`;
    if (matchmakerSub) matchmakerSub.textContent = `BOUT 01 / 03 · SEVEN ROUNDS`;
    startFightButton.innerHTML = 'Ring Bout 1 <span aria-hidden="true">↗</span>';
    startFightButton.disabled = false;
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
    const moves = $("[data-fighter-moves]");
    moves.replaceChildren(...(fighter.moves ?? []).map((move) => {
        const chip = document.createElement("span");
        chip.className = "move-chip";
        chip.textContent = move.name.toLocaleLowerCase("en-GB").replace(/\b\p{L}/gu, (letter) => letter.toLocaleUpperCase("en-GB"));
        return chip;
    }));
    renderContenderPortrait(fighter, fromPollinations);
    const { challenger, portrait } = renderChallengerCard(rumour);
    releasePortrait(awayAvatar);
    stageAwayArt.replaceChildren(portrait);
    awayAvatar.replaceChildren(cornerSketch.cloneNode(true));
    resetPortraitCheck(true);
    petePortraitFighter = fromPollinations ? challenger : null;
    if (petePortraitFighter) void inkPortrait(petePortraitFighter, true);
    $("[data-fight-status]").textContent = fromPollinations ? "Card inked by Pollinations." : "Local rules preview · no credit used.";
    fightPanel.hidden = false;
    boutResult.hidden = true;
    if (resultStampWrap) resultStampWrap.hidden = true;
    status.textContent = "Your fighter’s on the card. Ring the bell when you’re ready.";
    fightPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function makeRoundEntry(event) {
    const item = document.createElement("li");
    const round = document.createElement("b");
    const mark = document.createElement("span");
    const description = document.createElement("p");
    const damage = document.createElement("small");

    round.textContent = event.round === 8 ? "Tie-Breaker" : `Round ${event.round}`;
    if (event.round === 8) item.className = "round-sudden-death ";
    mark.className = "event-mark";
    mark.setAttribute("aria-hidden", "true");
    description.textContent = event.text;

    if (event.damage === 0) {
        item.className += "round-miss hit-miss";
        mark.textContent = "↝";
        damage.textContent = "0 damage";
    } else if (event.counter) {
        item.className += "round-hit hit-exploit";
        mark.textContent = "★";
        damage.textContent = `-${event.damage} PETE (EXPLOIT)`;
    } else if (event.isHome) {
        item.className += "round-hit hit-dealt";
        mark.textContent = "✦";
        damage.textContent = `-${event.damage} PETE`;
    } else {
        item.className += "round-hit hit-taken";
        mark.textContent = "▼";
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

const cornerProps = {
    clocks: ["Wind the watch", "Pete’s plugged his ears with cotton wool."],
    horns: ["Sound the horn", "Pete’s come back in earmuffs."],
    crisps: ["Crinkle the packet", "Pete’s already eaten. There’s salt on his gloves."],
    mirrors: ["Flash the mirror", "Pete’s chalked over every shiny buckle."],
    water: ["Soak his wings", "Pete’s waxed his feathers against the splash."],
    whistles: ["Blow the whistle", "Pete’s pulled his cap down over his ears."],
    umbrellas: ["Open the umbrella", "Pete’s keeping one eye on the umbrella catch."],
    balloons: ["Pop the balloon", "Pete’s braced for the pop before the bell even goes."],
};

function rematchRead(id, adapts) {
    if (!adapts) return "Pete remembers your last distraction and keeps his guard up.";
    const detail = cornerProps[id]?.[1] ?? "Pete keeps a wing free for the trick that caught him last time.";
    return detail + " He’s watching your hands. Push in round four to catch him looking.";
}

async function callFromCorner(round, read, prepared, rumour) {
    const options = round === 6 ? ["rumour", "hold"] : ["push", "brace", "gamble"];
    if (round === 4 && prepared) options.push("rumour");
    for (const button of cornerBreak.querySelectorAll("[data-call]")) {
        button.hidden = !options.includes(button.dataset.call);
    }
    $("#corner-heading").textContent = `Before round ${round}`;
    const prop = cornerBreak.querySelector("[data-call='rumour'] b");
    prop.textContent = rumour.action || cornerProps[rumour.id]?.[0] || rumour.moves?.[0]?.name || "Spring the rumour";
    $("[data-corner-sketch]").replaceChildren(cornerSketch.cloneNode(true));
    $("[data-corner-read]").textContent = read;
    cornerBreak.hidden = false;
    $("#corner-heading").focus();
    const choice = await new Promise((resolve) => {
        function choose(event) {
            const call = event.target.closest("[data-call]")?.dataset.call;
            if (!options.includes(call)) return;
            cornerBreak.removeEventListener("click", choose);
            resolve(call);
        }
        cornerBreak.addEventListener("click", choose);
    });
    cornerBreak.hidden = true;
    return choice;
}

async function playFight(replay = null) {
    if (!currentLine || fightInProgress) return;
    fightInProgress = true;
    startFightButton.disabled = true;
    if (returnCornerButton) returnCornerButton.disabled = true;
    shareButton.disabled = true;
    shareButton.textContent = "SHARE THIS TAPE ↗";
    if (resultStampWrap) resultStampWrap.hidden = true;
    seriesRecap.hidden = true;
    const activeRumour = replay?.rumour ?? CORNER_RUMOURS[currentRumourIndex];
    const fighter = currentFighter ?? makeFighter(currentLine, activeRumour);
    if (!replay) {
        tactic = "hold";
        ticket.counterRound = 0;
    }
    const simulate = () => simulateFight(currentLine, tactic, rematch, fighter, activeRumour, ticket);
    let bout = simulate();

    playBell();

    const homePips = Array.from(document.querySelectorAll(".health-row div:first-child i"));
    const awayPips = Array.from(document.querySelectorAll(".health-row .health-away i"));
    const healthStatus = $(".health-row span");
    const cornerHome = $(".corner-home");
    const cornerAway = $(".corner-away");

    homePips.forEach((pip) => pip.classList.add("pip-on"));
    awayPips.forEach((pip) => pip.classList.add("pip-on"));
    if (healthStatus) healthStatus.textContent = `BOUT ${boutNumber} OF 3 · UNDERWAY`;

    roundLog.replaceChildren();
    $("[data-result-title]").textContent = "The bell goes";
    if (homeHpVal && bout.fighter) homeHpVal.textContent = `${bout.fighter.maxHp} / ${bout.fighter.maxHp} HP`;
    if (homeHpBar) homeHpBar.style.width = "100%";
    if (awayHpVal && bout.challenger) awayHpVal.textContent = `${bout.challenger.maxHp} / ${bout.challenger.maxHp} HP`;
    if (awayHpBar) awayHpBar.style.width = "100%";
    boutResult.hidden = false;
    boutResult.scrollIntoView({ behavior: "smooth", block: "start" });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (let index = 0; index < bout.log.length; index += 1) {
        const round = bout.log[index].round;
        const prepared = fighter.hasExploit || fighter.hasCrisps;
        if (ticket && round !== bout.log[index - 1]?.round
            && (round === 4 || (round === 6 && prepared && ticket.counterRound !== 4))) {
            const read = round === 4 ? bout.challenger.tell : "Last chance. Pete’s watching your hands now. A distraction is easier to spot.";
            const reminder = prepared && ticket.wary && round === 4 ? " " + rematchRead(activeRumour.id, ticket.adapts) : "";
            const tip = round === 4 && prepared ? " Spring the rumour now or save it for a riskier try in round six." : "";
            if (!replay) {
                const call = await callFromCorner(round, read + reminder + tip, prepared, activeRumour);
                if (round === 4) tactic = call;
                if (call === "rumour") ticket.counterRound = round;
                // Choices only affect the coming round. The ticket reproduces the rounds already shown.
                bout = simulate();
            }
            const call = round === 4 ? tactic : ticket.counterRound === 6 ? "rumour" : "hold";
            const calls = { push: "Trade harder hits.", brace: "Cover up.", gamble: "Take the wild swing.", rumour: "Spring the rumour.", hold: "Keep boxing." };
            const note = document.createElement("li");
            note.className = "corner-note";
            note.textContent = `Corner, round ${round}. ${read} ${calls[call]}`;
            roundLog.append(note);
        }
        const event = bout.log[index];
        const entry = makeRoundEntry(event);
        roundLog.append(entry);
        entry.scrollIntoView({ behavior: "smooth", block: "end" });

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

        if (event.damage > 0) {
            if (!reducedMotion && (event.critical || event.counter || event.damage >= 15)) {
                ringRopes.animate([
                    { transform: "translateY(0)" }, { transform: "translateY(4px)" },
                    { transform: "translateY(-2px)" }, { transform: "translateY(0)" },
                ], { duration: 260, easing: "ease-out" });
            }
            const defender = event.isHome ? cornerAway : cornerHome;
            if (defender) {
                defender.classList.remove("is-hit");
                void defender.offsetWidth;
                defender.classList.add("is-hit");
            }
        }

        if (event.damage === 0) {
            playMiss();
        } else if (event.counter) {
            playExploit();
        } else {
            playHit(event.critical);
        }

        const next = bout.log[index + 1];
        await wait(reducedMotion ? 40 : next?.round !== event.round ? 580 : 380);
    }

    const verdictEntry = makeVerdictEntry(bout);
    roundLog.append(verdictEntry);
    verdictEntry.scrollIntoView({ behavior: "smooth", block: "end" });

    const finalEvent = bout.log.at(-1);
    if (finalEvent) {
        if (homeHpVal) homeHpVal.textContent = finalEvent.homeHp <= 0 ? `0 / ${finalEvent.homeMaxHp} HP (KO'D)` : `${finalEvent.homeHp} / ${finalEvent.homeMaxHp} HP`;
        if (awayHpVal) awayHpVal.textContent = finalEvent.awayHp <= 0 ? `0 / ${finalEvent.awayMaxHp} HP (KO'D)` : `${finalEvent.awayHp} / ${finalEvent.awayMaxHp} HP`;
    }

    if (!replay) seriesResults.push({ won: bout.won, verdict: bout.verdict });
    if (bout.won) playWin();
    else playLoss();
    if (healthStatus) {
        healthStatus.textContent = `${bout.winner.toUpperCase()} WINS · ${bout.verdict} (${bout.rounds} ROUNDS)`;
    }

    if (resultStampWrap && resultStamp) {
        resultStampWrap.hidden = false;
        resultStamp.className = `result-stamp ${bout.won ? "is-win" : "is-loss"}`;
        resultStamp.textContent = bout.won ? `${bout.fighter.name.toUpperCase()} WINS` : `${bout.challenger.name.toUpperCase()} WINS`;
    }

    $("[data-result-title]").textContent = bout.won
        ? `${bout.fighter.name} wins by ${bout.verdict.toLowerCase()}`
        : `${bout.challenger.name} wins by ${bout.verdict.toLowerCase()}`;

    const tape = replay?.tape ?? recordFight(fighter, activeRumour);
    if (!replay && bout.log.some((event) => event.counter)) ticket.wary = true;
    if (replay) {
        startFightButton.textContent = "Tape complete";
        if (matchmakerSub) matchmakerSub.textContent = `RECORDED BOUT ${boutNumber}`;
        returnCornerButton.textContent = "DRAFT NEW CONTENDER ↑";
        returnCornerButton.dataset.action = "new-card";
        returnCornerButton.disabled = false;
        $("[data-fight-status]").textContent = "Shared tape complete · no credit used.";
    } else if (boutNumber < MAX_BOUTS) {
        boutNumber += 1;
        rematch = boutNumber - 1;
        startFightButton.disabled = true;
        startFightButton.innerHTML = `Ring Bout 0${boutNumber} <span aria-hidden="true">↗</span>`;
        if (matchmakerSub) matchmakerSub.textContent = `BOUT 0${boutNumber} / 03 · SEVEN ROUNDS`;
        if (seriesStamp) seriesStamp.textContent = `BOUT 0${boutNumber} / 03`;
        if (returnCornerButton) {
            returnCornerButton.textContent = `RETURN TO CORNER (RESTORE HP FOR BOUT 0${boutNumber}) ↑`;
            returnCornerButton.dataset.action = "return-corner";
            returnCornerButton.disabled = false;
        }
        $("[data-fight-status]").textContent = `Return to your corner for fresh water and Pete’s next billing.`;
    } else {
        startFightButton.disabled = true;
        startFightButton.innerHTML = 'Series Complete <span aria-hidden="true">✓</span>';
        const seriesWins = seriesResults.filter(({ won }) => won).length;
        const seriesLosses = seriesResults.length - seriesWins;
        const seriesWon = seriesWins > seriesLosses;
        const seriesVerdict = seriesWon ? "SERIES WON" : "SERIES LOST";
        const winnerName = seriesWon ? (currentFighter?.name?.toUpperCase() || "YOU") : "PIGEON PETE";
        const score = `${seriesWins}-${seriesLosses}`;
        const boutPhrases = ["took the opener", "won the second", "took the last"];
        const finishes = {
            KNOCKOUT: "by knockout",
            "SUDDEN-DEATH KNOCKOUT": "by knockout in sudden death",
            "TIE-BREAKER DECISION": "on a tie-break",
            "SPLIT DECISION": "by split decision",
            "UNANIMOUS DECISION": "on points",
            "UNDERGROUND VERDICT": "on the house’s call",
        };
        const [opener, second, last] = seriesResults.map(({ won, verdict }, index) =>
            `${won ? (index === 0 ? "You" : "you") : "Pete"} ${boutPhrases[index]} ${finishes[verdict]}`);
        const recap = `${opener}, ${second} and ${last}.`;
        const belt = seriesWon ? "The Odd Belt is yours." : "Pete keeps the Odd Belt.";
        seriesRecap.textContent = `${recap} ${belt}`;
        seriesRecap.hidden = false;

        if (boutStripLeft) boutStripLeft.textContent = `SERIES CONCLUDED · 3 BOUTS`;
        if (boutStripRight) {
            boutStripRight.textContent = `CHAMPION: ${winnerName} (${score})`;
            boutStripRight.style.color = seriesWon ? "var(--acid)" : "#f77a63";
        }
        if (stageMark) {
            stageMark.textContent = score;
            stageMark.className = `stage-mark ${seriesWon ? "is-series-win" : "is-series-loss"}`;
        }
        if (stageCaption) {
            stageCaption.textContent = seriesWon ? "SERIES CHAMPION" : "PETE RETAINS BELT";
            stageCaption.classList.add("is-series-verdict");
        }
        if (healthStatus) {
            healthStatus.textContent = `🏆 ${winnerName} WINS THE SERIES (${score}) · BOUT 3: ${bout.winner.toUpperCase()} (${bout.verdict})`;
            healthStatus.className = `is-series-verdict ${seriesWon ? "is-win" : "is-loss"}`;
        }
        if (cornerHome && cornerAway) {
            if (seriesWon) {
                cornerHome.classList.add("is-series-winner");
                cornerAway.classList.add("is-series-loser");
            } else {
                cornerAway.classList.add("is-series-winner");
                cornerHome.classList.add("is-series-loser");
            }
        }
        if (boutFooterLeft) boutFooterLeft.textContent = `FINAL STANDING: ${seriesWins} WINS · ${seriesLosses} LOSSES`;
        if (boutFooterRight) boutFooterRight.textContent = seriesWon ? "ODD BELT CLAIMED · CONTENDER TRIUMPHS" : "HOUSE RETAINS THE PURSE";

        if (matchmakerSub) matchmakerSub.textContent = `SERIES CONCLUDED · ${seriesWins}W - ${seriesLosses}L`;
        if (seriesStamp) seriesStamp.textContent = `${seriesWins}W - ${seriesLosses}L`;
        if (returnCornerButton) {
            returnCornerButton.textContent = `SERIES ${seriesVerdict} (${seriesWins}W - ${seriesLosses}L) · DRAFT NEW CONTENDER ↑`;
            returnCornerButton.dataset.action = "new-card";
            returnCornerButton.disabled = false;
        }
        $("[data-fight-status]").textContent = `3 Bouts Concluded · ${seriesVerdict} (${seriesWins}W - ${seriesLosses}L). Draft a new contender.`;
    }

    lastFightTape = tape;
    shareButton.disabled = false;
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

function makeVerdictEntry(bout) {
    const item = document.createElement("li");
    item.className = `round-verdict ${bout.won ? "verdict-win" : "verdict-loss"}`;

    const banner = document.createElement("div");
    banner.className = "verdict-banner";

    const badge = document.createElement("span");
    badge.className = "verdict-badge";
    badge.textContent = bout.won ? "OFFICIAL WINNER" : "HOUSE VICTORY";

    const heading = document.createElement("h3");
    heading.textContent = bout.won ? `${bout.fighter.name} WINS!` : `${bout.challenger.name} WINS!`;

    const detail = document.createElement("p");
    detail.textContent = `${bout.verdict} · ${bout.rounds} ROUNDS CONTESTED`;

    banner.append(badge, heading, detail);
    item.append(banner);
    return item;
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
        status.textContent = "The bout’s in the book. Your browser couldn’t save the tape.";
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

function recordFight(fighter, rumour) {
    const tape = { v: 4, line: currentLine, tactic, rematch, rumourId: rumour.id, fighter, ticket, artwork: artworkIds(artwork) };
    if (rumour.id.startsWith("ai-whisper-")) {
        tape.rumour = {
            question: rumour.question,
            clue: rumour.clue,
            preset: rumour.preset,
            counterText: rumour.counterText(fighter),
        };
    }
    return JSON.stringify(tape);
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

function validTapeStat(value) {
    return Number.isInteger(value) && value >= 1 && value <= 8;
}

function validCornerTicket(tape) {
    const item = tape.ticket;
    return Number.isInteger(item?.seed) && item.seed >= 0 && item.seed <= 0xffffffff
        && typeof item.wary === "boolean" && [0, 4, 6].includes(item.counterRound)
        && ["hold", "push", "brace", "gamble", "rumour"].includes(tape.tactic)
        && (item.counterRound === 4) === (tape.tactic === "rumour")
        && (!item.counterRound || tape.fighter.hasExploit || tape.fighter.hasCrisps)
        && Number.isInteger(tape.rematch) && tape.rematch >= 0 && tape.rematch < MAX_BOUTS;
}

function validTapeMoves(moves) {
    return Array.isArray(moves) && moves.length === 3 && moves.every((move) =>
        typeof move?.name === "string" && ["strike", "trick", "feint", "brace"].includes(move.kind)
    );
}

function validTapeFighter(fighter) {
    return fighter && ["name", "look", "strength", "weakness", "quirk"].every((field) => typeof fighter[field] === "string")
        && ["power", "speed", "guard"].every((stat) => validTapeStat(fighter.stats?.[stat]))
        && Number.isInteger(fighter.maxHp) && fighter.maxHp >= 54 && fighter.maxHp <= 92
        && Number.isInteger(fighter.specificity) && fighter.specificity >= 0 && fighter.specificity <= 3
        && typeof fighter.hasExploit === "boolean" && typeof fighter.hasCrisps === "boolean"
        && validTapeMoves(fighter.moves);
}

function readTapeRumour(tape) {
    const builtIn = CORNER_RUMOURS.find((rumour) => rumour.id === tape.rumourId);
    if (tape.v === 1 && builtIn?.id === "horns") {
        // The first tape format reconstructs the contender using the original singular keywords.
        return { ...builtIn, pattern: /\b(bell|horn|whistle|gong|siren|cymbal|shout|rattle|trumpet|alarm)\b/i };
    }
    if (builtIn) return builtIn;
    const rumour = tape.rumour;
    const preset = rumour?.preset;
    if (tape.v < 2 || !/^ai-whisper-\d+$/.test(tape.rumourId)
        || typeof rumour?.question !== "string" || typeof rumour.clue !== "string"
        || typeof rumour.counterText !== "string" || typeof preset?.title !== "string"
        || typeof preset.flaw !== "string" || !validTapeMoves(preset.moves)
        || !["power", "speed", "guard"].every((stat) => validTapeStat(preset[stat]))) return null;
    return { ...rumour, id: tape.rumourId, counterText: () => rumour.counterText };
}

function openSharedFight() {
    const hash = window.location.hash;
    if (!hash.startsWith("#fight=")) return;
    const tapeUnavailable = "This tape is missing information needed to replay the bout.";
    let tape;
    try {
        if (hash.length <= 32000) tape = JSON.parse(new URLSearchParams(hash.slice(1)).get("fight"));
    } catch {
        status.textContent = tapeUnavailable;
        return;
    }
    if (![1, 2, 3, 4].includes(tape?.v) || typeof tape.line !== "string" || !tape.line.trim()
        || tape.line.length > 80 || (tape.v >= 2 && !validTapeFighter(tape.fighter))
        || (tape.v >= 3 && !validCornerTicket(tape))) {
        status.textContent = tapeUnavailable;
        return;
    }
    const rumour = readTapeRumour(tape);
    if (!rumour) {
        status.textContent = tapeUnavailable;
        return;
    }
    currentLine = tape.line.trim().replace(/\s+/g, " ");
    ticket = tape.v >= 3 ? { ...tape.ticket, adapts: tape.v >= 4 } : null;
    tactic = ticket ? tape.tactic : ["push", "brace", "gamble"].includes(tape.tactic) ? tape.tactic : "push";
    rematch = Number.isInteger(tape.rematch) && tape.rematch >= 0 && tape.rematch < MAX_BOUTS ? tape.rematch : 0;
    boutNumber = rematch + 1;
    currentFighter = tape.v >= 2 ? tape.fighter : restoreFighter(tape.fighter, currentLine, rumour);
    artwork = Object.fromEntries(Object.entries(artSets).map(([part, options]) =>
        [part, options.find((option) => option.id === tape.artwork?.[part]) ?? openingArtwork[part]]
    ));
    renderVenue();
    lineInput.value = currentLine;
    count.textContent = String(currentLine.length);
    scoutCount.textContent = "RECORDED CORNER WHISPER";
    scoutQuestion.textContent = rumour.question;
    scoutAnswer.textContent = rumour.clue;
    scoutAnswer.hidden = false;
    scoutButton.querySelector("span").textContent = "THE WORD IS OUT";
    showDossier(currentLine, currentFighter, false, rumour);
    if (seriesStamp) seriesStamp.textContent = `SHARED TAPE · BOUT ${boutNumber}`;
    if (matchmakerSub) matchmakerSub.textContent = `REPLAYING BOUT ${boutNumber}`;
    $("[data-fight-status]").textContent = "Shared tape · no credit used.";
    status.textContent = "Watching a shared tape from the corner.";
    playFight({ rumour, tape: JSON.stringify(tape) });
}

function renderAuthState() {
    const connected = Boolean(getAccessToken());
    authState.textContent = connected ? "POLLINATIONS CONNECTED" : "LOCAL CORNER";
    connectButton.textContent = connected ? "DISCONNECT" : "CONNECT POLLINATIONS";
    connectButton.setAttribute("aria-label", connected ? "Disconnect Pollinations on this device" : "Connect your Pollinations account");
    const submitButton = form.querySelector("[type='submit']");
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
    const name = isChallenger ? "Pigeon Pete" : currentFighter?.name || artwork.unknown.name;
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
    if (zoomTag) zoomTag.textContent = isChallenger ? "HOUSE CHAMPION PORTRAIT" : "CONTENDER PORTRAIT";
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

applyRumour(currentRumourIndex);
randomizeTaglines(false);
renderOpeningArtwork();
renderTape();
renderAuthState();
renderSoundState();
openSharedFight();
