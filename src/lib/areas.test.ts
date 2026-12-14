import assert from "node:assert/strict";
import { test } from "node:test";
import { matchAreas, type Area } from "./areas.ts";

const silom: Area = { id: "silom", name: "Silom & Sathon", nameTh: "สีลม / สาทร", stayCount: 2 };
const siam: Area = { id: "siam", name: "Siam", nameTh: "สยาม", stayCount: 1 };
const areas = [silom, siam];
const descriptions = { silom: "Rooftop bars", siam: "Malls, walk to Silom" };

const match = (query: string) => matchAreas(areas, query, descriptions);

test("an empty query lists every area", () => assert.deepEqual(match("  "), areas));

test("matches English and Thai names", () => {
  assert.deepEqual(match("SIAM"), [siam]);
  assert.deepEqual(match("สาทร"), [silom]);
});

test("name matches come before description matches", () => {
  assert.deepEqual(match("silom"), [silom, siam]);
});

test("a place we don't cover matches nothing", () => assert.deepEqual(match("Phuket"), []));
