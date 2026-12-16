// Run with: node --test tests/calculator.test.js
const test = require("node:test");
const assert = require("node:assert");
const { netFor, priceFor } = require("../javascript/calculator.js");

test("netFor keeps 70%, rounded down", () => {
  assert.strictEqual(netFor(0), 0);
  assert.strictEqual(netFor(1), 0);
  assert.strictEqual(netFor(10), 7);
  assert.strictEqual(netFor(90), 63); // 90 * 0.7 in floating point gives 62
  assert.strictEqual(netFor(99), 69);
  assert.strictEqual(netFor(1000), 700);
});

test("priceFor is the lowest price that pays out exactly the target", () => {
  assert.strictEqual(priceFor(21), 30); // 21 / 0.7 in floating point gives 31
  assert.strictEqual(priceFor(700), 1000);
  for (let t = 0; t <= 50000; t++) {
    const p = priceFor(t);
    assert.strictEqual(netFor(p), t, `price ${p} does not pay out ${t}`);
    if (p > 0) assert.ok(netFor(p - 1) < t, `price ${p} is not the lowest for ${t}`);
  }
});

test("largest allowed input stays exact", () => {
  const max = 999999999999;
  assert.strictEqual(netFor(max), 699999999999);
  assert.strictEqual(netFor(priceFor(max)), max);
});
