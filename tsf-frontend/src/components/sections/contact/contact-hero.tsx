"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronRight,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SmartImage } from "@/components/ui/smart-image";
import { LANDING_IMAGES } from "@/lib/landing-images";

function ContactHeroContent() {
  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, "")}`;

  const quickChannels = [
    {
      label: "Call Helpline",
      value: CONTACT.phone,
      sub: CONTACT.officeHours,
      href: `tel:${CONTACT.phoneRaw}`,
      external: false,
      icon: Phone,
    },
    {
      label: "WhatsApp Direct",
      value: CONTACT.whatsapp,
      sub: "Fastest reply for receipts & help",
      href: whatsappUrl,
      external: true,
      icon: MessageCircle,
    },
    {
      label: "Email Office",
      value: CONTACT.email,
      sub: "Replies within 24 hours",
      href: `mailto:${CONTACT.email}`,
      external: false,
      icon: Mail,
    },
    {
      label: "Karachi Office",
      value: "Bahadurabad Chowrangi",
      sub: "A-25, Karachi, Sindh",
      href: "#office-map",
      external: false,
      icon: MapPin,
    },
  ];

  return (
    <div className="relative bg-white">
      {/* Full-Bleed Documentary Contact Hero */}
      <section
        className="relative overflow-hidden bg-navy-900 pt-12 pb-36 sm:pt-16 sm:pb-40 lg:pt-20 lg:pb-44"
        aria-labelledby="contact-hero-heading"
      >
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <SmartImage
            src={LANDING_IMAGES.heroBanner}
            fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
            alt="Contact Tarannum Saeed Foundation in Karachi"
            loading="eager"
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6, 26, 46, 0.89) 0%, rgba(10, 37, 64, 0.86) 55%, rgba(6, 26, 46, 0.95) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 30%, rgba(74, 147, 199, 0.18) 0%, transparent 65%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[920px] mx-auto px-4 text-center space-y-5 animate-slide-up">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 text-xs font-display font-medium text-sky-200/85"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
            <span className="text-white font-semibold">Contact Us</span>
          </nav>

          {/* Kicker */}
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-sky-300/30 text-sky-200 font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em]">
              <Clock className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              {CONTACT.officeHours} &bull; Karachi, Pakistan
            </span>
          </div>

          {/* Headline */}
          <h1
            id="contact-hero-heading"
            className="font-display text-3xl sm:text-5xl lg:text-[48px] font-extrabold text-white leading-[1.14] tracking-tight"
          >
            We Are Here to{" "}
            <span className="text-sky-300">Listen &amp; Help</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base lg:text-[17px] text-sky-100/90 max-w-2xl mx-auto leading-relaxed">
            Whether you want to sponsor a family, verify a Donation ID, schedule
            a kitchen visit, apply for assistance, or volunteer — reach our
            Karachi team directly.
          </p>
        </div>
      </section>

      {/* Overlapping Floating 4-Channel Quick Contact Strip */}
      <div className="relative z-20 max-w-[1170px] mx-auto px-4 pb-8">
        <div
          className="bg-white rounded-[18px] border border-navy-100/90 p-4 sm:p-5"
          style={{
            marginTop: "-86px",
            boxShadow:
              "0 12px 36px -6px rgba(10, 37, 64, 0.22), 0 4px 12px -2px rgba(10, 37, 64, 0.1)",
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {quickChannels.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group flex items-start gap-3.5 p-4 rounded-xl bg-surface hover:bg-navy-900 border border-gray-200/80 hover:border-navy-900 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="w-11 h-11 rounded-full bg-navy-900 group-hover:bg-sky-500 text-sky-300 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block font-display text-[10.5px] font-bold uppercase tracking-wider text-sky-600 group-hover:text-sky-300 transition-colors">
                      {item.label}
                    </span>
                    <span className="block font-display text-sm font-bold text-navy-900 group-hover:text-white truncate mt-0.5 transition-colors">
                      {item.value}
                    </span>
                    <span className="block text-[11.5px] text-gray-500 group-hover:text-sky-100/80 truncate mt-0.5 transition-colors">
                      {item.sub}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactHero() {
  return (
    <ErrorBoundary fallback={null}>
      <ContactHeroContent />
    </ErrorBoundary>
  );
}
