import assert from "node:assert/strict";
import { test } from "node:test";
import { parseSearchParams, toSearchParams, withCriteria, type SearchCriteria } from "./search-criteria.ts";

/** What is left of a query after dropping anything invalid. */
const clean = (query: string) => toSearchParams(parseSearchParams(new URLSearchParams(query))).toString();

test("criteria survive a round trip through the URL", () => {
  const criteria: SearchCriteria = {
    areaId: "silom",
    dates: { checkIn: "2026-12-30", checkOut: "2027-01-02" },
    price: { min: 1000, max: 2000 },
    guests: 4,
    rating: 4.8,
    type: "entire",
    bedrooms: 2,
    amenities: ["pool", "gym"],
    sort: "price",
  };
  assert.deepEqual(parseSearchParams(toSearchParams(criteria)), criteria);
});

test("searching for anything gives a clean URL", () => {
  assert.equal(withCriteria("/en/search", { amenities: [], price: {} }), "/en/search");
});

test("invalid values are dropped", () => {
  assert.equal(clean("price_min=cheap&rating=3&type=castle&sort=random&bedrooms=9"), "");
  assert.equal(clean("guests=0"), "");
  assert.equal(clean("guests=2.5"), "");
  assert.equal(clean("amenities=pool,helipad"), "amenities=pool");
  assert.equal(clean("checkin=2026-12-20"), "");
  assert.equal(clean("checkin=2026-02-30&checkout=2026-03-05"), "");
  assert.equal(clean("checkin=2026-12-20&checkout=2026-12-20"), "");
});
