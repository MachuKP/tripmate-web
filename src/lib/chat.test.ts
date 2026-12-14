import assert from "node:assert/strict";
import { test } from "node:test";
import { answerText, applyEvent, parseSavedMessages, problemOf, toRequest, type AnswerMessage, type ChatMessage } from "./chat.ts";

const empty: AnswerMessage = { id: "a", role: "assistant", parts: [], status: "streaming" };

function answerFrom(...events: [name: string, data: object][]): AnswerMessage {
  return events.reduce((answer, [name, data]) => applyEvent(answer, { name, data: JSON.stringify(data) }), empty);
}

test("builds an answer from events", () => {
  const answer = answerFrom(
    ["tool", { tool: "search_stays" }],
    ["stays", { stays: [{ id: "7", name: "Loft" }], search: "area=silom" }],
    ["open", { path: "/stays/7", stayName: "Loft" }],
    ["text", { text: "By the " }],
    ["text", { text: "river." }],
    ["future", {}],
    ["done", {}],
  );
  assert.deepEqual(answer.parts.map((part) => part.type), ["stays", "opened", "text"]);
  assert.equal(answerText(answer), "By the river.");
  assert.equal(answer.status, "done");
  assert.equal(answer.tool, undefined);
});

test("keeps what was written before an error", () => {
  const answer = answerFrom(["text", { text: "Half" }], ["error", { code: "failed" }]);
  assert.equal(answer.status, "failed");
  assert.equal(answerText(answer), "Half");
});

test("tells the API what was shown and opened", () => {
  const answer = answerFrom(
    ["stays", { stays: [{ id: "7", name: "Loft", price: 900 }], search: "" }],
    ["open", { path: "/stays/7" }],
  );
  const messages: ChatMessage[] = [
    { id: "1", role: "user", text: "Hi", page: "/" },
    answer,
    { id: "2", role: "user", text: "Pool?", page: "/stays/7" },
  ];
  assert.deepEqual(toRequest(messages).messages[1], {
    role: "assistant",
    text: "",
    shown: [{ id: "7", name: "Loft" }],
    opened: "/stays/7",
  });
});

test("sends only recent messages, starting with the visitor's", () => {
  const pairs = Array.from({ length: 40 }, (_, i): ChatMessage[] => [
    { id: `u${i}`, role: "user", text: `${i}`, page: "/" },
    { ...empty, id: `a${i}` },
  ]).flat();
  const { messages } = toRequest([...pairs, { id: "last", role: "user", text: "last", page: "/" }]);
  assert.ok(messages.length <= 30);
  assert.equal(messages[0].role, "user");
  assert.equal(messages.at(-1)?.text, "last");
});

test("restores a saved chat", () => {
  const [restored] = parseSavedMessages(JSON.stringify([empty]));
  assert.equal(restored.role === "assistant" && restored.status, "stopped");
  assert.deepEqual(parseSavedMessages("{broken"), []);
  assert.deepEqual(parseSavedMessages(null), []);
});

test("only an unfinished last answer blocks the chat", () => {
  const ended = (status: AnswerMessage["status"]) => problemOf([{ ...empty, status }]);
  assert.deepEqual((["failed", "limit", "offline"] as const).map(ended), ["failed", "limit", "offline"]);
  assert.deepEqual((["done", "stopped", "refused", "streaming"] as const).map(ended), Array(4).fill(undefined));
  assert.equal(problemOf([{ ...empty, status: "failed" }, { id: "1", role: "user", text: "Hi", page: "/" }]), undefined);
  assert.equal(problemOf([]), undefined);
});
