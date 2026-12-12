"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Copy,
  Check,
  MessageCircle,
  X,
  Plus,
  Send,
  Menu,
  Loader2,
  AlertCircle,
  SearchCheck,
  Calculator,
  HandHeart,
  Utensils,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  LogIn,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatMessageContent } from "@/components/chat-ui/chat-message-content";
import { cn } from "@/lib/utils";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "tool";
  content: string;
  createdAt?: string;
}

interface Conversation {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

const WELCOME_PROMPTS = [
  {
    label: "Track my donation",
    subtitle: "Check status with your Donation ID",
    query: "How do I track my donation?",
    icon: SearchCheck,
  },
  {
    label: "Calculate Zakat",
    subtitle: "2.5% calculation & separate ledger info",
    query: "Help me calculate my Zakat",
    icon: Calculator,
  },
  {
    label: "TSF programmes",
    subtitle: "Dastarkhwan, Ration, Taleem & Hunar",
    query: "Tell me about TSF programmes",
    icon: Utensils,
  },
  {
    label: "Sponsor a family",
    subtitle: "Monthly Rs 9,000 ration & support",
    query: "How does sponsoring a family work?",
    icon: HandHeart,
  },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [inputText, setInputText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [privacyNotice, setPrivacyNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isStreaming, scrollToBottom]);

  // Auto-resize composer textarea cleanly
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [inputText]);

