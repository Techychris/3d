import { describe, it } from "node:test";
import assert from "node:assert/strict";
import * as A from "../../src/game/achievements.js";

const meta = () => ({ ach: [], tally: A.newTally() });
const ids = (got) => got.map((a) => a.id);

describe("achievements", () => {
  it("has 14 with unique ids", () => {
    assert.equal(A.ACHIEVEMENTS.length, 14);
    assert.equal(new Set(A.ACHIEVEMENTS.map((a) => a.id)).size, 14);
  });
  it("unlocks each one once, from its event", () => {
    const m = meta();
    assert.deepEqual(ids(A.record(m, { type: "kill", boss: "stone-golem", roomHits: 0 })), ["first-blood", "boss-slayer", "untouched"]);
    assert.deepEqual(ids(A.record(m, { type: "kill", boss: null, roomHits: 0 })), []);
    assert.deepEqual(ids(A.record(m, { type: "floor", floor: 10, endless: true })), ["deep", "abyss"]);
    assert.deepEqual(ids(A.record(m, { type: "embers", amount: 300 })), ["rich"]);
    assert.equal(A.achievementList(m).filter((a) => a.done).length, 6);
  });
  it("cleans up bad saved values", () => {
    assert.deepEqual(A.normalizeAch(["rich", "rich", "nope", 4]), ["rich"]);
    assert.deepEqual(A.normalizeTally({ kills: -3, bosses: "x" }), A.newTally());
  });
});
