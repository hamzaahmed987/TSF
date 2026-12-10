"use client";

interface ChatMessage {
  role: "user" | "assistant" | "tool";
  content: string;
  created_at?: string;
}

export function MessageList({ messages }: { messages: ChatMessage[] }) {
  return (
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
  );
}
