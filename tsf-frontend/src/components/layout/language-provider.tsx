// i18n removed — simple stub
import * as React from "react";

export function useLanguage() {
  return {
    t: (key: string, params?: Record<string, string | number>) => key,
    language: "en",
    dir: "ltr",
    setLanguage: (lang: string) => {},
    supportedLanguages: [{ code: "en", name: "English", nativeName: "English", dir: "ltr" }],
  };
}

export function LanguageProvider({
  children,
  defaultLanguage,
}: {
  children: React.ReactNode;
  defaultLanguage?: string;
}) {
  return children;
}
