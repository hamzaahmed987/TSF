"use client";

import { Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { ChatMessageContent } from "./chat-message-content";

export interface ChatMessageItem {
  role: "user" | "assistant" | "tool";
  content: string;
  created_at?: string;
}

export function MessageList({ messages }: { messages: ChatMessageItem[] }) {
  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
      {messages.length === 0 && (
        <div className="flex flex-col items-center justify-center h-full text-gray-500">
          <p className="text-sm">Start a conversation by sending a message.</p>
        </div>
      )}
      {messages.map((msg, i) => {
        const isUser = msg.role === "user";
        return (
          <div
            key={i}
            className={cn(
              "flex items-end gap-2.5 max-w-[88%] sm:max-w-[78%]",
              isUser ? "ml-auto flex-row-reverse" : "mr-auto"
            )}
          >
            <div
              className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center shrink-0 border",
                isUser
                  ? "bg-navy-900 border-navy-900 text-white"
                  : "bg-sky-50 border-sky-200 text-sky-600"
              )}
              aria-hidden="true"
            >
              {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>
            <div
              className={cn(
                "rounded-2xl px-4 py-3 text-sm shadow-2xs",
                isUser
                  ? "bg-navy-900 text-white rounded-br-sm"
                  : "bg-white text-gray-800 border border-gray-200 rounded-bl-sm"
              )}
            >
              <ChatMessageContent content={msg.content} isUser={isUser} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
