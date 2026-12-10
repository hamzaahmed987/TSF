"use client";

import * as React from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ variant = "dropdown" }: { variant?: "dropdown" | "button" }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  const languages = [
    { code: "en", name: "English", nativeName: "English", dir: "ltr" },
    { code: "ur", name: "Urdu", nativeName: "اردو", dir: "rtl" },
  ];

  const [currentLang, setCurrentLang] = React.useState(languages[0]);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen && dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  if (variant === "button") {
    return (
      <button
        onClick={() => setCurrentLang(currentLang.code === "en" ? languages[1] : languages[0])}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-white text-sm font-medium text-gray-800 hover:bg-sky-50 transition-colors"
        aria-label="Language"
      >
        <Globe className="w-3 h-3" />
        <span>{currentLang.nativeName}</span>
      </button>
    );
  }

  return (
    <div ref={dropdownRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-white text-sm font-medium text-gray-800 hover:bg-sky-50 transition-colors"
        aria-label="Language"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <Globe className="w-3 h-3" />
        <span>{currentLang.nativeName}</span>
        <ChevronDown className={cn("w-3 h-3 transition-transform", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label="Language"
          className="absolute right-0 top-full z-50 mt-2 w-40 origin-top-right rounded-md border border-gray-200 bg-white p-1 shadow-lg"
        >
          {languages.map((lang) => (
            <li key={lang.code}>
              <button
                role="option"
                aria-selected={currentLang.code === lang.code}
                onClick={() => {
                  setCurrentLang(lang);
                  setIsOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-2 px-3 py-2 rounded text-sm font-medium transition-colors",
                  currentLang.code === lang.code
                    ? "bg-sky-100 text-navy-700"
                    : "text-gray-800 hover:bg-sky-50"
                )}
                dir={lang.dir}
              >
                <span>{lang.nativeName}</span>
                {currentLang.code === lang.code && <Check className="w-4 h-4 text-sky-600 ml-auto" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
