// i18n removed — simple stub so components don't break
import * as React from "react";

export function t(key: string, params?: Record<string, string | number>): string {
  return key;
}

export function useLanguage() {
  return {
    t,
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

export function getServerTranslations() {
  return {};
}

export function getServerDirection() {
  return "ltr";
}
