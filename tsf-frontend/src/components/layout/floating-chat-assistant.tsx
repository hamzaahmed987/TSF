"use client";

import * as React from "react";
import Link from "next/link";
import {
  MessageCircle,
  Send,
  Loader2,
  X,
  Sparkles,
  Maximize2,
  RotateCcw,
} from "lucide-react";
import { ChatMessageContent } from "@/components/chat-ui/chat-message-content";
import { cn } from "@/lib/utils";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const QUICK_CHIPS = [
  "Track my donation",
  "Calculate Zakat",
  "TSF programmes",
  "Sponsor a family",
];

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Assalam-o-Alaikum! I'm the **TSF Support Assistant**. Ask me about tracking your donation, Zakat rules, or our Karachi programmes.",
};

export default function FloatingChatAssistant() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [inputText, setInputText] = React.useState("");
  const [isStreaming, setIsStreaming] = React.useState(false);
  const [conversationId, setConversationId] = React.useState<string | null>(null);

  const messagesRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!isOpen) return;
    messagesRef.current?.scrollTo({
      top: messagesRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isStreaming, isOpen]);

  const handleSend = React.useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (isStreaming || !trimmed) return;

      const userMessage: ChatMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        content: trimmed,
      };
      setMessages((prev) => [...prev, userMessage]);
      setInputText("");
      setIsStreaming(true);

      try {
        const token =
          typeof window !== "undefined" ? localStorage.getItem("tsf_token") : null;
        const res = await fetch(`${API_URL}/api/chat`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            message: trimmed,
            ...(conversationId ? { conversationId } : {}),
          }),
        });

        if (!res.ok) {
          throw new Error("Chat request failed");
        }

        const data = await res.json();
        if (data.conversationId && !conversationId) {
          setConversationId(data.conversationId);
        }

        const assistantContent =
          data.response || "I'm sorry, I couldn't generate a reply right now. Please try again.";
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, role: "assistant", content: assistantContent },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "assistant",
            content:
              "I'm having trouble connecting right now. You can visit /track to check a Donation ID or /donate for our Zakat calculator.",
          },
        ]);
      } finally {
        setIsStreaming(false);
      }
    },
    [isStreaming, conversationId]
  );

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setConversationId(null);
  };

  return (
    <>
      {/* Floating Launcher Button — clears StickyMobileBar on mobile */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          "fixed bottom-[76px] right-4 md:bottom-6 md:right-6 z-[350] inline-flex items-center gap-2 rounded-full shadow-lg transition-all duration-200 cursor-pointer",
          isOpen
            ? "w-11 h-11 justify-center bg-navy-900 text-white hover:bg-navy-800"
            : "h-11 px-4 bg-navy-900 hover:bg-sky-600 text-white border border-white/15"
        )}
        aria-label={isOpen ? "Close TSF Assistant" : "Ask TSF Assistant"}
        title={isOpen ? "Close assistant" : "Ask TSF Assistant"}
      >
        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <>
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <MessageCircle className="w-4 h-4 text-sky-300" />
            <span className="font-display text-xs font-semibold tracking-wide hidden sm:inline">
              Ask TSF
            </span>
          </>
        )}
      </button>

      {/* Responsive Chat Drawer */}
      {isOpen && (
        <div
          className="fixed bottom-[132px] right-4 md:bottom-[80px] md:right-6 z-[350] w-[calc(100vw-2rem)] sm:w-[380px] h-[min(520px,calc(100dvh-154px))] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-slide-up"
          role="dialog"
          aria-label="TSF Support Assistant"
        >
          {/* Header */}
          <div className="bg-navy-900 text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-sky-500/20 border border-sky-300/30 flex items-center justify-center text-sky-300 shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="block font-display text-sm font-bold leading-tight truncate">
                  TSF Assistant
                </span>
                <span className="flex items-center gap-1.5 text-[11px] text-sky-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Ready to help
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-1.5 rounded-lg text-sky-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Reset conversation"
                  title="New chat"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <Link
                href="/chat"
                className="p-1.5 rounded-lg text-sky-200 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Open full screen chat"
                title="Open full chat"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-sky-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={messagesRef}
            className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-surface"
          >
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={cn(
                    "flex items-end gap-2",
                    isUser ? "justify-end" : "justify-start"
                  )}
                >
                  {!isUser && (
                    <div
                      className="w-6 h-6 rounded-full bg-white border border-sky-200 flex items-center justify-center text-sky-600 shrink-0"
                      aria-hidden="true"
                    >
                      <Sparkles className="w-3 h-3" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed max-w-[84%]",
                      isUser
                        ? "bg-navy-900 text-white rounded-br-sm"
                        : "bg-white text-gray-800 border border-gray-200/90 rounded-bl-sm shadow-2xs"
                    )}
                  >
                    <ChatMessageContent content={msg.content} isUser={isUser} />
                  </div>
                </div>
              );
            })}

            {messages.length === 1 && !isStreaming && (
              <div className="flex flex-wrap gap-1.5 pl-8 pt-1">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleSend(chip)}
                    className="px-2.5 py-1.5 rounded-full bg-white border border-sky-200 text-[11px] font-medium text-navy-900 hover:bg-sky-50 hover:border-sky-400 transition-colors cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {isStreaming && (
              <div className="flex items-end gap-2 justify-start">
                <div className="w-6 h-6 rounded-full bg-white border border-sky-200 flex items-center justify-center text-sky-600 shrink-0">
                  <Sparkles className="w-3 h-3" />
                </div>
                <div className="bg-white border border-gray-200/90 rounded-2xl rounded-bl-sm px-3.5 py-2.5">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-bounce" />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-bounce"
                      style={{ animationDelay: "0.15s" }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-bounce"
                      style={{ animationDelay: "0.3s" }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 p-2.5 bg-white shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (inputText.trim()) handleSend(inputText);
              }}
              className="flex items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50/70 p-1 focus-within:bg-white focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/20 transition-all"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about donations, Zakat..."
                disabled={isStreaming}
                className="flex-1 h-8 bg-transparent px-2.5 text-xs text-navy-900 placeholder:text-gray-400 focus:outline-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isStreaming || !inputText.trim()}
                className="h-8 w-8 rounded-lg bg-navy-900 hover:bg-sky-600 text-white flex items-center justify-center disabled:opacity-40 transition-colors shrink-0 cursor-pointer"
                aria-label="Send message"
              >
                {isStreaming ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
