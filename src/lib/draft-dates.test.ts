import assert from "node:assert/strict";
import { test } from "node:test";
import { nextToPick, pickDay } from "./draft-dates.ts";

test("picks check-in, then check-out", () => {
  const first = pickDay({}, "2026-12-12");
  assert.deepEqual(first, { checkIn: "2026-12-12" });
  assert.equal(nextToPick(first), "checkOut");
  assert.deepEqual(pickDay(first, "2026-12-15"), { checkIn: "2026-12-12", checkOut: "2026-12-15" });
});

test("a cleared check-in is replaced without losing check-out", () => {
  const cleared = { checkOut: "2026-12-15" };
  assert.equal(nextToPick(cleared), "checkIn");
  assert.deepEqual(pickDay(cleared, "2026-12-13"), { checkIn: "2026-12-13", checkOut: "2026-12-15" });
});

test("check-out is dropped when the new check-in is on or after it", () => {
  assert.deepEqual(pickDay({ checkOut: "2026-12-15" }, "2026-12-15"), { checkIn: "2026-12-15" });
  assert.deepEqual(pickDay({ checkOut: "2026-12-15" }, "2026-12-20"), { checkIn: "2026-12-20" });
});

test("a day before check-in becomes the new check-in", () => {
  assert.deepEqual(pickDay({ checkIn: "2026-12-12" }, "2026-12-10"), { checkIn: "2026-12-10" });
});

test("clicking a day when both dates are set starts again", () => {
  const both = { checkIn: "2026-12-12", checkOut: "2026-12-15" };
  assert.deepEqual(pickDay(both, "2026-12-13"), { checkIn: "2026-12-13" });
});
