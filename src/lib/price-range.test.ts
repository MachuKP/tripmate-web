import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPriceRange, fromStops, LAST_STOP, parsePriceRange, toStops } from "./price-range.ts";

const text = { any: "Any price", upTo: "Up to {max}", from: "{min} and up", between: "{min} – {max}" };
const label = (low: number, high: number) => formatPriceRange(fromStops(low, high), text, "en");

test("describes every kind of range", () => {
  assert.equal(label(0, LAST_STOP), "Any price");
  assert.equal(label(0, 4), "Up to ฿2,000");
  assert.equal(label(2, 5), "฿1,000 – ฿2,500");
  assert.equal(label(7, LAST_STOP), "฿3,500 and up");
});

test("slider positions survive a round trip", () => {
  assert.deepEqual(toStops(fromStops(0, LAST_STOP)), [0, LAST_STOP]);
  assert.deepEqual(toStops(fromStops(1, 7)), [1, 7]);
});

test("ranges the slider can't show are dropped", () => {
  assert.deepEqual(parsePriceRange("1000", "2000"), { min: 1000, max: 2000 });
  assert.deepEqual(parsePriceRange(null, "2000"), { max: 2000 });
  assert.deepEqual(parsePriceRange("2000", "1000"), {});
  assert.deepEqual(parsePriceRange("cheap", null), {});
  assert.deepEqual(parsePriceRange(null, "1234"), {});
});
