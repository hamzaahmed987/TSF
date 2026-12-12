"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ChatMessageContentProps {
  content: string;
  isUser?: boolean;
  className?: string;
}

function renderInlineFormatting(text: string, isUser: boolean): React.ReactNode[] {
  // Split on **bold**, `code`, and URLs/internal paths
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)]+|\/(?:donate|track|programmes(?:\/[a-z-]+)?|sponsor-family|impact|transparency|about|contact|apply|volunteer)\b)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className={cn(
            "px-1.5 py-0.5 rounded font-mono text-[0.85em]",
            isUser
              ? "bg-white/15 text-white"
              : "bg-sky-50 text-navy-900 border border-sky-200/70"
          )}
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "underline underline-offset-2 break-all",
            isUser ? "text-sky-200 hover:text-white" : "text-sky-600 hover:text-navy-900"
          )}
        >
          {part}
        </a>
      );
    }

    if (part.startsWith("/")) {
      return (
        <Link
          key={idx}
          href={part}
          className={cn(
            "underline underline-offset-2 font-medium",
            isUser ? "text-sky-200 hover:text-white" : "text-sky-600 hover:text-navy-900"
          )}
        >
          {part}
        </Link>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function ChatMessageContent({
  content,
  isUser = false,
  className,
}: ChatMessageContentProps) {
  const blocks = React.useMemo(() => content.split(/\n{2,}/), [content]);

  return (
    <div className={cn("space-y-2 leading-relaxed break-words", className)}>
      {blocks.map((block, bIdx) => {
        const lines = block.split("\n").filter((l) => l.trim().length > 0);
        if (lines.length === 0) return null;

        const isBulletList = lines.every((l) => /^\s*[-*•]\s+/.test(l));
        const isNumberedList = lines.every((l) => /^\s*\d+\.\s+/.test(l));

        if (isBulletList) {
          return (
            <ul key={bIdx} className="list-disc pl-4 space-y-1">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>
                  {renderInlineFormatting(line.replace(/^\s*[-*•]\s+/, ""), isUser)}
                </li>
              ))}
            </ul>
          );
        }

        if (isNumberedList) {
          return (
            <ol key={bIdx} className="list-decimal pl-4 space-y-1">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>
                  {renderInlineFormatting(line.replace(/^\s*\d+\.\s+/, ""), isUser)}
                </li>
              ))}
            </ol>
          );
        }

        return (
          <p key={bIdx} className="whitespace-pre-wrap">
            {lines.map((line, lIdx) => (
              <React.Fragment key={lIdx}>
                {lIdx > 0 && <br />}
                {renderInlineFormatting(line, isUser)}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
