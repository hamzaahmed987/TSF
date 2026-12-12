"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { CONTACT, SOCIAL_LINKS, APP_CONFIG } from "@/lib/constants";
import { useToast } from "@/components/ui/toast";
import { api, getErrorMessage } from "@/lib/api";
import { cn } from "@/lib/utils";

const SOCIAL_ITEMS = [
  {
    key: "facebook",
    label: "Facebook",
    href: SOCIAL_LINKS.facebook,
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    key: "instagram",
    label: "Instagram",
    href: SOCIAL_LINKS.instagram,
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    key: "twitter",
    label: "X / Twitter",
    href: SOCIAL_LINKS.twitter,
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
      </svg>
    ),
  },
  {
    key: "youtube",
    label: "YouTube",
    href: SOCIAL_LINKS.youtube,
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#0A2540" />
      </svg>
    ),
  },
];

const PROGRAMME_COL_LEFT = [
  { href: "/programmes/dastarkhwan", label: "Dastarkhwan Meals" },
  { href: "/programmes/ration", label: "Monthly Ration Bags" },
  { href: "/programmes/taleem", label: "Taleem Scholarships" },
  { href: "/programmes/hunar", label: "Hunar Skill Courses" },
  { href: "/sponsor-family", label: "Sponsor a Family" },
  { href: "/donate?cause=zakat", label: "Zakat Fund" },
  { href: "/donate?cause=sadqa", label: "Sadqa Giving" },
  { href: "/donate", label: "Donate Online" },
];

const PROGRAMME_COL_RIGHT = [
  { href: "/transparency", label: "Public Transparency" },
  { href: "/impact", label: "Impact Dashboard" },
  { href: "/about", label: "About TSF" },
  { href: "/track", label: "Track Donation" },
  { href: "/contact", label: "Contact Us" },
  { href: "/chat", label: "Ask TSF Assistant" },
];

const BOTTOM_LINKS = [
  { href: "/programmes", label: "Programmes" },
  { href: "/transparency", label: "Transparency" },
  { href: "/track", label: "Track" },
  { href: "/donate", label: "Donate" },
];

