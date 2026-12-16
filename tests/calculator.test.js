// Run with: node --test tests/
const test = require("node:test");
const assert = require("node:assert");
const { received, toGive, parseAmount } = require("../javascript/calculator.js");

test("received keeps 70%, rounded down", () => {
  assert.strictEqual(received(0), 0);
  assert.strictEqual(received(1), 0);
  assert.strictEqual(received(10), 7);
  assert.strictEqual(received(90), 63); // 90 * 0.7 used to give 62
  assert.strictEqual(received(1000), 700);
});

test("toGive is the smallest price that nets the target", () => {
  assert.strictEqual(toGive(21), 30); // 21 / 0.7 used to give 31
  for (let t = 0; t <= 20000; t++) {
    const p = toGive(t);
    assert.ok(received(p) >= t, `price ${p} nets less than ${t}`);
    if (p > 0) assert.ok(received(p - 1) < t, `price ${p} is not minimal for ${t}`);
  }
});

test("parseAmount", () => {
  assert.strictEqual(parseAmount(""), 0);
  assert.strictEqual(parseAmount("12.9"), 12);
  assert.strictEqual(parseAmount("-5"), null);
  assert.strictEqual(parseAmount("abc"), null);
  assert.strictEqual(parseAmount("1e20"), 1e12);
});
