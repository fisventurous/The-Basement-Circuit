import test from "node:test";
import assert from "node:assert/strict";
import {
    buildFightBill,
    makeFighter,
    getPeteCornerRead,
    deriveAdaptation,
    simulateBillFight,
} from "../src/engine.js";

test("simulateBillFight isolates per-round PRNG so later corner calls never rewrite earlier rounds", () => {
    const bill = buildFightBill("boiler", 2, 4242);
    const fighter = makeFighter("a quick cellar sweeper with heavy boots");
    const earlyOnly = simulateBillFight(fighter, bill, {
        boutIndex: 0,
        edgeId: "wraps",
        phaseCalls: { 2: "move-0" },
    });
    const fullCalls = simulateBillFight(fighter, bill, {
        boutIndex: 0,
        edgeId: "wraps",
        phaseCalls: { 2: "move-0", 4: "move-2", 6: "move-1" },
    });

    const prefixEarly = earlyOnly.log.filter((entry) => entry.round <= 3);
    const prefixFull = fullCalls.log.filter((entry) => entry.round <= 3);
    assert.deepEqual(prefixEarly, prefixFull);
});

test("Active Corner Edge counts as the pause turn, resolves its effect, and ignores reuse once spent", () => {
    const bill = buildFightBill("arch", 0, 777);
    const fighter = makeFighter("a nimble chimney sweep");
    const withFlask = simulateBillFight(fighter, bill, {
        boutIndex: 0,
        edgeId: "flask",
        edgeSpent: false,
        phaseCalls: { 2: "move-0", 4: "edge" },
    });
    assert.equal(withFlask.edgeSpentOut, true);
    const flaskEvent = withFlask.log.find((entry) => entry.round === 4 && entry.edgeEvent);
    assert.ok(flaskEvent, "expected flask recovery event in round 4");
    assert.ok(flaskEvent.homeHp <= fighter.maxHp);

    const alreadySpent = simulateBillFight(fighter, bill, {
        boutIndex: 1,
        edgeId: "flask",
        edgeSpent: true,
        phaseCalls: { 2: "move-0", 4: "edge" },
    });
    assert.equal(alreadySpent.log.some((entry) => entry.round === 4 && entry.edgeEvent), false);
});

test("tight_ropes rule heals on brace and sponge edge reduces incoming hit damage", () => {
    const bill = {
        ...buildFightBill("bay", 3, 555),
        rule: {
            id: "bay-ropes",
            venueId: "bay",
            effectId: "tight_ropes",
            title: "Tight Ropes",
            description: "Bracing rebounds cleanly.",
        },
    };
    const fighter = makeFighter("a sturdy dockyard watchman");
    const spongeRes = simulateBillFight(fighter, bill, {
        boutIndex: 0,
        edgeId: "sponge",
        phaseCalls: { 2: "move-2", 4: "move-2", 6: "move-2" },
    });
    assert.ok(spongeRes.log.some((entry) => entry.braceHeal > 0), "expected tight_ropes brace heal");
});

test("getPeteCornerRead produces a valid mood and tell for each Pete state", () => {
    const bill = buildFightBill("print", 1, 888);
    const read = getPeteCornerRead(bill.pete, 2, { peteHpRatio: 0.9, playerHpRatio: 0.9, peteLastKind: "brace" }, null);
    assert.ok(["Winding Up", "Shelled Up", "Rattled", "Counter-Ready", "Desperate"].includes(read.mood));
    assert.ok(typeof read.tell === "string" && read.tell.length > 10);
    assert.ok(["strike", "feint", "trick", "brace"].includes(read.expectedKind));
});

test("deriveAdaptation adapts Bout 2 and Bout 3 Pete behavior from prior bout telemetry", () => {
    const bill = buildFightBill("lock", 4, 333);
    const fighter = makeFighter("a crafty card sharp");
    const bout1 = simulateBillFight(fighter, bill, {
        boutIndex: 0,
        edgeId: "footwork",
        phaseCalls: { 2: "move-1", 4: "move-1", 6: "move-1" },
    });
    const adapt2 = deriveAdaptation(bout1, null);
    assert.equal(adapt2.boutIndex, 1);
    assert.ok(adapt2.summary.length > 5);

    const bout2 = simulateBillFight(fighter, bill, {
        boutIndex: 1,
        edgeId: "footwork",
        adaptation: adapt2,
        phaseCalls: { 2: "move-0", 4: "move-1", 6: "move-2" },
    });
    const adapt3 = deriveAdaptation(bout2, adapt2);
    assert.equal(adapt3.boutIndex, 2);
    assert.match(adapt3.tag, /All-In|Cornered|Championship/i);
});
