"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button, type ButtonProps } from "./button";
import { cn } from "@/lib/utils";

interface ToggleProps extends ButtonProps {
  label?: string;
}

export default function Toggle({
  label = "Dark Mode",
  className = "",
  ...props
}: ToggleProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check system preference
    const systemPref = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const storedPref = localStorage.getItem('tsf-dark-mode');
    const initialDark = storedPref ? JSON.parse(storedPref) : systemPref;
    setIsDark(initialDark);
  }, []);

  useEffect(() => {
    localStorage.setItem('tsf-dark-mode', JSON.stringify(isDark));
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <Button
      onClick={() => setIsDark(!isDark)}
      className={cn(
        "bg-sky-500 text-white text-sm font-medium",
        isDark ? "bg-navy-900 hover:bg-navy-800" : "bg-navy-900 hover:bg-navy-800",
        className
      )}
      {...props}
    >
      <span className="flex items-center gap-1">
        {isDark ? (
          <>
            <ChevronLeft className="w-4 h-4 text-navy-900" />
            Dark
          </>
        ) : (
          <>
            <ChevronRight className="w-4 h-4 text-sky-500" />
            Light
          </>
        )}
      </span>
    </Button>
  );
}