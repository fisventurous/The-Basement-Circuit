import {
    CORNER_RUMOURS,
    PETE_ROSTER,
    RING_RULES,
    CORNER_EDGES,
    restoreFighter,
} from "./engine.js";

const VALID_MOVE_KINDS = new Set(["strike", "trick", "feint", "brace"]);
const VALID_SILHOUETTES = new Set(["pigeon", "prawn", "postbox", "boiler", "turnstile", "kettledrum"]);
const VALID_CALLS = new Set(["move-0", "move-1", "move-2", "edge"]);
const VALID_EFFECTS = new Set(RING_RULES.map((rule) => rule.effectId));
const VALID_EDGE_IDS = new Set(CORNER_EDGES.map((edge) => edge.id));

function validTapeStat(value) {
    return Number.isInteger(value) && value >= 1 && value <= 8;
}

function validTapeMoves(moves) {
    return Array.isArray(moves) && moves.length === 3 && moves.every((move) =>
        typeof move?.name === "string" && VALID_MOVE_KINDS.has(move.kind),
    );
}

function validTapeFighter(fighter) {
    return Boolean(fighter)
        && ["name", "look", "strength", "weakness", "quirk"].every((field) => typeof fighter[field] === "string")
        && ["power", "speed", "guard"].every((stat) => validTapeStat(fighter.stats?.[stat]))
        && Number.isInteger(fighter.maxHp) && fighter.maxHp >= 50 && fighter.maxHp <= 96
        && Number.isInteger(fighter.specificity) && fighter.specificity >= 0 && fighter.specificity <= 3
        && typeof fighter.hasExploit === "boolean" && typeof fighter.hasCrisps === "boolean"
        && validTapeMoves(fighter.moves);
}

function validLegacyTicket(tape) {
    const item = tape.ticket;
    const prepared = tape.fighter.hasExploit || tape.fighter.hasCrisps;
    return Number.isInteger(item?.seed) && item.seed >= 0 && item.seed <= 0xffffffff
        && typeof item.wary === "boolean" && [0, 4, 6].includes(item.counterRound)
        && ["hold", "push", "brace", "gamble", "rumour"].includes(tape.tactic)
        && (item.counterRound === 4) === (tape.tactic === "rumour")
        && (!item.counterRound || prepared)
        && (tape.v < 5 || (
            typeof item.offerLate === "boolean"
            && (!item.offerLate || (prepared && item.counterRound !== 4))
            && (item.counterRound !== 6 || item.offerLate)
        ))
        && Number.isInteger(tape.rematch) && tape.rematch >= 0 && tape.rematch < 3;
}

function readLegacyRumour(tape) {
    const builtIn = CORNER_RUMOURS.find((rumour) => rumour.id === tape.rumourId);
    if (tape.v === 1 && builtIn?.id === "horns") {
        return { ...builtIn, pattern: /\b(bell|horn|whistle|gong|siren|cymbal|shout|rattle|trumpet|alarm)\b/i };
    }
    if (builtIn) return builtIn;
    const rumour = tape.rumour;
    const preset = rumour?.preset;
    if (tape.v < 2 || !/^ai-whisper-\d+$/.test(tape.rumourId)
        || typeof rumour?.question !== "string" || typeof rumour.clue !== "string"
        || typeof rumour.counterText !== "string" || typeof preset?.title !== "string"
        || typeof preset.flaw !== "string" || !validTapeMoves(preset.moves)
        || !["power", "speed", "guard"].every((stat) => validTapeStat(preset[stat]))) {
        return null;
    }
    return { ...rumour, id: tape.rumourId, counterText: () => rumour.counterText };
}

function validBillPete(pete) {
    return Boolean(pete)
        && typeof pete.id === "string" && typeof pete.name === "string" && typeof pete.title === "string"
        && VALID_SILHOUETTES.has(pete.silhouette)
        && typeof pete.visualLook === "string" && typeof pete.habit === "string"
        && ["power", "speed", "guard"].every((stat) => validTapeStat(pete.stats?.[stat]))
        && validTapeMoves(pete.moves);
}

function validBillRule(rule) {
    return Boolean(rule)
        && typeof rule.id === "string" && typeof rule.title === "string"
        && typeof rule.description === "string" && VALID_EFFECTS.has(rule.effectId);
}

function validBillEdge(edge) {
    const baseId = edge?.baseId || edge?.id;
    return Boolean(edge)
        && typeof edge.id === "string" && typeof edge.name === "string"
        && typeof edge.summary === "string" && ["active", "passive"].includes(edge.kind)
        && VALID_EDGE_IDS.has(baseId);
}

