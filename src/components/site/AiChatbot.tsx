import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Home,
  Info,
  Layers,
  Loader2,
  Mail,
  RotateCcw,
  Send,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import { sendGeminiChatMessage, type AppRoute, type ChatMessage } from "@/lib/gemini-chat";
import { cn } from "@/lib/utils";

function getRouteIcon(to: AppRoute): LucideIcon {
  if (to === "/") return Home;
  if (to.startsWith("/services")) return Layers;
  if (to.startsWith("/portfolio")) return Briefcase;
  if (to === "/about") return Info;
  return Mail;
}

const SESSION_STORAGE_KEY = "kraftic-ai-chat-session-v1";

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "model",
  text: "Welcome to KRAFTIC-AI. Ask me anything about our engineering studio — I give detailed, point-wise answers and direct links to every page:",
  points: [
    {
      title: "Services & Capabilities",
      detail: "AI solutions (LLMs, RAG, chatbots), full-stack MERN software, SaaS, UI/UX design, e-commerce, and cloud deployment.",
    },
    {
      title: "Featured Projects",
      detail: "Explore live previews and case studies for Flux Corporation, Cottonunique, and Kalkata Jewels.",
    },
    {
      title: "7-Step Delivery & Contact",
      detail: "Learn how we take ideas from discovery to production, or jump directly to start a project.",
    },
  ],
  actions: [
    { label: "Explore Services", to: "/services" },
    { label: "View Projects", to: "/portfolio" },
    { label: "Start a Project", to: "/contact" },
  ],
};

const QUICK_PROMPTS = [
  "What AI services do you offer?",
  "Show me your featured projects",
  "How does your 7-step process work?",
  "How can I start a project?",
] as const;

function loadSessionMessages(): ChatMessage[] {
  if (typeof window === "undefined") return [INITIAL_MESSAGE];
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return [INITIAL_MESSAGE];
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as ChatMessage[];
    }
  } catch {
    /* ignore storage errors */
  }
  return [INITIAL_MESSAGE];
}

function saveSessionMessages(messages: ChatMessage[]) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(messages));
  } catch {
    /* ignore quota / privacy errors */
  }
}

