"use client";

import * as React from "react";
import Link from "next/link";
import { Home, SearchCheck, Heart, MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "@/lib/constants";

export function StickyMobileBar() {
  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, "")}`;

  return (
    <div
      className="mobile-trust-bar pb-safe"
      role="navigation"
      aria-label="Mobile quick actions"
    >
      <div className="grid grid-cols-5 items-center max-w-lg mx-auto px-2 py-1.5">
        <Link
          href="/"
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 text-sky-100/90 hover:text-white text-[10px] font-display font-semibold"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>Home</span>
        </Link>

        <Link
          href="/track"
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 text-sky-100/90 hover:text-white text-[10px] font-display font-semibold"
        >
          <SearchCheck className="w-4 h-4" aria-hidden="true" />
          <span>Track</span>
        </Link>

        <Link
          href="/donate"
          className="flex flex-col items-center justify-center gap-0.5 -mt-4 py-2 px-2 rounded-xl bg-sky-500 text-white shadow-lg border-2 border-white/90 text-[10px] font-display font-bold"
        >
          <Heart className="w-4 h-4 fill-white" aria-hidden="true" />
          <span>Donate</span>
        </Link>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 text-sky-100/90 hover:text-white text-[10px] font-display font-semibold"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          href={`tel:${CONTACT.phoneRaw}`}
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 text-sky-100/90 hover:text-white text-[10px] font-display font-semibold"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>Call</span>
        </a>
      </div>
    </div>
  );
}
