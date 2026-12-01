import test from "node:test";
import assert from "node:assert/strict";
import { petes, petePortrait } from "../src/offline-art.js";
import { PETE_ROSTER, RING_RULES, CORNER_EDGES } from "../src/engine.js";
import { parseCustomBill, parseCustomEdges, getFighterAvatarUrl } from "../src/pollinations.js";

test("petePortrait renders distinct SVG silhouettes for all 6 Pete archetypes plus legacy kits", () => {
    const silhouettes = ["pigeon", "prawn", "postbox", "boiler", "turnstile", "kettledrum"];
    const outputs = silhouettes.map((silhouette) => petePortrait(petes[0], silhouette));
    const unique = new Set(outputs);
    assert.equal(unique.size, 6, "each Pete silhouette must render distinct SVG markup");
    for (let i = 0; i < silhouettes.length; i++) {
        assert.ok(outputs[i].includes(`data-silhouette="${silhouettes[i]}"`));
    }
    const legacy = petePortrait(petes[1], "canal");
    assert.ok(legacy.includes('data-kit="canal"'));
});

test("parseCustomBill clamps stats to 15, validates silhouette and effectId, and rejects bad JSON", () => {
    const raw = JSON.stringify({
        pete: {
            name: "Gutter Badger Pete",
            title: "Tunnel Scrapper",
            silhouette: "invalid-shape",
            visualLook: "a scruffy striped badger boxer in greasy denim shorts",
            habit: "Ducks low and snaps uppercuts from the blind side.",
            stats: { power: 99, speed: 0, guard: 1 },
            moves: [
                { name: "Tunnel uppercut", kind: "strike" },
                { name: "Dust kick", kind: "feint" },
                { name: "Bristle shell", kind: "brace" },
            ],
            behaviour: { early: "heavy", late: "wild" },
        },
        rule: {
            title: "Coal Dust",
            description: "Heavy strikes kick up soot.",
            effectId: "not_a_real_effect",
        },
    });
    const bill = parseCustomBill(raw, "boiler", 4321);
    assert.equal(bill.pete.name, "Gutter Badger Pete");
    assert.equal(bill.pete.silhouette, "pigeon");
    const total = bill.pete.stats.power + bill.pete.stats.speed + bill.pete.stats.guard;
    assert.equal(total, 15);
    for (const stat of Object.values(bill.pete.stats)) assert.ok(stat >= 1 && stat <= 8);
    const allowedEffects = new Set(RING_RULES.filter((r) => r.venueId === "boiler").map((r) => r.effectId));
    assert.ok(allowedEffects.has(bill.rule.effectId));

    assert.throws(() => parseCustomBill("{not json", "boiler", 1));
});

test("parseCustomEdges returns 2 bespoke edges mapped to valid CORNER_EDGES baseIds", () => {
    const raw = JSON.stringify({
        edges: [
            { name: "Kettle Steam Vent", baseId: "flask", summary: "One-off steam burst restores 18 HP and clears fatigue." },
            { name: "Brass Polish", baseId: "bogus_id", summary: "Polished gloves land sharper early." },
        ],
    });
    const edges = parseCustomEdges(raw);
    assert.equal(edges.length, 2);
    const validBaseIds = new Set(CORNER_EDGES.map((edge) => edge.id));
    for (const edge of edges) {
        assert.ok(validBaseIds.has(edge.baseId));
        assert.ok(edge.id && edge.name && edge.summary);
        assert.ok(["active", "passive"].includes(edge.kind));
    }
});

test("getFighterAvatarUrl uses active Pete visualLook instead of hardcoded Pigeon Pete", () => {
    const postbox = PETE_ROSTER.find((p) => p.id === "postbox");
    const url = decodeURIComponent(getFighterAvatarUrl(postbox, true, "flux", "555"));
    assert.ok(url.includes("Postbox Pete"));
    assert.ok(url.includes("cast-iron pillar box"));
    assert.equal(/street pigeon/i.test(url), false);
});

test("uiIcon renders crisp inline SVG icons for every combat stat and move kind", async () => {
    const { uiIcon } = await import("../src/offline-art.js");
    for (const kind of ["power", "strike", "speed", "feint", "guard", "brace", "health", "trick", "strength", "weakness", "quirk", "look", "edge"]) {
        const svg = uiIcon(kind);
        assert.ok(svg.startsWith("<svg ") && svg.includes('viewBox="0 0 16 16"'), `expected crisp SVG for ${kind}`);
    }
});
