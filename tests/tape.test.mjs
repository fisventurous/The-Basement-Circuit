import test from "node:test";
import assert from "node:assert/strict";
import { buildFightBill, makeFighter, deriveAdaptation, simulateBillFight, CORNER_RUMOURS } from "../src/engine.js";
import { encodeBillTape, decodeTape } from "../src/tape.js";

test("decodeTape reconstructs legacy v1 and v5 shared tapes without breaking", () => {
    const line = "a brass horn player";
    const fighter = makeFighter(line, CORNER_RUMOURS[3]);
    const v1Raw = JSON.stringify({
        v: 1,
        line,
        tactic: "push",
        rematch: 0,
        rumourId: "horns",
        fighter,
        artwork: { unknown: "coconut", pete: "slate", venue: "boiler" },
    });
    const decodedV1 = decodeTape(v1Raw);
    assert.ok(decodedV1);
    assert.equal(decodedV1.mode, "legacy");
    assert.equal(decodedV1.version, 1);
    assert.equal(decodedV1.rumour.id, "horns");
    assert.equal(decodedV1.rumour.pattern.test("horn"), true);

    const v5Raw = JSON.stringify({
        v: 5,
        line,
        tactic: "rumour",
        rematch: 1,
        rumourId: "ai-whisper-99",
        fighter: { ...fighter, hasExploit: true, hasCrisps: true },
        ticket: { seed: 42, wary: false, counterRound: 4, offerLate: false },
        rumour: {
            question: "What startled Pete?",
            clue: "A brass trill.",
            counterText: "Actor plays a trill.",
            preset: {
                title: "Rattled Pete",
                flaw: "Hates brass",
                power: 5,
                speed: 5,
                guard: 5,
                moves: [
                    { name: "Jab", kind: "strike" },
                    { name: "Slip", kind: "feint" },
                    { name: "Duck", kind: "brace" },
                ],
            },
        },
        artwork: { unknown: "coconut", pete: "slate", venue: "boiler" },
    });
    const decodedV5 = decodeTape(v5Raw);
    assert.ok(decodedV5);
    assert.equal(decodedV5.mode, "legacy");
    assert.equal(decodedV5.version, 5);
    assert.equal(decodedV5.rumour.id, "ai-whisper-99");
});

test("encodeBillTape and decodeTape round-trip v6 Fight Bill tapes under 4000 chars", () => {
    const line = "a weary baker in flour-dusted boots";
    const fighter = makeFighter(line);
    const customPete = {
        id: "ai-pete-123",
        name: "Sourdough Pete",
        title: "Cellar Kneader",
        silhouette: "boiler",
        visualLook: "a stout baker pugilist wearing an iron oven door apron",
        habit: "Plants wide and swings heavy rolling-pin hooks.",
        stats: { power: 6, speed: 4, guard: 5 },
        moves: [
            { name: "Crust slam", kind: "strike" },
            { name: "Flour toss", kind: "trick" },
            { name: "Oven guard", kind: "brace" },
        ],
        behaviour: { early: "shell", late: "heavy" },
    };
    const bill = {
        ...buildFightBill("print", customPete, 5150),
        edges: [
            { id: "ai-edge-1-flask", baseId: "flask", kind: "active", name: "Yeast Tonic", summary: "Recovers 18 HP once." },
            { id: "wraps", name: "Lead-Taped Wraps", kind: "passive", summary: "Heavy early strikes." },
            { id: "sponge", name: "Cold Sponge", kind: "passive", summary: "Stronger guard." },
        ],
    };
    const bout1 = simulateBillFight(fighter, bill, { boutIndex: 0, edgeId: "wraps", phaseCalls: { 2: "move-0" } });
    const adaptation = deriveAdaptation(bout1, null);
    const encoded = encodeBillTape({
        line,
        fighter,
        bill,
        edgeId: "ai-edge-1-flask",
        edgeSpent: true,
        boutIndex: 1,
        phaseCalls: { 2: "move-0", 4: "edge", 6: "move-1" },
        adaptation,
        artworkIds: { unknown: "turnip", pete: "soot", venue: "print" },
    });
    assert.ok(encoded.length < 4000, `encoded length ${encoded.length} should stay compact`);
    const decoded = decodeTape(encoded);
    assert.ok(decoded);
    assert.equal(decoded.mode, "bill");
    assert.equal(decoded.version, 6);
    assert.equal(decoded.bill.pete.name, "Sourdough Pete");
    assert.equal(decoded.edgeId, "ai-edge-1-flask");
    assert.equal(decoded.edgeSpent, true);
    assert.equal(decoded.boutIndex, 1);
    assert.deepEqual(decoded.phaseCalls, { 2: "move-0", 4: "edge", 6: "move-1" });
    assert.equal(decoded.adaptation.tag, adaptation.tag);
});

test("decodeTape rejects malformed or out-of-range v6 payloads", () => {
    const line = "a nimble badger";
    const fighter = makeFighter(line);
    const bill = buildFightBill("boiler", 0, 100);
    const badPhase = JSON.stringify({
        v: 6,
        line,
        fighter,
        bill,
        edgeId: bill.edges[0].id,
        edgeSpent: false,
        boutIndex: 0,
        phaseCalls: { 2: "invalid-call" },
        artwork: { unknown: "coconut", pete: "slate", venue: "boiler" },
    });
    assert.equal(decodeTape(badPhase), null);
    assert.equal(decodeTape("{not json"), null);
});
