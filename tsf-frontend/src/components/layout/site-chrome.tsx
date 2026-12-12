"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyMobileBar } from "@/components/layout/sticky-mobile-bar";
import FloatingChatAssistant from "@/components/layout/floating-chat-assistant";

const CHROMELESS_PREFIXES = ["/admin", "/login", "/chat"];

function SiteChromeInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideChrome = CHROMELESS_PREFIXES.some((prefix) =>
    pathname?.startsWith(prefix)
  );

  if (hideChrome) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 overflow-x-clip">
        {children}
      </main>
      <Footer />
      <StickyMobileBar />
      <FloatingChatAssistant />
    </>
  );
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <React.Suspense
      fallback={
        <>
          <Header />
          <main id="main-content" className="flex-1 overflow-x-clip">
            {children}
          </main>
          <Footer />
        </>
      }
    >
      <SiteChromeInner>{children}</SiteChromeInner>
    </React.Suspense>
  );
}
