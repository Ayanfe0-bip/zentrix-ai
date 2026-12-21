
"use client";

import { useEffect, useRef, useState } from "react";

import AppSidebar from "@/components/layout/app-sidebar";
import Topbar from "@/components/layout/topbar";
import ChatMessage from "@/components/chat/chat-message";
import ChatInput from "@/components/chat/chat-input";
import ZentrixLogo from "@/components/zentrix-logo";

import type { ChatMessageData } from "@/components/chat/chat-message";
import type { ChatHistoryItem } from "@/components/layout/app-sidebar";
import { DEFAULT_MODEL } from "@/lib/ai/models";

interface ChatInterfaceProps {
  messages: ChatMessageData[];
  onSend: (message: string, images?: string[]) => void;
  onNewChat?: () => void;
  onSelectChat?: (id: string) => void;
  chats?: ChatHistoryItem[];
  isGenerating?: boolean;
  onStop?: () => void;
  selectedModel: string;
  onModelChange: (model: string) => void;
  isSaved?: boolean;
  onToggleSave?: () => void;
}

const suggestions = [
  {
    symbol: "⌕",
    title: "Research a topic",
    description: "Explore a subject in depth and understand the details.",
    prompt:
      "Research this topic thoroughly: [insert topic]. Explain the background, key developments, important facts, different perspectives, and include reliable sources where available.",
  },
  {
    symbol: "✳",
    title: "Explore an idea",
    description: "Develop an idea, examine possibilities, and find solutions.",
    prompt:
      "Help me explore and develop this idea: [describe your idea]. Analyse its potential, challenges, opportunities, and practical next steps.",
  },
  {
    symbol: "⌘",
    title: "Build something",
    description: "Plan, design, code, and improve your next project.",
    prompt:
      "Help me plan and build a project. Guide me through the architecture, technologies, implementation steps, and important considerations.",
  },
  {
    symbol: "◇",
    title: "Learn something",
    description: "Understand complex subjects through clear explanations.",
    prompt:
      "Teach me a subject step by step. Start with the fundamentals, explain important concepts clearly, and use practical examples.",
  },
];

