import type { ServerEvent } from "./sse.ts";
import type { StaySummary } from "./stays.ts";

export const MAX_MESSAGE_LENGTH = 1000;
/** Only the latest messages are sent, which keeps long chats quick and cheap. */
const MAX_SENT_MESSAGES = 30;
/** The API's limit for an earlier answer. */
const MAX_ANSWER_LENGTH = 8000;

export interface UserMessage {
  id: string;
  role: "user";
  text: string;
  /** The page it was sent from, without the language, so the AI knows the current search. */
  page: string;
}

export type ChatErrorCode = "failed" | "refused" | "limit" | "offline";

/** A reason the chat can't go on until the visitor tries again. After a refusal they can just ask something else. */
export type ChatProblem = Exclude<ChatErrorCode, "refused">;

export type AnswerPart =
  | { type: "text"; text: string }
  /** `search` keeps the dates and filters in the cards' links. */
  | { type: "stays"; stays: StaySummary[]; search: string }
  /** A page the AI opened. The results page has no `stayName`. */
  | { type: "opened"; path: string; stayName?: string };

export interface AnswerMessage {
  id: string;
  role: "assistant";
  parts: AnswerPart[];
  status: "streaming" | "done" | "stopped" | ChatErrorCode;
  /** The tool the AI is using right now. */
  tool?: string;
}

export type ChatMessage = UserMessage | AnswerMessage;

/** Adds one server event to an answer. Events we don't know are ignored. */
export function applyEvent(answer: AnswerMessage, { name, data }: ServerEvent): AnswerMessage {
  const value = JSON.parse(data);
  switch (name) {
    case "text":
      return { ...answer, tool: undefined, parts: appendText(answer.parts, value.text) };
    case "tool":
      return { ...answer, tool: value.tool };
    case "stays":
      return { ...answer, parts: [...answer.parts, { type: "stays", stays: value.stays, search: value.search }] };
    case "open":
      return { ...answer, parts: [...answer.parts, { type: "opened", path: value.path, stayName: value.stayName }] };
    case "done":
      return { ...answer, tool: undefined, status: "done" };
    case "error":
      return { ...answer, tool: undefined, status: value.code === "refused" ? "refused" : "failed" };
    default:
      return answer;
  }
}

function appendText(parts: AnswerPart[], text: string): AnswerPart[] {
  const last = parts.at(-1);
  if (last?.type !== "text") return [...parts, { type: "text", text }];
  return [...parts.slice(0, -1), { type: "text", text: last.text + text }];
}

export function answerText(answer: AnswerMessage): string {
  return answer.parts
    .flatMap((part) => (part.type === "text" ? [part.text.trim()] : []))
    .join("\n\n");
}

/** Why the last answer didn't finish, if that blocks the chat. */
export function problemOf(messages: ChatMessage[]): ChatProblem | undefined {
  const last = messages.at(-1);
  if (last?.role !== "assistant") return undefined;
  const { status } = last;
  return status === "failed" || status === "limit" || status === "offline" ? status : undefined;
}

/** The conversation as the API expects it. Starts and ends with a visitor's message. */
export function toRequest(messages: ChatMessage[]) {
  const recent = messages.slice(-MAX_SENT_MESSAGES);
  const start = recent.findIndex((message) => message.role === "user");
  return { messages: recent.slice(Math.max(start, 0)).map(toRequestMessage) };
}

function toRequestMessage(message: ChatMessage) {
  if (message.role === "user") return { role: message.role, text: message.text, page: message.page };
  return {
    role: message.role,
    text: answerText(message).slice(0, MAX_ANSWER_LENGTH),
    shown: message.parts.flatMap((part) =>
      part.type === "stays" ? part.stays.map(({ id, name }) => ({ id, name })) : [],
    ),
    opened: message.parts.findLast((part) => part.type === "opened")?.path,
  };
}

/** Reads a saved chat. An answer cut off by a page refresh is marked as stopped. */
export function parseSavedMessages(json: string | null): ChatMessage[] {
  if (!json) return [];
  try {
    const messages: ChatMessage[] = JSON.parse(json);
    return messages.map((message) =>
      message.role === "assistant" && message.status === "streaming"
        ? { ...message, tool: undefined, status: "stopped" }
        : message,
    );
  } catch {
    return [];
  }
}
