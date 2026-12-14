"use client";

import type { ReactNode } from "react";
import { setOpen } from "./chatStore";

interface OpenChatButtonProps {
  className: string;
  children: ReactNode;
}

/** Opens the chat box from anywhere on the site. */
export function OpenChatButton({ className, children }: OpenChatButtonProps) {
  return (
    <button type="button" onClick={() => setOpen(true)} className={className}>
      {children}
    </button>
  );
}