  const loadConversations = useCallback(async () => {
    try {
      const token = localStorage.getItem("tsf_token");
      if (!token) return;
      const res = await fetch(`${API_URL}/api/chat/conversations`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setConversations(data.conversations || []);
      }
    } catch {
      // Backend conversations endpoint unavailable
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function initAuthAndConversations() {
      const token =
        typeof window !== "undefined" ? localStorage.getItem("tsf_token") : null;
      if (cancelled) return;
      setIsAuthenticated(!!token);
      if (token) {
        await loadConversations();
      }
    }
    void initAuthAndConversations();
    return () => {
      cancelled = true;
    };
  }, [loadConversations]);

  const handleSelectConversation = useCallback(async (convId: string) => {
    setSelectedConversation(convId);
    setShowSidebar(false);
    setError(null);
    setLastFailedPrompt(null);

    try {
      const token = localStorage.getItem("tsf_token");
      if (!token) return;
      const res = await fetch(`${API_URL}/api/chat/conversations/${encodeURIComponent(convId)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.messages)) {
          setMessages(
            data.messages.map((m: { id?: string; role: "user" | "assistant" | "tool"; content: string; created_at?: string }, idx: number) => ({
              id: m.id ?? `${convId}-${idx}`,
              role: m.role,
              content: m.content,
              createdAt: m.created_at,
            }))
          );
        }
      }
    } catch {
      // Keep current state if conversation fetch fails
    }
  }, []);

  const handleNewConversation = useCallback(() => {
    abortControllerRef.current?.abort();
    setSelectedConversation(null);
    setMessages([]);
    setShowSidebar(false);
    setError(null);
    setLastFailedPrompt(null);
    setIsStreaming(false);
    textareaRef.current?.focus();
  }, []);

  const handleCopyMessage = useCallback(async (id: string, content: string) => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    await navigator.clipboard.writeText(content);
    setCopiedMsgId(id);
    setTimeout(() => setCopiedMsgId(null), 1800);
  }, []);

  const handleSend = useCallback(
    async (text: string, isRetry = false) => {
      const trimmed = text.trim();
      if (isStreaming || !trimmed) return;

      setError(null);
      setLastFailedPrompt(null);
      abortControllerRef.current?.abort();
      abortControllerRef.current = new AbortController();

      if (!isRetry) {
        const userMessage: ChatMessage = {
          id: `user-${Date.now()}`,
          role: "user",
          content: trimmed,
          createdAt: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, userMessage]);
        setInputText("");
      }

      setIsStreaming(true);

      try {
        const token = localStorage.getItem("tsf_token");

        const res = await fetch(`${API_URL}/api/chat`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            message: trimmed,
            ...(selectedConversation ? { conversationId: selectedConversation } : {}),
          }),
          signal: abortControllerRef.current.signal,
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.message || "Unable to reach TSF Assistant right now.");
        }

        const data = await res.json();
        if (data.conversationId && !selectedConversation) {
          setSelectedConversation(data.conversationId);
          if (token) loadConversations();
        }

        const assistantContent =
          data.response || "I'm sorry, I couldn't generate a response. Please try again.";

        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            content: assistantContent,
            createdAt: new Date().toISOString(),
          },
        ]);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        const raw = err instanceof Error ? err.message : "";
        const friendly =
          !raw || raw === "Failed to fetch"
            ? "TSF Assistant server is currently offline or unreachable. You can retry below or use our self-service links."
            : raw;
        setError(friendly);
        setLastFailedPrompt(trimmed);
      } finally {
        setIsStreaming(false);
      }
    },
    [isStreaming, selectedConversation, loadConversations]
  );

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (inputText.trim() && !isStreaming) {
        handleSend(inputText);
      }
    }
  };

  return (
    <div className="flex h-[100dvh] bg-surface overflow-hidden">
      {/* Mobile Overlay — only visible when sidebar is open */}
      {showSidebar && (
        <div
          className="fixed inset-0 bg-navy-950/40 backdrop-blur-[1px] z-30 lg:hidden"
          onClick={() => setShowSidebar(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 bottom-0 w-72 bg-white border-r border-gray-200/90 z-40 transform transition-transform duration-200 flex flex-col",
          showSidebar ? "translate-x-0" : "-translate-x-full",
          "lg:static lg:translate-x-0 shrink-0"
        )}
        aria-label="Chat sidebar"
      >
        {/* Sidebar Brand Header */}
        <div className="h-14 px-4 border-b border-gray-100 flex items-center justify-between shrink-0">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image
              src="/images/logo/TSF-LOGO.png"
              alt="TSF Logo"
              width={40}
              height={26}
              className="h-7 w-auto object-contain"
            />
            <div className="leading-tight">
              <span className="block font-display font-bold text-navy-900 text-sm">
                TSF Assistant
              </span>
              <span className="block text-[10px] font-medium text-gray-500">
                Support &amp; Guidance
              </span>
            </div>
          </Link>
          <button
            type="button"
            className="lg:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-navy-900"
            onClick={() => setShowSidebar(false)}
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* New Chat Button */}
        <div className="p-3 border-b border-gray-100">
          <button
            type="button"
            onClick={handleNewConversation}
            className="w-full h-10 px-3.5 rounded-xl bg-navy-900 hover:bg-sky-600 text-white font-display text-xs font-semibold flex items-center justify-center gap-2 shadow-2xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            New Conversation
          </button>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          <p className="px-2 pb-1.5 text-[11px] font-display font-semibold uppercase tracking-wider text-gray-400">
            Recent Chats
          </p>

          {conversations.length > 0 ? (
            conversations.map((conv) => {
              const active = selectedConversation === conv.id;
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => handleSelectConversation(conv.id)}
                  className={cn(
                    "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer",
                    active
                      ? "bg-sky-50 text-navy-900 border border-sky-200/80"
                      : "hover:bg-gray-50 text-gray-700 border border-transparent"
                  )}
                >
                  <MessageCircle
                    className={cn(
                      "w-4 h-4 shrink-0",
                      active ? "text-sky-600" : "text-gray-400"
                    )}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-xs text-navy-900 truncate">
                      {conv.title || "Untitled conversation"}
                    </div>
                    <div className="text-[10px] text-gray-400 truncate mt-0.5">
                      {new Date(conv.updated_at).toLocaleDateString()}
                    </div>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="px-3 py-6 text-center rounded-xl bg-gray-50/80 border border-dashed border-gray-200 mt-1">
              <p className="text-xs font-medium text-gray-600">
                {isAuthenticated ? "No saved chats yet" : "Guest session active"}
              </p>
              <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                {isAuthenticated
                  ? "Start a conversation and it will appear here."
                  : "Ask freely without signing in, or log in to save history."}
              </p>
              {!isAuthenticated && (
                <Link
                  href="/login"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-navy-900"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Sign in
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Sidebar Footer Links */}
        <div className="p-3 border-t border-gray-100 space-y-2 bg-gray-50/50">
          <div className="grid grid-cols-2 gap-1.5">
            <Link
              href="/donate"
              className="px-2.5 py-2 rounded-lg bg-white border border-gray-200 text-[11px] font-display font-semibold text-navy-900 hover:border-sky-300 hover:text-sky-700 text-center transition-colors"
            >
              Donate
            </Link>
            <Link
              href="/track"
              className="px-2.5 py-2 rounded-lg bg-white border border-gray-200 text-[11px] font-display font-semibold text-navy-900 hover:border-sky-300 hover:text-sky-700 text-center transition-colors"
            >
              Track ID
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setPrivacyNotice(true)}
            className="w-full flex items-center justify-center gap-1.5 py-1.5 text-[11px] text-gray-500 hover:text-navy-900 transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-sky-500" />
            Privacy &amp; Data Policy
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Clean Top Navigation Bar */}
        <header className="h-14 bg-white border-b border-gray-200/80 px-3 sm:px-6 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setShowSidebar(true)}
              className="lg:hidden p-2 -ml-1 text-navy-900 hover:bg-gray-100 rounded-lg"
              aria-label="Open conversations"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-display text-sm font-bold text-navy-900 truncate">
                  TSF Support Assistant
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold border border-emerald-200/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Online
                </span>
              </div>
              <p className="text-[11px] text-gray-500 truncate hidden sm:block">
                Donations, Zakat, tracking &amp; Karachi programmes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPrivacyNotice(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-100 hover:text-navy-900 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
              Privacy
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-xs font-display font-semibold text-navy-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to Website</span>
              <span className="sm:hidden">Home</span>
            </Link>
          </div>
        </header>

        {/* Messages Thread */}
        <div
          className="flex-1 overflow-y-auto px-3 sm:px-6 py-6"
          role="log"
          aria-live="polite"
        >
          <div className="max-w-3xl mx-auto space-y-5">
            {messages.length === 0 && !error && (
              <div className="flex flex-col items-center justify-center text-center py-6 sm:py-12">
                <div className="w-14 h-14 rounded-2xl bg-white border border-sky-200 shadow-sm flex items-center justify-center mb-4">
                  <MessageCircle className="w-7 h-7 text-sky-500" />
                </div>
                <h2 className="text-xl sm:text-2xl font-display font-bold text-navy-900">
                  How can I help you today?
                </h2>
                <p className="text-sm text-gray-600 mt-2 max-w-md leading-relaxed">
                  Ask about tracking a Donation ID, Zakat calculations, sponsoring
                  a Karachi family, or how our four programmes work.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-xl mt-7 text-left">
                  {WELCOME_PROMPTS.map((prompt) => {
                    const Icon = prompt.icon;
                    return (
                      <button
                        key={prompt.label}
                        type="button"
                        onClick={() => handleSend(prompt.query)}
                        disabled={isStreaming}
                        className="group p-3.5 rounded-xl bg-white border border-gray-200/90 hover:border-sky-300 hover:shadow-sm transition-all flex items-start gap-3 cursor-pointer disabled:opacity-50"
                      >
                        <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 group-hover:bg-navy-900 group-hover:text-white transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="block font-display text-xs font-bold text-navy-900">
                            {prompt.label}
                          </span>
                          <span className="block text-[11px] text-gray-500 mt-0.5 line-clamp-1">
                            {prompt.subtitle}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-gray-200 text-xs text-gray-600 shadow-2xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span>Private session — your data is never shared with other users</span>
                </div>
              </div>
            )}

            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={cn(
                    "flex items-start gap-3",
                    isUser ? "justify-end" : "justify-start"
                  )}
                >
                  {!isUser && (
                    <div
                      className="w-8 h-8 rounded-full bg-white border border-sky-200 flex items-center justify-center text-sky-600 shrink-0 mt-0.5 shadow-2xs"
                      aria-hidden="true"
                    >
                      <Sparkles className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={cn(
                      "group relative rounded-2xl text-sm",
                      isUser
                        ? "bg-navy-900 text-white rounded-br-sm px-4 py-3 max-w-[85%] sm:max-w-[72%] shadow-xs"
                        : "bg-white text-gray-800 border border-gray-200/90 rounded-tl-sm px-4 py-3.5 max-w-[90%] sm:max-w-[80%] shadow-2xs"
                    )}
                  >
                    <ChatMessageContent content={msg.content} isUser={isUser} />

                    {!isUser && (
                      <div className="mt-2.5 pt-2 border-t border-gray-100 flex items-center justify-between gap-3 text-[11px] text-gray-400">
                        <span>TSF Assistant</span>
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(msg.id, msg.content)}
                          className="inline-flex items-center gap-1 text-gray-400 hover:text-navy-900 transition-colors cursor-pointer"
                          aria-label="Copy response"
                        >
                          {copiedMsgId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span className="text-emerald-600 font-medium">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isStreaming && (
              <div className="flex items-start gap-3 justify-start">
                <div className="w-8 h-8 rounded-full bg-white border border-sky-200 flex items-center justify-center text-sky-600 shrink-0 shadow-2xs">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="bg-white border border-gray-200/90 shadow-2xs rounded-2xl rounded-tl-sm px-4 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-sky-500 animate-bounce" />
                    <span
                      className="w-2 h-2 rounded-full bg-sky-500 animate-bounce"
                      style={{ animationDelay: "0.15s" }}
                    />
                    <span
                      className="w-2 h-2 rounded-full bg-sky-500 animate-bounce"
                      style={{ animationDelay: "0.3s" }}
                    />
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-red-200 bg-white p-4 shadow-2xs max-w-xl mx-auto">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-navy-900">
                      Could not reach TSF Assistant
                    </p>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">{error}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      {lastFailedPrompt && (
                        <button
                          type="button"
                          onClick={() => handleSend(lastFailedPrompt, true)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-900 hover:bg-sky-600 text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Retry
                        </button>
                      )}
                      <Link
                        href="/track"
                        className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-navy-900 hover:bg-gray-50"
                      >
                        Track Donation
                      </Link>
                      <Link
                        href="/donate"
                        className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-navy-900 hover:bg-gray-50"
                      >
                        Donate &amp; Zakat Calculator
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Clean Composer Bar */}
        <div className="border-t border-gray-200/80 bg-white px-3 sm:px-6 py-3 sm:py-4 shrink-0">
          <div className="max-w-3xl mx-auto">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (inputText.trim()) handleSend(inputText);
              }}
              className="flex items-end gap-2 rounded-2xl border border-gray-200 bg-[#F9FAFC] px-3 py-2 focus-within:bg-white focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/20 transition-all"
            >
              <textarea
                ref={textareaRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about donations, Zakat, tracking, or programmes..."
                className="w-full flex-1 bg-transparent px-1.5 py-1.5 text-sm text-navy-900 placeholder:text-gray-400 focus:outline-none disabled:opacity-50 resize-none leading-relaxed max-h-[140px]"
                disabled={isStreaming}
                rows={1}
                aria-label="Chat message input"
              />
              <Button
                type="submit"
                disabled={isStreaming || !inputText.trim()}
                className="h-9 px-3.5 rounded-xl bg-navy-900 hover:bg-sky-600 text-white text-xs font-semibold shrink-0 flex items-center gap-1.5"
                aria-label="Send message"
              >
                {isStreaming ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span className="hidden sm:inline">Send</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </Button>
            </form>
            <p className="text-center text-[11px] text-gray-400 mt-1.5">
              Press Enter to send &middot; Shift+Enter for new line
            </p>
          </div>
        </div>
      </div>

      {/* Privacy Notice Modal */}
      {privacyNotice && (
        <div
          className="fixed inset-0 bg-navy-950/50 backdrop-blur-[2px] z-50 flex items-center justify-center p-4"
          onClick={() => setPrivacyNotice(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
        >
          <div
            className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl border border-gray-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 id="privacy-title" className="font-display font-bold text-navy-900">
                  Your Privacy &amp; Data
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPrivacyNotice(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-navy-900 hover:bg-gray-100"
                aria-label="Close privacy dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
              The assistant only accesses your own donation details when you are
              signed in — never anyone else&apos;s records.
            </p>
            <ul className="text-xs text-gray-600 space-y-2.5 mb-6 bg-gray-50 p-3.5 rounded-xl border border-gray-100">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
                Donation history is scoped strictly to your account
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
                No cross-user data access or sharing
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
                Authenticated sessions use signed JWT tokens
              </li>
            </ul>
            <Button
              onClick={() => setPrivacyNotice(false)}
              className="w-full bg-navy-900 text-white text-sm font-semibold hover:bg-sky-600"
            >
              Got it
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
