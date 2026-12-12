"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, SearchCheck, Heart, MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function StickyMobileBar() {
  const pathname = usePathname();
  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, "")}`;

  return (
    <div
      className="mobile-trust-bar pb-safe"
      role="navigation"
      aria-label="Mobile quick actions"
    >
      <div className="grid grid-cols-5 items-center max-w-lg mx-auto px-1.5 py-1.5">
        <Link
          href="/"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-display font-semibold transition-colors",
            pathname === "/" ? "text-white" : "text-sky-100/80 hover:text-white"
          )}
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>Home</span>
        </Link>

        <Link
          href="/track"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-display font-semibold transition-colors",
            pathname?.startsWith("/track")
              ? "text-white"
              : "text-sky-100/80 hover:text-white"
          )}
        >
          <SearchCheck className="w-4 h-4" aria-hidden="true" />
          <span>Track</span>
        </Link>

        <Link
          href="/donate"
          className="flex flex-col items-center justify-center gap-0.5 -mt-2 py-1.5 px-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white shadow-md border border-white/80 text-[10px] font-display font-bold transition-colors"
        >
          <Heart className="w-4 h-4 fill-white" aria-hidden="true" />
          <span>Donate</span>
        </Link>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-sky-100/80 hover:text-white text-[10px] font-display font-semibold transition-colors"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          href={`tel:${CONTACT.phoneRaw}`}
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-sky-100/80 hover:text-white text-[10px] font-display font-semibold transition-colors"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>Call</span>
        </a>
      </div>
    </div>
  );
}