function validPhaseCalls(calls) {
    if (!calls || typeof calls !== "object" || Array.isArray(calls)) return false;
    return Object.entries(calls).every(([round, call]) =>
        ["2", "4", "6"].includes(String(round)) && VALID_CALLS.has(call),
    );
}

function encodeBillTape({
    line,
    fighter,
    bill,
    edgeId,
    edgeSpent = false,
    boutIndex = 0,
    phaseCalls = {},
    adaptation = null,
    artworkIds = {},
}) {
    const builtInPete = PETE_ROSTER.find((item) => item.id === bill.pete?.id);
    const builtInRule = RING_RULES.find((item) => item.id === bill.rule?.id);
    const edges = (bill.edges || []).map((edge) => {
        const builtIn = CORNER_EDGES.find((item) => item.id === edge.id);
        return builtIn ? edge.id : edge;
    });
    const payload = {
        v: 6,
        line,
        fighter,
        bill: {
            seed: bill.seed,
            venueId: bill.venueId,
            pete: builtInPete ? builtInPete.id : bill.pete,
            rule: builtInRule ? builtInRule.id : bill.rule,
            edges,
        },
        edgeId,
        edgeSpent: Boolean(edgeSpent),
        boutIndex,
        phaseCalls,
        adaptation: adaptation || null,
        artwork: artworkIds,
    };
    return JSON.stringify(payload);
}

function decodeTape(rawJson) {
    let tape;
    try {
        tape = JSON.parse(rawJson);
    } catch {
        return null;
    }
    if (!tape || typeof tape.line !== "string" || !tape.line.trim() || tape.line.length > 80) return null;
    const cleanLine = tape.line.trim().replace(/\s+/g, " ");

    if ([1, 2, 3, 4, 5].includes(tape.v)) {
        if ((tape.v >= 2 && !validTapeFighter(tape.fighter)) || (tape.v >= 3 && !validLegacyTicket(tape))) {
            return null;
        }
        const rumour = readLegacyRumour(tape);
        if (!rumour) return null;
        const fighter = tape.v >= 2 ? tape.fighter : restoreFighter(tape.fighter, cleanLine, rumour);
        const ticket = tape.v >= 3
            ? { ...tape.ticket, adapts: tape.v >= 4, offerLate: tape.v >= 5 && tape.ticket.offerLate }
            : null;
        const tactic = ticket ? tape.tactic : (["push", "brace", "gamble"].includes(tape.tactic) ? tape.tactic : "push");
        const rematch = Number.isInteger(tape.rematch) && tape.rematch >= 0 && tape.rematch < 3 ? tape.rematch : 0;
        return {
            mode: "legacy",
            version: tape.v,
            line: cleanLine,
            fighter,
            rumour,
            ticket,
            tactic,
            rematch,
            artwork: tape.artwork || {},
            raw: tape,
        };
    }

    if (tape.v !== 6) return null;
    if (!validTapeFighter(tape.fighter) || !tape.bill || typeof tape.bill !== "object") return null;
    if (!Number.isInteger(tape.bill.seed) || tape.bill.seed < 0 || tape.bill.seed > 0xffffffff) return null;
    if (!Number.isInteger(tape.boutIndex) || tape.boutIndex < 0 || tape.boutIndex >= 3) return null;
    if (typeof tape.edgeSpent !== "boolean" || !validPhaseCalls(tape.phaseCalls)) return null;

    const pete = typeof tape.bill.pete === "string"
        ? PETE_ROSTER.find((item) => item.id === tape.bill.pete)
        : tape.bill.pete;
    const rule = typeof tape.bill.rule === "string"
        ? RING_RULES.find((item) => item.id === tape.bill.rule)
        : tape.bill.rule;
    const edges = Array.isArray(tape.bill.edges)
        ? tape.bill.edges.map((item) => (typeof item === "string" ? CORNER_EDGES.find((e) => e.id === item) : item))
        : null;

    if (!validBillPete(pete) || !validBillRule(rule) || !edges || edges.length !== 3 || !edges.every(validBillEdge)) {
        return null;
    }
    if (!edges.some((item) => item.id === tape.edgeId)) return null;

    const bill = {
        seed: tape.bill.seed,
        venueId: typeof tape.bill.venueId === "string" ? tape.bill.venueId : rule.venueId,
        pete,
        rule,
        edges,
    };

    return {
        mode: "bill",
        version: 6,
        line: cleanLine,
        fighter: tape.fighter,
        bill,
        edgeId: tape.edgeId,
        edgeSpent: tape.edgeSpent,
        boutIndex: tape.boutIndex,
        phaseCalls: tape.phaseCalls,
        adaptation: tape.adaptation || null,
        artwork: tape.artwork || {},
        raw: tape,
    };
}

export { encodeBillTape, decodeTape };
