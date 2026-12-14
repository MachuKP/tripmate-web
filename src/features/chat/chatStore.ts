import { applyEvent, parseSavedMessages, toRequest, type AnswerMessage, type ChatErrorCode, type ChatMessage } from "@/lib/chat";
import { readEvents } from "@/lib/sse";

/**
 * The chat lives outside React, so moving between pages or switching language never
 * interrupts an answer. It is also saved for this tab, so it survives a refresh.
 */
interface ChatState {
  isOpen: boolean;
  messages: ChatMessage[];
  /** Whether the server was out of reach when a new chat was opened. */
  isOffline: boolean;
}

const STORAGE_KEY = "tripmate-chat";
const INITIAL: ChatState = { isOpen: false, messages: [], isOffline: false };

let state: ChatState | undefined;
let request: AbortController | undefined;
let openPage: ((path: string) => void) | undefined;
const listeners = new Set<() => void>();

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getState(): ChatState {
  return (state ??= load());
}

/** The server doesn't know about the chat, so the page starts with it closed. */
export function getServerState(): ChatState {
  return INITIAL;
}

/** Sets how to open the pages the AI suggests. Returns a function that undoes it. */
export function onOpenPage(handler: (path: string) => void) {
  openPage = handler;
  return () => {
    if (openPage === handler) openPage = undefined;
  };
}

export function setOpen(isOpen: boolean) {
  setState({ isOpen });
  save();
}

export function send(text: string, page: string) {
  if (request) return;
  void ask([...getState().messages, { id: crypto.randomUUID(), role: "user", text, page }]);
}

/** Asks the last question again, replacing the answer that failed or was stopped. */
export function retry() {
  const { messages } = getState();
  const lastQuestion = messages.findLastIndex((message) => message.role === "user");
  if (!request && lastQuestion >= 0) void ask(messages.slice(0, lastQuestion + 1));
}

/** Checks that the server can be reached, so a new chat can say it's offline before anyone types. */
export async function checkConnection() {
  let isOffline = true;
  try {
    const response = await fetch("/api/search-options", { cache: "no-store", signal: AbortSignal.timeout(10_000) });
    isOffline = !response.ok;
  } catch {}
  setState({ isOffline });
}

/** Stops the answer, keeping what has arrived. The server then stops the AI too. */
export function stop() {
  request?.abort();
  request = undefined;
}

export function clear() {
  stop();
  setState({ messages: [] });
  save();
}

async function ask(messages: ChatMessage[]) {
  const controller = new AbortController();
  request = controller;
  let answer: AnswerMessage = { id: crypto.randomUUID(), role: "assistant", parts: [], status: "streaming" };
  const update = (next: AnswerMessage) => {
    answer = next;
    // Skip this if the chat was cleared while answering.
    if (request === controller && !controller.signal.aborted) setState({ messages: [...messages, answer] });
  };
  update(answer);
  save();

  let isConnected = false;
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(toRequest(messages)),
      signal: controller.signal,
    });
    if (!response.ok || !response.body) {
      update({ ...answer, status: statusOf(response) });
      return;
    }
    isConnected = true;
    for await (const event of readEvents(response.body)) {
      update(applyEvent(answer, event));
      const last = answer.parts.at(-1);
      if (event.name === "open" && last?.type === "opened") openPage?.(last.path);
    }
    // The connection closed before the answer was finished.
    if (answer.status === "streaming") update({ ...answer, tool: undefined, status: "failed" });
  } catch (error) {
    if (!controller.signal.aborted) {
      console.error(error);
      update({ ...answer, tool: undefined, status: isConnected ? "failed" : "offline" });
    }
  } finally {
    if (request === controller) request = undefined;
    // `clear` has already removed the messages, so there is nothing to mark.
    if (controller.signal.aborted) markStopped(answer.id);
    save();
  }
}

function statusOf(response: Response): ChatErrorCode {
  if (response.status === 429) return "limit";
  // The website answers with a server error when it can't reach the chat server.
  return response.status >= 500 ? "offline" : "failed";
}

function markStopped(id: string) {
  setState({
    messages: getState().messages.map((message) =>
      message.id === id && message.role === "assistant" ? { ...message, tool: undefined, status: "stopped" } : message,
    ),
  });
}

function setState(changes: Partial<ChatState>) {
  state = { ...getState(), ...changes };
  listeners.forEach((listener) => listener());
}

/** Storage can be full or blocked. The chat still works without it. */
function save() {
  try {
    const { isOpen, messages } = getState();
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    sessionStorage.setItem(`${STORAGE_KEY}-open`, String(isOpen));
  } catch {}
}

function load(): ChatState {
  try {
    return {
      isOpen: sessionStorage.getItem(`${STORAGE_KEY}-open`) === "true",
      messages: parseSavedMessages(sessionStorage.getItem(STORAGE_KEY)),
      isOffline: false,
    };
  } catch {
    return INITIAL;
  }
}
