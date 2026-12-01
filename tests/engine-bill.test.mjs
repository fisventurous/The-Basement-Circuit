import test from "node:test";
import assert from "node:assert/strict";
import {
    PETE_ROSTER,
    RING_RULES,
    CORNER_EDGES,
    buildFightBill,
    makeChallengerFromBill,
    makeFighter,
} from "../src/engine.js";

test("PETE_ROSTER defines 6 distinct Pete archetypes with balanced 15-point stats", () => {
    assert.equal(PETE_ROSTER.length, 6);
    const ids = new Set(PETE_ROSTER.map((pete) => pete.id));
    assert.equal(ids.size, 6);
    const validSilhouettes = new Set(["pigeon", "prawn", "postbox", "boiler", "turnstile", "kettledrum"]);
    for (const pete of PETE_ROSTER) {
        assert.ok(validSilhouettes.has(pete.silhouette), `invalid silhouette ${pete.silhouette}`);
        assert.ok(pete.name && pete.title && pete.visualLook && pete.habit);
        const total = pete.stats.power + pete.stats.speed + pete.stats.guard;
        assert.equal(total, 15, `${pete.id} stats must sum to 15`);
        for (const stat of Object.values(pete.stats)) {
            assert.ok(stat >= 1 && stat <= 8);
        }
        assert.equal(pete.moves.length, 3);
    }
});

test("RING_RULES defines 2 distinct rules per cellar venue with unique effectIds", () => {
    const venues = ["boiler", "arch", "lock", "print", "bay"];
    assert.equal(RING_RULES.length, 10);
    const effects = new Set(RING_RULES.map((rule) => rule.effectId));
    assert.equal(effects.size, 10);
    for (const venueId of venues) {
        const rules = RING_RULES.filter((rule) => rule.venueId === venueId);
        assert.equal(rules.length, 2, `expected 2 rules for ${venueId}`);
    }
});

test("buildFightBill draws matching venue rule, chosen Pete, and 3 distinct Corner Edges", () => {
    const bill = buildFightBill("lock", 1, 12345);
    assert.equal(bill.venueId, "lock");
    assert.equal(bill.pete.id, PETE_ROSTER[1].id);
    assert.equal(bill.rule.venueId, "lock");
    assert.equal(bill.edges.length, 3);
    const edgeIds = new Set(bill.edges.map((edge) => edge.id));
    assert.equal(edgeIds.size, 3);
    for (const edge of bill.edges) {
        assert.ok(CORNER_EDGES.some((item) => item.id === edge.id));
    }
});

test("makeFighter stays pure with zero prop-keyword exploit checks and varied move kinds", () => {
    const fighter = makeFighter("a retired lighthouse keeper wearing lead sea boots");
    assert.equal(fighter.hasExploit, false);
    assert.equal(fighter.hasCrisps, false);
    assert.equal(fighter.moves.length, 3);
    const kinds = new Set(fighter.moves.map((move) => move.kind));
    assert.ok(kinds.size >= 2, "expected varied move kinds");
});

test("makeChallengerFromBill builds tonight's chosen Pete instead of hardcoding Pigeon Pete", () => {
    const bill = buildFightBill("lock", 2, 999);
    const challenger = makeChallengerFromBill(bill, 0);
    assert.equal(challenger.name, bill.pete.name);
    assert.notEqual(challenger.name, "Pigeon Pete");
    assert.equal(challenger.silhouette, bill.pete.silhouette);
    assert.equal(challenger.stats.power, bill.pete.stats.power);
});
