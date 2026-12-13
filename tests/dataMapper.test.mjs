import test from "node:test";
import assert from "node:assert/strict";
import { getPokeDataFromFetch } from "../js/utils/dataMapper.js";

test("loads each ID once, in order, with bounded concurrency", async t => {
  let active = 0, peak = 0;
  const mock = t.mock.method(globalThis, "fetch", async url => {
    const id = Number(url.split("/").pop());
    peak = Math.max(peak, ++active);
    await new Promise(resolve => setTimeout(resolve, id % 3));
    active--;
    return { ok: true, json: () => ({
      id, sprites: { front_default: "sprite" },
      stats: ["speed", "hp", "defense"].map((name, i) => ({ stat: { name }, base_stat: 10 + i }))
    }) };
  });
  const data = await getPokeDataFromFetch("mock", 150);
  assert.equal(mock.mock.callCount(), 150);
  assert.ok(peak > 1 && peak <= 6);
  assert.deepEqual(data.map(p => p.number), Array.from({ length: 150 }, (_, i) => i + 1));
  assert.deepEqual([data[0].speed, data[0].hp, data[0].defense], [10, 11, 12]);
  assert.equal(data[0].image, "sprite");
});

test("rejects unsuccessful HTTP responses", async t => {
  t.mock.method(globalThis, "fetch", async () => ({ ok: false, status: 503 }));
  await assert.rejects(getPokeDataFromFetch("mock", 1), /503/);
});