export function AiChatbot() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [hydrated, setHydrated] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Restore saved session chat on mount (client-only so SSR matches)
  useEffect(() => {
    setMessages(loadSessionMessages());
    setHydrated(true);
  }, []);

  // Persist chat history for the current browser session
  useEffect(() => {
    if (!hydrated) return;
    saveSessionMessages(messages);
  }, [messages, hydrated]);

  useEffect(() => {
    if (!open) return;
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return undefined;
    const t = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => window.clearTimeout(t);
  }, [open]);

  const navigateTo = (to: AppRoute) => {
    if (to.startsWith("/services/")) {
      void navigate({ to: "/services/$slug", params: { slug: to.slice("/services/".length) } });
    } else if (to.startsWith("/portfolio/")) {
      void navigate({ to: "/portfolio/$slug", params: { slug: to.slice("/portfolio/".length) } });
    } else {
      void navigate({ to: to as "/" | "/about" | "/contact" | "/portfolio" | "/services" });
    }
    // Keep chat accessible on desktop; collapse on narrow mobile so the page is visible
    if (typeof window !== "undefined" && window.innerWidth < 640) {
      setOpen(false);
    }
  };

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const apiHistory = nextMessages.filter((m) => m.id !== "welcome");
      const { text: replyText, points, actions } = await sendGeminiChatMessage(apiHistory);
      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: "model",
          text: replyText,
          points,
          actions,
        },
      ]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const resetChat = () => {
    const initial = [INITIAL_MESSAGE];
    setMessages(initial);
    saveSessionMessages(initial);
    setError(null);
    setInput("");
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <section
          role="dialog"
          aria-label="KRAFTIC-AI Assistant"
          className="frost-card flex max-h-[min(78vh,580px)] w-[calc(100vw-2rem)] flex-col overflow-hidden border-accent/40 shadow-[0_24px_70px_-16px_color-mix(in_oklab,var(--glow)_45%,transparent)] sm:w-[400px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-border/70 bg-card/85 px-4 py-3 backdrop-blur-xl">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-accent/40 bg-background/70 p-1.5 shadow-[0_0_16px_-6px_color-mix(in_oklab,var(--glow)_65%,transparent)]">
                <img
                  src="/kraftic-k-mark.png"
                  alt="KRAFTIC-AI"
                  className="h-full w-full object-contain"
                />
                <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-emerald-400" />
              </span>
              <div>
                <p className="font-display text-xs tracking-wide text-foreground uppercase">
                  KRAFTIC AI Assistant
                </p>
                <p className="font-mono text-[0.62rem] text-muted-foreground">
                  Site Guide · Session Saved
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                aria-label="Reset conversation"
                title="Clear session chat"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent/10 hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent/10 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto bg-background/70 px-4 py-4 backdrop-blur-md"
          >
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={cn("flex flex-col gap-2", isUser ? "items-end" : "items-start")}
                >
                  <div
                    className={cn(
                      "max-w-[92%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[0.8rem]",
                      isUser
                        ? "rounded-br-sm bg-accent font-medium text-accent-foreground whitespace-pre-wrap"
                        : "rounded-bl-sm border border-border/70 bg-card/90 text-foreground",
                    )}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>

                    {!isUser && msg.points && msg.points.length > 0 && (
                      <ul className="mt-2.5 space-y-2 border-t border-border/60 pt-2.5">
                        {msg.points.map((pt, idx) => (
                          <li
                            key={`${msg.id}-pt-${idx}`}
                            className="flex items-start gap-2 rounded-xl border border-border/50 bg-background/55 px-2.5 py-2"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                            <div className="min-w-0">
                              <p className="font-semibold text-foreground">{pt.title}</p>
                              <p className="mt-0.5 text-[0.72rem] leading-snug text-muted-foreground">
                                {pt.detail}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Clickable in-app navigation buttons */}
                  {!isUser && msg.actions && msg.actions.length > 0 && (
                    <div className="flex max-w-[92%] flex-wrap gap-1.5">
                      {msg.actions.map((action) => {
                        const ActionIcon = getRouteIcon(action.to);
                        return (
                          <button
                            key={`${msg.id}-${action.to}`}
                            type="button"
                            onClick={() => navigateTo(action.to)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[0.68rem] font-medium text-accent transition-all hover:border-accent hover:bg-accent hover:text-accent-foreground"
                          >
                            <ActionIcon className="h-3 w-3 shrink-0" strokeWidth={1.9} />
                            <span>{action.label}</span>
                            <ArrowUpRight className="h-3 w-3 shrink-0 opacity-80" />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="rounded-full border border-border/80 bg-card/70 px-3 py-1.5 text-left text-[0.68rem] text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-border/70 bg-card/90 px-3.5 py-2.5 text-xs text-muted-foreground">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
                  <span>Thinking…</span>
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-[0.7rem] text-destructive">
                {error}
              </div>
            )}
          </div>

          {/* Input bar */}
          <div className="border-t border-border/70 bg-card/85 p-3 backdrop-blur-xl">
            <form onSubmit={onSubmit} className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about KRAFTIC-AI or jump to a page…"
                disabled={loading}
                className="h-9 flex-1 rounded-full border border-border/80 bg-background/80 px-3.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[0.62rem] text-muted-foreground">
              <span>Navigate:</span>
              <div className="flex items-center gap-2.5 font-mono">
                <button type="button" onClick={() => navigateTo("/services")} className="inline-flex items-center gap-1 text-accent hover:underline">
                  <Layers className="h-3 w-3" /> Services
                </button>
                <button type="button" onClick={() => navigateTo("/portfolio")} className="inline-flex items-center gap-1 text-accent hover:underline">
                  <Briefcase className="h-3 w-3" /> Projects
                </button>
                <button type="button" onClick={() => navigateTo("/about")} className="inline-flex items-center gap-1 text-accent hover:underline">
                  <Info className="h-3 w-3" /> About
                </button>
                <button type="button" onClick={() => navigateTo("/contact")} className="inline-flex items-center gap-1 text-accent hover:underline">
                  <Mail className="h-3 w-3" /> Contact
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Flashy icon-only floating launcher orb */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close AI assistant" : "Open KRAFTIC AI assistant"}
        title={open ? "Close AI assistant" : "KRAFTIC AI Assistant"}
        className="group relative flex h-13 w-13 items-center justify-center rounded-full shadow-[0_0_34px_-4px_color-mix(in_oklab,var(--glow)_80%,transparent)] transition-transform duration-300 hover:scale-110 active:scale-95 sm:h-14 sm:w-14"
      >
        {/* Outer pulsing energy ring when closed */}
        {!open && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-accent/35 [animation-duration:2.4s]"
          />
        )}
        {/* Rotating neon gradient border */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[2px] animate-[spin_4s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,var(--accent),transparent_35%,var(--brand-blue),var(--accent))] opacity-95"
        />
        {/* Inner glowing core */}
        <span className="relative z-10 flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-accent via-primary to-accent text-accent-foreground shadow-inner">
          {open ? (
            <X className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90 sm:h-6 sm:w-6" strokeWidth={2.2} />
          ) : (
            <Sparkles className="h-5 w-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 sm:h-6 sm:w-6" strokeWidth={2} />
          )}
        </span>
      </button>
    </div>
  );
}
