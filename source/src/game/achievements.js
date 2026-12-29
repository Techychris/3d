// Achievements. Pure logic: the game reports events, record() updates the tallies kept in meta and returns what was
// newly unlocked. meta.ach is the list of unlocked ids; meta.tally counts the things achievements are built from.
import { CLASS_IDS } from "./classes.js";

const BOSS_COUNT = 4;
export const ACHIEVEMENTS = [
  { id: "first-blood", name: "First Blood", how: "Defeat an enemy", test: (m) => m.tally.kills >= 1 },
  { id: "slayer", name: "Hundred Hands", how: "Defeat 100 enemies", test: (m) => m.tally.kills >= 100 },
  { id: "boss-slayer", name: "Boss Slayer", how: "Defeat a boss", test: (m) => m.tally.bosses.length >= 1 },
  { id: "four-crowns", name: "Four Crowns", how: "Defeat all four bosses", test: (m) => m.tally.bosses.length >= BOSS_COUNT },
  { id: "untouched", name: "Untouched", how: "Defeat a boss without being hit in its room", test: (m, e) => e.type === "kill" && !!e.boss && e.roomHits === 0 },
  { id: "victor", name: "Dawnbringer", how: "Win a run", test: (m) => m.tally.classWins.length >= 1 },
  { id: "all-classes", name: "Jack of All Trades", how: "Win a run with each of the four classes", test: (m) => CLASS_IDS.every((c) => m.tally.classWins.includes(c)) },
  { id: "collector", name: "Collector", how: "Discover 20 blessings", test: (m, e) => e.type === "codex" && e.count >= 20 },
  { id: "legend", name: "Stuff of Legend", how: "Find a legendary item", test: (m, e) => e.type === "gear" && e.rarity === "legendary" },
  { id: "geared", name: "Dressed for Dusk", how: "Fill all three gear slots", test: (m, e) => e.type === "equip" && e.filled >= 3 },
  { id: "bomber", name: "Demolition", how: "Defeat 3 foes with one fire bomb", test: (m, e) => e.type === "bomb" && e.kills >= 3 },
  { id: "deep", name: "Deep Diver", how: "Reach floor 6 in an endless run", test: (m, e) => e.type === "floor" && e.endless && e.floor >= 6 },
  { id: "abyss", name: "Into the Abyss", how: "Reach floor 10 in an endless run", test: (m, e) => e.type === "floor" && e.endless && e.floor >= 10 },
  { id: "rich", name: "Ember Hoard", how: "Hold 300 embers at once", test: (m, e) => e.type === "embers" && e.amount >= 300 },
];
const IDS = new Set(ACHIEVEMENTS.map((a) => a.id));
const strs = (v) => (Array.isArray(v) ? [...new Set(v.filter((x) => typeof x === "string"))] : []);

export function newTally() { return { kills: 0, bosses: [], classWins: [] }; }
export function normalizeTally(t) {
  const o = t && typeof t === "object" ? t : {};
  return { kills: Math.max(0, Math.floor(Number(o.kills) || 0)), bosses: strs(o.bosses), classWins: strs(o.classWins).filter((c) => CLASS_IDS.includes(c)) };
}
export function normalizeAch(v) { return strs(v).filter((id) => IDS.has(id)); }

// Events: { type: "kill", boss: id | null, roomHits } | { type: "win", cls } | { type: "codex", count } | { type: "gear", rarity }
//       | { type: "equip", filled } | { type: "bomb", kills } | { type: "floor", floor, endless } | { type: "embers", amount }
// Returns the achievements this event unlocked (each at most once, ever).
export function record(meta, ev) {
  const t = meta.tally;
  if (ev.type === "kill") { t.kills += 1; if (ev.boss && !t.bosses.includes(ev.boss)) t.bosses.push(ev.boss); }
  if (ev.type === "win" && !t.classWins.includes(ev.cls)) t.classWins.push(ev.cls);
  const out = [];
  for (const a of ACHIEVEMENTS) if (!meta.ach.includes(a.id) && a.test(meta, ev)) { meta.ach.push(a.id); out.push(a); }
  return out;
}
// For the achievements screen: every achievement with whether it is unlocked.
export function achievementList(meta) { return ACHIEVEMENTS.map((a) => ({ id: a.id, name: a.name, how: a.how, done: meta.ach.includes(a.id) })); }
