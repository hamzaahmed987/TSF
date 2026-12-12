"use client";

import React from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MessageInput({
  onSend,
  disabled,
}: {
  onSend: (text: string) => void;
  disabled?: boolean;
}) {
  const [text, setText] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || disabled) return;
    onSend(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 sm:p-4 border-t border-gray-200 bg-white">
      <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50/60 p-1.5 focus-within:bg-white focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/20 transition-all">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ask about donations, Zakat, or tracking..."
          className="flex-1 h-9 bg-transparent px-3 text-sm text-navy-900 placeholder:text-gray-400 focus:outline-none disabled:opacity-50"
          disabled={disabled}
        />
        <Button
          type="submit"
          disabled={disabled || !text.trim()}
          className="h-9 px-3.5 rounded-lg bg-navy-900 hover:bg-sky-600 text-white text-xs font-semibold"
        >
          <Send className="w-3.5 h-3.5" />
          Send
        </Button>
      </div>
    </form>
  );
}
