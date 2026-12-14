import assert from "node:assert/strict";
import { test } from "node:test";
import { highlightsOf, parseBathrooms } from "./stays.ts";

test("shows the most wanted features first", () => {
  assert.deepEqual(highlightsOf(["kitchen", "crib", "pool"], 3), ["pool", "kitchen"]);
  assert.deepEqual(highlightsOf(["kitchen", "gym", "pool"], 2), ["pool", "gym"]);
});

test("reads bathroom text", () => {
  assert.deepEqual(parseBathrooms("1.5 baths"), { count: 1.5, isShared: false });
  assert.deepEqual(parseBathrooms("1 shared bath"), { count: 1, isShared: true });
  assert.equal(parseBathrooms("Half-bath"), null);
});
