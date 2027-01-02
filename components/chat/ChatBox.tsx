
"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Bot, MessageSquareMore, SendHorizonal, X } from "lucide-react";
import clsx from "clsx";
import { MAX_INPUT_CHARS, useChat } from "./useChat";
import { ChatMessage } from "./ChatMessage";

// Typing indicator component
function TypingIndicator(): React.JSX.Element {
  const [dots, setDots] = useState("");

  React.useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? "" : prev + ".");
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 text-sm text-zinc-400" role="status" aria-live="polite">
      <div className="flex gap-1">
        <div className="w-2 h-2 bg-zinc-400 rounded-full animate-pulse"></div>
        <div className="w-2 h-2 bg-zinc-400 rounded-full animate-pulse" style={{animationDelay: "0.2s"}}></div>
        <div className="w-2 h-2 bg-zinc-400 rounded-full animate-pulse" style={{animationDelay: "0.4s"}}></div>
      </div>
      <span>AI is thinking{dots}</span>
    </div>
  );
}

interface ChatBoxProps {
  initialOpen?: boolean;
}

export function ChatBox({ initialOpen = false }: ChatBoxProps): React.JSX.Element {
  const [open, setOpen] = useState(initialOpen);
  const { messages, input, setInput, sendMessage, status, clearMessages, stopMessage, retryMessage } = useChat();
  const dialogRef = useRef<HTMLElement>(null);
  const chatRootRef = useRef<HTMLDivElement>(null);
  const dialogId = useId();
  const titleId = useId();
  const descriptionId = useId();
  const inputId = useId();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent): void {
      if (e.key === "Tab") {
        const controls = dialogRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), a[href]');
        const first = controls?.[0];
        const last = controls?.[controls.length - 1];
        const active = document.activeElement;
        const dialog = dialogRef.current;
        const focusInside = dialog !== null && active instanceof Node && dialog.contains(active);
        if (e.shiftKey && (active === first || !focusInside)) {
          e.preventDefault(); last?.focus();
        } else if (!e.shiftKey && (active === last || !focusInside)) {
          e.preventDefault(); first?.focus();
        }
      }
      if (e.key === "Escape") {
        setOpen(false);
        requestAnimationFrame(() => toggleButtonRef.current?.focus());
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Match the mobile nav: while the dialog is open, the rest of the page
  // cannot be clicked or reached with assistive tech.
  useEffect(() => {
    if (!open) return;

    const chatRoot = chatRootRef.current;
    const background = new Set<HTMLElement>();

    for (const node of Array.from(document.body.children)) {
      if (
        node instanceof HTMLElement &&
        node.tagName !== "SCRIPT" &&
        (chatRoot === null || !node.contains(chatRoot))
      ) {
        background.add(node);
      }
    }

    for (const node of document.querySelectorAll<HTMLElement>(
      "#main-content, header.site-header, footer, a.skip-to-main",
    )) {
      if (chatRoot === null || !node.contains(chatRoot)) {
        background.add(node);
      }
    }

    const previousInert = [...background].map((node) => node.inert);
    background.forEach((node) => {
      node.inert = true;
    });

    return () => {
      [...background].forEach((node, index) => {
        node.inert = previousInert[index] ?? false;
      });
    };
  }, [open]);

  const suggestions = [
    "View projects",
    "Understand tech stack",
    "Discuss services",
    "Contact Fuaad"
  ];

  // Pass the text directly: reading `input` after setInput would see the stale value
  const handleSuggestionClick = (suggestion: string): void => {
    void sendMessage(suggestion);
  };

  const handleClose = (): void => {
    setOpen(false);
    requestAnimationFrame(() => toggleButtonRef.current?.focus());
  };

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    // Enter while composing (Japanese, Chinese, Korean input) confirms a character, not the message
    if (e.key === "Enter" && !e.nativeEvent.isComposing && status !== "loading") {
      // Prevent the form's implicit submit from sending the message a second time
      e.preventDefault();
      void sendMessage();
    }
  };

  const lastMessage = messages[messages.length - 1];
  const awaitingFirstToken = status === "loading" && !lastMessage?.text;

  return (
    <div ref={chatRootRef} data-chat-root="">
      {/* Toggle Button */}
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setOpen((current) => !current)}
        className={clsx(
          "fixed z-[140] bottom-[calc(env(safe-area-inset-bottom)+1rem)] right-4 sm:right-6",
          "inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-ink)] shadow-lg transition",
          "hover:bg-[var(--color-sand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-ink)]"
        )}
        aria-label={open ? "Minimize chat" : "Open chat"}
        aria-controls={dialogId}
        aria-expanded={open}
        aria-haspopup="dialog"
      >
        {open ? <X size={22} aria-hidden="true" /> : <Bot size={22} aria-hidden="true" />}
      </button>

      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-[120] bg-black/55 backdrop-blur-[1px]"
            aria-label="Dismiss overlay"
            onClick={handleClose}
          />

          <section
            ref={dialogRef}
            id={dialogId}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            className={clsx(
              "fixed z-[130] inset-x-3 top-20 bottom-[calc(env(safe-area-inset-bottom)+5rem)]",
              "flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[var(--color-ink)] text-white shadow-2xl",
              "sm:inset-x-auto sm:top-auto sm:right-6 sm:bottom-24 sm:w-[24rem] sm:h-[min(36rem,70vh)]"
            )}
          >
          {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-white/10 bg-[var(--color-coal)] px-4 py-4">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                  <MessageSquareMore size={20} aria-hidden="true" />
                </div>
                <div>
                  <h2 id={titleId} className="text-base font-semibold tracking-tight">
                    Ask Me Anything
                  </h2>
                  <p id={descriptionId} className="mt-1 text-xs text-zinc-400">
                    Ask about projects, stack, availability, or how to get in touch.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/70 transition hover:bg-white/5 hover:text-white"
                aria-label="Close chat"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

          {/* Messages */}
            <div
              className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4"
              role="log"
              aria-live="polite"
              aria-relevant="additions text"
              aria-busy={status === "loading"}
            >
              {messages.length === 0 && (
                <p className="text-sm text-zinc-300">Hi! Ask about Fuaad&rsquo;s projects and experience, or find the right way to get in touch.</p>
              )}
              {messages
                .filter((msg) => msg.from === "user" || msg.text !== "")
                .map((msg) => (
                  <ChatMessage
                    key={msg.id}
                    message={msg}
                  />
                ))}
              {awaitingFirstToken && (
                <TypingIndicator />
              )}
              <div ref={messagesEndRef} />
            </div>

            {messages.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 px-4 py-2 text-sm">
                {status === "loading" && <button type="button" onClick={stopMessage} className="min-h-10">Stop response</button>}
                {status === "idle" && lastMessage?.failed === true && <button type="button" onClick={() => retryMessage()} className="min-h-10">Retry response</button>}
                <button type="button" onClick={() => { clearMessages(); inputRef.current?.focus(); }} className="min-h-10">New chat</button>
                <a href="/contact" className="min-h-10 inline-flex items-center text-[var(--color-accent)]">Contact Fuaad</a>
              </div>
            )}

          {/* Suggestions */}
            {messages.length === 0 && (
              <div className="border-t border-white/10 px-4 py-3">
                <div className="mb-2 text-xs font-medium uppercase tracking-[0.08em] text-zinc-400">
                  Quick questions
                </div>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((suggestion, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="min-h-10 rounded-full bg-white/6 px-3 py-2 text-left text-sm text-zinc-200 transition hover:bg-white/10"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

          {/* Input */}
            <form
              className="border-t border-white/10 p-3"
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage();
              }}
            >
              <div className="flex items-end gap-2">
                <input
                  id={inputId}
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a question…"
                  maxLength={MAX_INPUT_CHARS}
                  className="min-h-11 min-w-0 flex-1 rounded-lg border border-white/10 bg-[var(--color-coal)] px-3 py-2 text-white placeholder:text-zinc-500 focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/30"
                  disabled={status === "loading"}
                  aria-label="Chat input"
                />
                <button
                  type="submit"
                  disabled={status === "loading" || !input.trim()}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-accent)] text-[var(--color-ink)] transition hover:bg-[var(--color-sand)] disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label={
                    status === "loading"
                      ? "Generating response, please wait"
                      : "Send message"
                  }
                >
                  {status === "loading" ? (
                    <span
                      className="text-sm font-semibold tracking-widest"
                      aria-hidden="true"
                    >
                      …
                    </span>
                  ) : (
                    <SendHorizonal size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
            </form>
          </section>
        </>
      )}
    </div>
  );
}
