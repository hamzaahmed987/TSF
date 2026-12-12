"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  Menu,
  X,
  Phone,
  Heart,
  MessageCircle,
  Users,
  SearchCheck,
  HandHeart,
} from "lucide-react";
import { CONTACT, APP_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

const HEADER_NAV_ITEMS = [
  { href: "/programmes", label: "Programmes" },
  { href: "/about", label: "About Us" },
  { href: "/impact", label: "Impact" },
  { href: "/transparency", label: "Transparency" },
  { href: "/contact", label: "Contact" },
];

function HeaderInner() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer automatically on route change
  React.useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Close mobile drawer on Escape
  React.useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, "")}`;

  return (
    <>
      {/* Row 1: Top Utility Bar — Desktop Only (hidden on mobile to eliminate double navbar) */}
      <div className="hidden lg:block bg-trust-bar text-white border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-2 text-xs">
          {/* Left: Helpline + WhatsApp */}
          <div className="flex items-center gap-6">
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-2 text-white/90 hover:text-sky-300 transition-colors"
              aria-label="TSF Helpline"
            >
              <Phone className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
              <span className="uppercase tracking-wider text-[11px] font-medium text-sky-200">
                TSF Helpline
              </span>
              <span className="font-mono font-bold text-sm text-white tracking-tight">
                {CONTACT.phone}
              </span>
            </a>

            <span className="inline-block h-3.5 w-px bg-white/20" aria-hidden="true" />

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 uppercase tracking-wider text-[11px] font-medium text-white/90 hover:text-sky-300 transition-colors"
              aria-label="Contact us via WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
              <span>Contact Us via WhatsApp</span>
            </a>
          </div>

          {/* Right: Track Donation + Become a Volunteer */}
          <div className="flex items-center gap-5">
            <Link
              href="/track"
              className="inline-flex items-center gap-1.5 uppercase tracking-wider text-[11px] font-medium text-sky-200 hover:text-white transition-colors"
            >
              <SearchCheck className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              <span>Track Donation</span>
            </Link>
            <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
            <Link
              href="/volunteer"
              className="inline-flex items-center gap-1.5 uppercase tracking-wider text-[11px] font-semibold text-white hover:text-sky-300 transition-colors"
            >
              <Users className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              <span>Become a Volunteer</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Row 2: Sticky Single Main White Navbar */}
      <header
        className={cn(
          "sticky top-0 z-[200] w-full bg-white/95 backdrop-blur-md border-b border-gray-200/85 transition-shadow duration-300",
          isScrolled ? "shadow-md" : "shadow-none"
        )}
        role="banner"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between h-[62px] lg:h-[78px]">
          {/* Left: Compact inline logo on mobile/tablet; Signature Hanging Vertical Ribbon on Desktop */}
          <Link
            href="/"
            className="relative z-30 flex items-center gap-2.5 h-full shrink-0 group focus:outline-none"
            aria-label={`${APP_CONFIG.name} Home`}
          >
            {/* Mobile & Tablet compact inline logo */}
            <div className="flex lg:hidden items-center gap-2.5">
              <Image
                src="/images/logo/TSF-LOGO.png"
                alt="Tarannum Saeed Foundation Logo"
                width={64}
                height={42}
                className="h-10 w-auto object-contain shrink-0"
                priority
              />
              <div className="hidden sm:block leading-tight">
                <span className="block font-display text-sm font-bold text-navy-900 tracking-tight">
                  Tarannum Saeed
                </span>
                <span className="block font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-600">
                  Foundation
                </span>
              </div>
            </div>

            {/* Desktop JDC-style hanging vertical logo ribbon */}
            <div
              className="hidden lg:flex self-start hanging-logo-ribbon bg-white overflow-hidden px-2.5 items-center justify-center shrink-0 transition-[height] duration-300"
              style={{
                width: "80px",
                height: isScrolled ? "76px" : "90px",
                paddingTop: "4px",
                paddingBottom: "8px",
              }}
            >
              <Image
                src="/images/logo/TSF-LOGO.png"
                alt="Tarannum Saeed Foundation Logo"
                width={72}
                height={48}
                className="w-full h-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                priority
              />
            </div>
          </Link>

          {/* Center: Clean Horizontal Nav (Desktop) */}
          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-2"
            role="navigation"
            aria-label="Main navigation"
          >
            {HEADER_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={isActive ? "true" : "false"}
                  className={cn(
                    "nav-link-underline whitespace-nowrap shrink-0 px-3 py-2.5 font-display text-[14.5px] font-semibold transition-colors",
                    isActive
                      ? "text-navy-900"
                      : "text-gray-700 hover:text-sky-600"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Dual Compact Institutional CTAs (Desktop) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 px-4 xl:px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white font-display font-semibold text-sm tracking-wide shadow-sm hover:shadow-md transition-all duration-200"
            >
              <Heart className="w-3.5 h-3.5 text-sky-300 fill-sky-300 shrink-0" aria-hidden="true" />
              Donate
            </Link>
            <Link
              href="/sponsor-family"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 px-4 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-display font-semibold text-sm tracking-wide shadow-sm hover:shadow-md transition-all duration-200"
            >
              <HandHeart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Sponsor Family
            </Link>
          </div>

          {/* Mobile Controls (Single clean row: compact Donate + Menu) */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/donate"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white font-display font-semibold text-xs shadow-xs transition-colors"
            >
              <Heart className="w-3.5 h-3.5 text-sky-300 fill-sky-300" aria-hidden="true" />
              Donate
            </Link>
            <button
              type="button"
              onClick={toggleMenu}
              className="w-10 h-10 flex items-center justify-center text-navy-900 rounded-lg border border-gray-200/80 hover:bg-sky-50 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Clean Scroll-Safe Mobile Drawer */}
        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden border-t border-gray-200 bg-white shadow-xl max-h-[calc(100dvh-62px)] overflow-y-auto animate-slide-down"
            role="navigation"
            aria-label="Mobile menu"
          >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 space-y-4">
              {/* Quick Helpline + WhatsApp Strip inside drawer */}
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-sky-50 border border-sky-100 text-xs">
                <a
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="inline-flex items-center gap-1.5 font-mono font-bold text-navy-900"
                >
                  <Phone className="w-3.5 h-3.5 text-sky-600" />
                  {CONTACT.phone}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-display font-bold text-sky-700"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>

              <div className="grid grid-cols-1 divide-y divide-gray-100">
                {HEADER_NAV_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname?.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className={cn(
                        "py-3 px-1 font-display text-sm font-semibold flex items-center justify-between transition-colors",
                        isActive ? "text-sky-600" : "text-navy-900 hover:text-sky-600"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-sky-500" aria-hidden="true" />
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <Link
                  href="/donate"
                  onClick={closeMenu}
                  className="btn-trust-primary text-center py-2.5 text-xs sm:text-sm"
                >
                  Donate Now
                </Link>
                <Link
                  href="/sponsor-family"
                  onClick={closeMenu}
                  className="btn-trust-sky text-center py-2.5 text-xs sm:text-sm"
                >
                  Sponsor Family
                </Link>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-gray-100 text-xs text-gray-600">
                <Link
                  href="/track"
                  onClick={closeMenu}
                  className="font-semibold text-navy-900 hover:text-sky-600 inline-flex items-center gap-1.5 py-1"
                >
                  <SearchCheck className="w-4 h-4 text-sky-500" />
                  Track Donation
                </Link>
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  className="font-semibold text-navy-900 hover:text-sky-600 inline-flex items-center gap-1.5 py-1"
                >
                  <Users className="w-4 h-4 text-sky-500" />
                  Volunteer / Help
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

export function Header() {
  return (
    <React.Suspense
      fallback={
        <div className="w-full">
          <div className="hidden lg:block bg-trust-bar h-[36px]" />
          <div className="bg-white border-b border-gray-200 h-[60px] lg:h-[82px]" />
        </div>
      }
    >
      <HeaderInner />
    </React.Suspense>
  );
}