"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface TypewriterTextProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  className?: string;
  cursorClassName?: string;
}

export function TypewriterText({
  phrases,
  typingSpeed = 52,
  deletingSpeed = 28,
  pauseMs = 2200,
  className,
  cursorClassName,
}: TypewriterTextProps) {
  const [phraseIndex, setPhraseIndex] = React.useState(0);
  const [charCount, setCharCount] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const currentPhrase = phrases[phraseIndex] ?? "";

  React.useEffect(() => {
    if (phrases.length === 0) return;

    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && charCount < currentPhrase.length) {
      timer = setTimeout(() => setCharCount((c) => c + 1), typingSpeed);
    } else if (!isDeleting && charCount === currentPhrase.length) {
      timer = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && charCount > 0) {
      timer = setTimeout(() => setCharCount((c) => c - 1), deletingSpeed);
    } else if (isDeleting && charCount === 0) {
      setIsDeleting(false);
      setPhraseIndex((idx) => (idx + 1) % phrases.length);
    }

    return () => clearTimeout(timer);
  }, [charCount, isDeleting, currentPhrase, phrases.length, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span className={cn("inline", className)}>
      {currentPhrase.slice(0, charCount)}
      <span
        aria-hidden="true"
        className={cn(
          "inline-block w-[2px] h-[1.05em] align-middle ml-0.5 bg-current animate-blink",
          cursorClassName
        )}
      />
    </span>
  );
}
