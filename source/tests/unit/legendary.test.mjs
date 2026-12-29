import { describe, it } from "node:test";
import assert from "node:assert/strict";
import * as G from "../../src/game/gear.js";
import { computeStats } from "../../src/game/items.js";

const rng = (a) => Object.assign(() => a, { int: () => 0 });

describe("legendary gear", () => {
  it("has six pieces, two per slot", () => {
    const slots = {};
    for (const l of Object.values(G.LEGENDARY)) slots[l.slot] = (slots[l.slot] || 0) + 1;
    assert.deepEqual(slots, { weapon: 2, armour: 2, trinket: 2 });
  });
  it("only drops from good sources or deep floors", () => {
    assert.equal(G.rollGear(rng(0), 1, 0), "iron-sword:epic", "a plain floor 1 drop is never legendary");
    assert.equal(G.rollGear(rng(0.1), 1, 0.35), "sunfire-greatsword:legendary");
  });
  it("is real only for legendary ids, survives a save, and its powers reach the stats", () => {
    assert.equal(G.gearInfo("iron-sword:legendary"), null);
    assert.equal(G.normalizeInventory({ equip: { weapon: "reapers-edge:legendary" } }).equip.weapon, "reapers-edge:legendary");
    const s = computeStats([], {}, [G.LEGENDARY["sunfire-greatsword"].mods, G.LEGENDARY["wardens-aegis"].mods]);
    assert.equal(s.burnPct, 0.12);
    assert.equal(s.roomShield, 0.2);
  });
});
