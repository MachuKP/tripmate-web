import assert from "node:assert/strict";
import { test } from "node:test";
import { readEvents } from "./sse.ts";

async function read(bytes: Uint8Array<ArrayBuffer>, chunkSize: number) {
  const body = new ReadableStream<BufferSource>({
    start(controller) {
      for (let i = 0; i < bytes.length; i += chunkSize) controller.enqueue(bytes.slice(i, i + chunkSize));
      controller.close();
    },
  });
  const events = [];
  for await (const event of readEvents(body)) events.push(event);
  return events;
}

test("reads events however the bytes are split, and skips heartbeats", async () => {
  const stream = 'event: text\ndata: {"text":"สีลม: ok"}\n\n: still here\n\nevent: done\ndata: {}\n\n';
  const bytes = new TextEncoder().encode(stream);
  for (const chunkSize of [1, 7, bytes.length]) {
    assert.deepEqual(await read(bytes, chunkSize), [
      { name: "text", data: '{"text":"สีลม: ok"}' },
      { name: "done", data: "{}" },
    ]);
  }
});

test("drops an event that was cut off", async () => {
  assert.deepEqual(await read(new TextEncoder().encode("event: text\ndata: {"), 100), []);
});