export default function ChatInterface({
  messages,
  onSend,
  onNewChat,
  onSelectChat,
  chats = [],
  isGenerating = false,
  onStop,
  selectedModel = DEFAULT_MODEL,
  onModelChange,
  isSaved = false,
  onToggleSave,
}: ChatInterfaceProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [researchMode, setResearchMode] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const hasMessages = messages.length > 0;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isGenerating]);

  function handleNewChat() {
    onNewChat?.();
    setSidebarOpen(false);
    setResearchMode(false);
  }

  function handleSend(message: string, images?: string[]) {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    const finalMessage = researchMode
      ? [
          "ZENTRIX RESEARCH MODE:",
          "Approach this request as a structured research task. Break it into clear research questions, examine multiple relevant and independent sources where available, compare findings, identify disagreements, distinguish verified facts from uncertainty, and provide source links when available. Do not invent sources or claim to have accessed content that is unavailable.",
          "",
          "USER REQUEST:",
          trimmedMessage,
        ].join("\n")
      : trimmedMessage;

    onSend(finalMessage, images);
  }

  function handleSuggestion(prompt: string) {
    handleSend(prompt);
  }

  return (
    <main className="flex h-[100dvh] w-full overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <AppSidebar
        activeItem="AI Chat"
        chats={chats}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNewChat={handleNewChat}
        onSelectChat={onSelectChat}
        selectedModel={selectedModel}
        onModelChange={onModelChange}
      />

      <section className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
        <Topbar
          title="ZENTRIX"
          subtitle="Think Beyond. Build Without Limits."
          onMenuClick={() => setSidebarOpen(true)}
          onNewChat={handleNewChat}
        />

        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-violet-600/[0.06] blur-[120px]" />

          <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-cyan-500/[0.04] blur-[130px]" />

          <div className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
            {!hasMessages ? (
              <div className="mx-auto flex min-h-full w-full max-w-5xl flex-col items-center justify-center px-5 py-12 sm:px-8">
                <div className="mb-7 flex h-[76px] w-[76px] items-center justify-center rounded-[22px] border border-violet-400/20 bg-gradient-to-br from-violet-500/15 to-cyan-400/10 shadow-[0_0_40px_rgba(139,92,246,0.10)]">
                  <ZentrixLogo size="large" showName={false} />
                </div>

                <div className="w-full max-w-2xl text-center">
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-violet-500 dark:text-violet-400">
                    Ayanfe Innovation Labs
                  </p>

                  <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
                    What are we
                    <span className="gradient-text mt-2 block">
                      thinking about today?
                    </span>
                  </h1>

                  <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[var(--muted)] sm:text-base">
                    Ask questions, investigate ideas, solve difficult
                    problems, or create something extraordinary.
                    Let&apos;s get to work.
                  </p>
                </div>

                <div className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
                  {suggestions.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => handleSuggestion(item.prompt)}
                      disabled={isGenerating}
                      className="group rounded-2xl border border-[var(--border)] bg-[var(--card)]/70 p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-violet-500/[0.04] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-lg text-violet-500 transition group-hover:bg-violet-500/15 dark:text-violet-300">
                        {item.symbol}
                      </div>

                      <h2 className="text-sm font-semibold text-[var(--foreground)]">
                        {item.title}
                      </h2>

                      <p className="mt-1.5 text-xs leading-5 text-[var(--muted)]">
                        {item.description}
                      </p>
                    </button>
                  ))}
                </div>

                <p className="mt-7 text-center text-[11px] text-[var(--muted)]">
                  Your ideas deserve more than ordinary answers.
                </p>
              </div>
            ) : (
              <div className="mx-auto w-full max-w-4xl px-4 py-7 sm:px-8">
                <div className="mb-7 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
                      Conversation
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--muted)]">
                      ZENTRIX AI
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onToggleSave}
                    disabled={!onToggleSave || isGenerating}
                    className={`rounded-xl border border-[var(--border)] px-4 py-2 text-xs font-medium transition disabled:opacity-50 ${
                      isSaved
                        ? "bg-violet-500/15 text-violet-700 dark:text-violet-300"
                        : "text-[var(--foreground)] hover:border-violet-400/40 hover:bg-violet-500/10"
                    }`}
                  >
                    {isSaved ? "★ Saved" : "☆ Save chat"}
                  </button>
                </div>

                <div className="space-y-2">
                  {messages.map((message) => (
                    <ChatMessage key={message.id} message={message} />
                  ))}
                </div>

                {isGenerating && (
                  <div className="flex items-center gap-3 py-6">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10">
                      <ZentrixLogo size="small" showName={false} />
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-400" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-400 [animation-delay:150ms]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-400 [animation-delay:300ms]" />

                      <span className="ml-2 text-xs text-[var(--muted)]">
                        ZENTRIX is thinking...
                      </span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          <div className="relative z-10 shrink-0 border-t border-[var(--border)] bg-[var(--background)]/95 px-3 pb-[max(14px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl sm:px-6">
            <div className="mx-auto w-full max-w-4xl">
              <div className="mb-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setResearchMode((current) => !current)}
                  disabled={isGenerating}
                  aria-pressed={researchMode}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium transition disabled:opacity-50 ${
                    researchMode
                      ? "border-violet-400/50 bg-violet-500/15 text-violet-700 dark:text-violet-300"
                      : "border-[var(--border)] text-[var(--muted)] hover:border-violet-400/40 hover:text-violet-500"
                  }`}
                >
                  <span className="text-sm">⌕</span>
                  Deep Research
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      researchMode ? "bg-violet-500" : "bg-[var(--muted)]"
                    }`}
                  />
                </button>

                <span className="text-[10px] text-[var(--muted)]">
                  {researchMode ? "Research instructions enabled" : "Standard chat"}
                </span>
              </div>

              <ChatInput
                onSend={handleSend}
                onStop={onStop}
                disabled={isGenerating}
                isGenerating={isGenerating}
              />

              <p className="mt-2 text-center text-[10px] leading-5 text-[var(--muted)]">
                ZENTRIX can make mistakes. Verify important information.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
