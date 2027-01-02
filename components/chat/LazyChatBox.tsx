"use client";

import { useState } from "react";
import { Bot } from "lucide-react";

type ChatBoxComponent = typeof import("./ChatBox")["ChatBox"];

export default function LazyChatBox(): React.JSX.Element {
  const [ChatBoxComponent, setChatBoxComponent] = useState<ChatBoxComponent | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function loadChat(): Promise<void> {
    if (ChatBoxComponent || isLoading) return;

    setIsLoading(true);
    try {
      const module = await import("./ChatBox");
      setChatBoxComponent(() => module.ChatBox);
    } catch {
      // Chunk failed to load (deploy skew / flaky network): reset so the
      // button works again instead of staying dead until reload.
    } finally {
      setIsLoading(false);
    }
  }

  if (ChatBoxComponent) {
    return <ChatBoxComponent initialOpen />;
  }

  return (
    <button
      type="button"
      onClick={loadChat}
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+1rem)] right-4 z-[140] inline-flex h-14 min-w-14 items-center justify-center gap-2 rounded-full px-4 shadow-black/40 bg-[var(--color-accent)] text-sm font-semibold text-[var(--color-ink)] shadow-lg transition hover:bg-[var(--color-sand)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] sm:right-6"
      aria-label={isLoading ? "Loading chat" : "Ask Ayah — open chat"}
      aria-busy={isLoading}
    >
      <Bot size={22} aria-hidden="true" /><span className="hidden sm:inline">{isLoading ? "Loading…" : "Ask Ayah"}</span>
    </button>
  );
}
