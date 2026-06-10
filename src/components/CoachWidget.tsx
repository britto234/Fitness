import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { getCoachReply } from "../lib/coachAgent";

interface Message {
  id: number;
  role: "user" | "coach";
  text: string;
  suggestions?: string[];
}

const WELCOME: Message = {
  id: 0,
  role: "coach",
  text: "Hey! 👋 I'm your FitForge AI Coach. Ask me about training or nutrition, or let me crunch your numbers — BMI, calories, macros, 1RM and more.",
  suggestions: [
    "Calculate my BMI",
    "How much protein should I eat?",
    "Best chest exercises",
    "Build me a weekly split",
  ],
};

export default function CoachWidget({
  open,
  onOpenChange,
  pendingQuestion,
  onConsumed,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  pendingQuestion: string | null;
  onConsumed: () => void;
}) {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const idRef = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    const userMsg: Message = { id: idRef.current++, role: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);

    const reply = getCoachReply(text);
    // simulate the agent "thinking" for a natural feel
    const delay = Math.min(500 + reply.text.length * 8, 1100);
    window.setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: idRef.current++,
          role: "coach",
          text: reply.text,
          suggestions: reply.suggestions,
        },
      ]);
      setTyping(false);
    }, delay);
  };

  // auto-send questions coming from elsewhere in the page
  useEffect(() => {
    if (open && pendingQuestion) {
      send(pendingQuestion);
      onConsumed();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, pendingQuestion]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
  }, [open]);

  return (
    <>
      {/* launcher */}
      <button
        onClick={() => onOpenChange(!open)}
        aria-label={open ? "Close AI coach" : "Open AI coach"}
        className={`fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-ink-900 shadow-xl shadow-brand-500/30 transition hover:scale-105 ${
          open ? "rotate-0" : "animate-float-slow"
        }`}
      >
        <Icon name={open ? "close" : "chat"} className="h-6 w-6" />
      </button>

      {/* panel */}
      <div
        className={`fixed bottom-24 right-5 z-50 flex w-[min(92vw,400px)] flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-800/95 shadow-2xl backdrop-blur-xl transition-all duration-300 ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
        style={{ height: "min(70vh, 560px)" }}
      >
        {/* header */}
        <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-brand-500/15 to-accent-500/15 px-4 py-3">
          <span className="relative grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-accent-500 text-ink-900">
            <Icon name="spark" className="h-5 w-5" />
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-ink-800 bg-green-400" />
          </span>
          <div className="flex-1">
            <p className="font-display text-sm font-bold text-white">FitForge AI Coach</p>
            <p className="text-xs text-green-400">Online · instant replies</p>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
            aria-label="Close"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>

        {/* messages */}
        <div ref={scrollRef} className="no-scrollbar flex-1 space-y-4 overflow-y-auto p-4">
          {messages.map((m) => (
            <div key={m.id}>
              <div
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "rounded-br-md bg-gradient-to-r from-brand-500 to-accent-500 text-ink-900"
                      : "rounded-bl-md border border-white/10 bg-white/[0.04] text-slate-100"
                  }`}
                >
                  {m.text}
                </div>
              </div>
              {m.suggestions && m.role === "coach" && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {m.suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="rounded-full border border-brand-400/30 bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-200 transition hover:bg-brand-500/20"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {typing && (
            <div className="flex justify-start">
              <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.04] px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-2 w-2 animate-bounce rounded-full bg-slate-400"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 border-t border-white/10 p-3"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your coach anything…"
            className="flex-1 rounded-full border border-white/10 bg-ink-900/60 px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-brand-400/60"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-ink-900 transition hover:brightness-110 disabled:opacity-40"
            aria-label="Send"
          >
            <Icon name="send" className="h-4 w-4" />
          </button>
        </form>
      </div>
    </>
  );
}