export function Footer() {
  const toast = useToast();
  const [email, setEmail] = React.useState("");
  const [isSubscribing, setIsSubscribing] = React.useState(false);
  const [subscribed, setSubscribed] = React.useState(false);
  const [openSection, setOpenSection] = React.useState<"links" | "contact" | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsSubscribing(true);
    try {
      await api.subscribeNewsletter(email.trim(), "en", "footer");
      setSubscribed(true);
      setEmail("");
      toast.success("Subscribed!", "You will receive monthly TSF impact reports.");
    } catch (error) {
      toast.error("Subscription Failed", getErrorMessage(error));
    } finally {
      setIsSubscribing(false);
    }
  };

  const toggleMobileSection = (sec: "links" | "contact") => {
    setOpenSection((prev) => (prev === sec ? null : sec));
  };

  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, "")}`;

  return (
    <footer className="bg-trust-bar text-white" role="contentinfo">
      {/* Main Footer Body — Compact Accordion on Mobile, Full 3-Col JDC Layout on Desktop */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-7 lg:pt-0 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          {/* Column 1: Brand + Mission Bio + Socials */}
          <div className="lg:col-span-4 space-y-4 lg:space-y-5">
            {/* Desktop Hanging Vertical Logo Ribbon */}
            <Link
              href="/"
              className="hidden lg:inline-flex items-center justify-center hanging-logo-ribbon bg-white overflow-hidden px-4 pt-4 pb-5 w-[130px] -mt-px focus:outline-none group"
              aria-label={`${APP_CONFIG.name} Home`}
            >
              <Image
                src="/images/logo/TSF-LOGO.png"
                alt="Tarannum Saeed Foundation Logo"
                width={104}
                height={70}
                className="w-full h-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
              />
            </Link>

            {/* Mobile Compact Brand Row */}
            <div className="flex lg:hidden items-center justify-between gap-3">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <span className="bg-white rounded-lg px-2 py-1 inline-flex items-center justify-center shadow-xs">
                  <Image
                    src="/images/logo/TSF-LOGO.png"
                    alt="TSF Logo"
                    width={54}
                    height={36}
                    className="h-7 w-auto object-contain"
                  />
                </span>
                <div className="leading-tight">
                  <span className="block font-display text-sm font-bold text-white">
                    Tarannum Saeed
                  </span>
                  <span className="block font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-300">
                    Foundation
                  </span>
                </div>
              </Link>

              {/* Compact Mobile Social Icons right on the same row */}
              <div className="flex items-center gap-2" role="list" aria-label="TSF Social Media">
                {SOCIAL_ITEMS.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    role="listitem"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-sky-500 text-white flex items-center justify-center border border-white/15 transition-colors"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-sky-100/85 leading-relaxed lg:max-w-sm">
              Karachi&apos;s dignity-to-earning trust — daily meals, monthly
              rations, direct university fees, and Hunar skills with every rupee
              tracked.
            </p>

            {/* Desktop Social Row */}
            <div
              className="hidden lg:flex items-center gap-3 pt-1"
              role="list"
              aria-label="TSF Social Media"
            >
              {SOCIAL_ITEMS.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  role="listitem"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-sky-500 text-white flex items-center justify-center border border-white/15 transition-all duration-200 hover:-translate-y-0.5"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Programmes & Links (Collapsible on Mobile, Always Open on Desktop) */}
          <div className="lg:col-span-4 lg:pt-12 border-t border-white/10 lg:border-t-0 pt-3.5">
            <button
              type="button"
              onClick={() => toggleMobileSection("links")}
              aria-expanded={openSection === "links"}
              className="w-full flex lg:hidden items-center justify-between text-left py-1 cursor-pointer"
            >
              <span className="font-display text-sm font-bold text-white uppercase tracking-wider">
                Our Programmes &amp; Quick Links
              </span>
              <ChevronDown
                className={cn(
                  "w-4 h-4 text-sky-300 transition-transform duration-200",
                  openSection === "links" && "rotate-180"
                )}
              />
            </button>

            <h2 className="hidden lg:block font-display text-lg font-bold text-white tracking-tight mb-5">
              Our Programmes
            </h2>

            <div
              className={cn(
                "grid grid-cols-2 gap-x-4 lg:gap-x-6 gap-y-2 mt-3 lg:mt-0",
                openSection === "links" ? "grid" : "hidden lg:grid"
              )}
            >
              <ul className="space-y-2 lg:space-y-2.5">
                {PROGRAMME_COL_LEFT.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs lg:text-sm font-medium text-sky-100/90 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2 lg:space-y-2.5">
                {PROGRAMME_COL_RIGHT.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs lg:text-sm font-medium text-sky-100/90 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Newsletter + Contact Info (Contact collapsible on Mobile) */}
          <div className="lg:col-span-4 lg:pt-12 space-y-4 lg:space-y-8 border-t border-white/10 lg:border-t-0 pt-3.5">
            {/* Compact Inline Email Subscribe */}
            <div>
              <p className="font-display text-[11px] lg:text-xs font-semibold uppercase tracking-[0.14em] text-sky-300 mb-2">
                Monthly Impact Updates
              </p>
              <form
                onSubmit={handleSubscribe}
                className="flex rounded-lg overflow-hidden border border-white/15 shadow-sm focus-within:ring-2 focus-within:ring-sky-400/50"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email Address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="flex-1 min-w-0 px-3.5 py-2.5 lg:py-3 bg-white text-navy-900 placeholder:text-navy-900/45 font-sans text-xs lg:text-sm font-medium focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isSubscribing}
                  className="px-4 lg:px-5 py-2.5 lg:py-3 bg-sky-500 hover:bg-sky-400 text-white font-display text-xs font-bold uppercase tracking-wider transition-colors shrink-0 disabled:opacity-60 cursor-pointer"
                >
                  {isSubscribing ? "..." : "Subscribe"}
                </button>
              </form>
              {subscribed && (
                <p className="mt-2 text-xs text-sky-200 inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-300" />
                  Thank you — you are subscribed to monthly TSF reports.
                </p>
              )}
            </div>

            {/* Contact Info (Collapsible on Mobile, Always Open on Desktop) */}
            <div className="border-t border-white/10 lg:border-t-0 pt-3 lg:pt-0">
              <button
                type="button"
                onClick={() => toggleMobileSection("contact")}
                aria-expanded={openSection === "contact"}
                className="w-full flex lg:hidden items-center justify-between text-left py-1 cursor-pointer"
              >
                <span className="font-display text-sm font-bold text-white uppercase tracking-wider">
                  Karachi Office &amp; Helpline
                </span>
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-sky-300 transition-transform duration-200",
                    openSection === "contact" && "rotate-180"
                  )}
                />
              </button>

              <h2 className="hidden lg:block font-display text-lg font-bold text-white tracking-tight mb-4">
                Contact Info
              </h2>

              <ul
                className={cn(
                  "space-y-2.5 lg:space-y-3 text-xs lg:text-sm text-sky-100/90 mt-3 lg:mt-0",
                  openSection === "contact" ? "block" : "hidden lg:block"
                )}
              >
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{CONTACT.address.full}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${CONTACT.phoneRaw}`}
                    className="hover:text-white transition-colors font-mono"
                  >
                    {CONTACT.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {CONTACT.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp Helpline ({CONTACT.officeHours})
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Slim Bottom Copyright Strip (padded for fixed mobile bottom dock on < md) */}
      <div className="bg-navy-950 border-t border-white/10 pt-3.5 pb-[76px] md:pb-3.5">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs font-medium text-sky-200/85">
          <p className="text-center sm:text-left">
            &copy; 2026 {APP_CONFIG.name}. All rights reserved.
          </p>
          <nav
            aria-label="Footer quick links"
            className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1"
          >
            {BOTTOM_LINKS.map((item, idx) => (
              <React.Fragment key={item.href}>
                {idx > 0 && (
                  <span className="text-white/25" aria-hidden="true">
                    |
                  </span>
                )}
                <Link
                  href={item.href}
                  className="hover:text-white transition-colors font-semibold"
                >
                  {item.label}
                </Link>
              </React.Fragment>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
