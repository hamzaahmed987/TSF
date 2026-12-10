"use client";

import { useState, useCallback, useEffect } from "react";
import { MessageList } from "@/components/chat-ui/message-list";
import { MessageInput } from "@/components/chat-ui/message-input";
import { Button } from "@/components/ui/button";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

interface ChatMessage {
  role: "user" | "assistant" | "tool";
  content: string;
  created_at?: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [inputText, setInputText] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("tsf_token") : null;
    setIsAuthenticated(!!token);
    setIsLoading(false);
  }, []);

  const handleSend = useCallback(async (text: string) => {
    if (isStreaming) return;

    const userMessage: ChatMessage = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsStreaming(true);

    let assistantContent = "";

    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("tsf_token") : null;
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ message: text }),
      });

      if (!res.ok || !res.body) throw new Error("Chat request failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith("data: ")) {
            try {
              const event = JSON.parse(trimmed.slice(6));
              if (event.type === "token" && event.content) {
                assistantContent += event.content;
                setMessages((prev) => {
                  const last = prev[prev.length - 1];
                  if (last?.role === "assistant") {
                    const updated = [...prev];
                    updated[updated.length - 1] = {
                      ...last,
                      content: assistantContent,
                    };
                    return updated;
                  }
                  return [...prev, { role: "assistant", content: assistantContent }];
                });
              }
              if (event.type === "done") {
                setIsStreaming(false);
              }
              if (event.type === "error") {
                setIsStreaming(false);
                setMessages((prev) => [
                  ...prev,
                  { role: "assistant", content: `Error: ${event.error}` },
                ]);
              }
            } catch {
              // Ignore malformed SSE data
            }
          }
        }
      }
    } catch (err) {
      setIsStreaming(false);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Failed to send message. Please try again." },
      ]);
    }
  }, [isStreaming]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen flex-col bg-[#FFF8ED]">
      <header className="border-b border-border bg-background p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-teal-600 flex items-center justify-center text-white font-bold">
            T
          </div>
          <h1 className="font-bold text-charcoal-800">TSF Chat</h1>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              localStorage.removeItem("tsf_token");
              window.location.href = "/login";
            }}
          >
            Sign Out
          </Button>
        </div>
      </header>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <p className="text-sm">Start a conversation by sending a message.</p>
            </div>
          )}
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-3 max-w-[85%] ${
                msg.role === "user" ? "ml-auto text-right" : "mr-auto"
              }`}
            >
              {msg.role === "user" ? (
                <span className="w-4 h-4 text-muted-foreground mt-1">👤</span>
              ) : (
                <span className="w-4 h-4 text-teal-600 mt-1">🤖</span>
              )}
              <div
                className={`rounded-xl p-3 text-sm ${
                  msg.role === "user"
                    ? "bg-amber-500 text-white"
                    : "bg-white border border-border"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (inputText.trim()) handleSend(inputText);
          }}
          className="p-4 border-t border-border bg-background"
        >
          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type a message about donations, Zakat, or tracking..."
              className="flex-1 h-10 rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
              disabled={isStreaming}
            />
            <Button
              type="submit"
              variant="amber"
              disabled={isStreaming || !inputText.trim()}
              className="px-4"
            >
              Send
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
