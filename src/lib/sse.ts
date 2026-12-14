export interface ServerEvent {
  name: string;
  data: string;
}

/**
 * Reads server-sent events from a response. `EventSource` can't be used because it only
 * supports GET, and a chat has to send its messages.
 */
export async function* readEvents(body: ReadableStream<BufferSource>): AsyncGenerator<ServerEvent> {
  const reader = body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return;
      buffer += value;
      const blocks = buffer.split("\n\n");
      // The last block may still be arriving.
      buffer = blocks.pop() ?? "";
      for (const block of blocks) {
        const event = parseEvent(block);
        if (event) yield event;
      }
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
}

/** Reads one event, or `null` for a comment such as a heartbeat. */
function parseEvent(block: string): ServerEvent | null {
  const fields = block.split("\n").map((line) => line.split(/: ?(.*)/, 2));
  const name = fields.find(([field]) => field === "event")?.[1];
  const data = fields.filter(([field]) => field === "data").map(([, value]) => value);
  return name && data.length > 0 ? { name, data: data.join("\n") } : null;
}
