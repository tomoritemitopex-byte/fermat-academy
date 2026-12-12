// Property-based tests for Fermat Academy's level curve (src/lib/level.ts,
// moved verbatim from src/lib/auth.ts). Machine-generated adversarial inputs;
// CI is red if any invariant breaks. Part of TOM-32.
import { test } from "node:test";
import assert from "node:assert/strict";
import fc from "fast-check";
import { getLevel } from "../src/lib/level.ts";

const xpArb = fc.integer({ min: 0, max: 100000 });

test("property: the level is always within [1, 8] for any xp", () => {
  fc.assert(
    fc.property(xpArb, (xp) => {
      const lvl = getLevel(xp);
      assert.ok(lvl >= 1 && lvl <= 8, `level ${lvl} out of range at xp=${xp}`);
    }),
    { numRuns: 500 }
  );
});

test("property: the level curve is monotone — more xp never drops your level", () => {
  fc.assert(
    fc.property(xpArb, fc.integer({ min: 0, max: 5000 }), (xp, bump) => {
      assert.ok(getLevel(xp + bump) >= getLevel(xp));
    }),
    { numRuns: 500 }
  );
});

test("property: exact thresholds — the level boundaries land where the curve says", () => {
  assert.equal(getLevel(0), 1);
  assert.equal(getLevel(499), 1);
  assert.equal(getLevel(500), 2);
  assert.equal(getLevel(1499), 2);
  assert.equal(getLevel(1500), 3);
  assert.equal(getLevel(62999), 7);
  assert.equal(getLevel(63000), 8);
  assert.equal(getLevel(1000000), 8, "xp beyond the last threshold caps at the top level");
});
