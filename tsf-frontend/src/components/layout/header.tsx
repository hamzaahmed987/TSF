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
  { href: "/", label: "Home" },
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

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, "")}`;

  return (
    <>
      {/* Row 1: Top Utility Bar (scrolls naturally, JDC-style royal navy gradient) */}
      <div className="bg-trust-bar text-white border-b border-white/10">
        <div className="max-w-[1170px] mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          {/* Left: Helpline + WhatsApp */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="inline-flex items-center gap-2 text-white/90 hover:text-sky-300 transition-colors"
              aria-label="TSF Helpline"
            >
              <Phone className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
              <span className="uppercase tracking-wider text-[11px] font-medium text-sky-200 hidden sm:inline">
                TSF Helpline
              </span>
              <span className="font-mono font-bold text-xs sm:text-sm text-white tracking-tight">
                {CONTACT.phone}
              </span>
            </a>

            <span className="hidden sm:inline-block h-3.5 w-px bg-white/20" aria-hidden="true" />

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
          <div className="hidden md:flex items-center gap-5">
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

      {/* Row 2: Sticky Main White Navbar with Signature Hanging Vertical Logo Ribbon */}
      <header
        className={cn(
          "sticky top-0 z-[200] w-full bg-white/98 backdrop-blur-md border-b border-gray-200/80 transition-shadow duration-300",
          isScrolled ? "shadow-md" : "shadow-none"
        )}
        role="banner"
      >
        <div className="max-w-[1170px] mx-auto px-4 flex items-center justify-between h-[74px] lg:h-[82px]">
          {/* Left: Hanging Vertical Logo Ribbon (flush to white bar, zero side shadow smudge) */}
          <Link
            href="/"
            className="relative z-30 flex items-center gap-2.5 h-full shrink-0 group focus:outline-none"
            aria-label={`${APP_CONFIG.name} Home`}
          >
            <div
              className="self-start hanging-logo-ribbon bg-white overflow-hidden px-2.5 flex items-center justify-center shrink-0 transition-[height] duration-300"
              style={{
                width: "80px",
                height: isScrolled ? "80px" : "94px",
                paddingTop: "4px",
                paddingBottom: "8px",
              }}
            >
              <Image
                src="/images/logo/TSF-LOGO.png"
                alt="Tarannum Saeed Foundation Logo"
                width={72}
                height={48}
                className="w-full h-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                priority
              />
            </div>
            <div className="hidden xl:flex flex-col justify-center leading-tight whitespace-nowrap shrink-0">
              <span className="font-display font-bold text-[15px] text-navy-900 tracking-tight group-hover:text-sky-700 transition-colors">
                Tarannum Saeed
              </span>
              <span className="font-display text-[10.5px] font-semibold uppercase tracking-[0.16em] text-sky-600">
                Foundation
              </span>
            </div>
          </Link>

          {/* Center: Clean Horizontal Nav with Sliding Bottom Underline */}
          <nav
            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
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
                      : "text-gray-800 hover:text-sky-600"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Dual Compact Institutional CTAs */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 px-4 xl:px-5 py-2.5 rounded-[4px] bg-navy-900 hover:bg-navy-700 text-white font-display font-bold text-sm tracking-wide shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
            >
              <Heart className="w-3.5 h-3.5 text-sky-300 fill-sky-300 shrink-0" aria-hidden="true" />
              Donate
            </Link>
            <Link
              href="/sponsor-family"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 px-4 py-2.5 rounded-[4px] bg-sky-500 hover:bg-sky-600 text-white font-display font-bold text-sm tracking-wide shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
            >
              <HandHeart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Sponsor Family
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/donate"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-navy-900 text-white font-display font-bold text-xs shadow-sm"
            >
              <Heart className="w-3 h-3 text-sky-300 fill-sky-300" aria-hidden="true" />
              Donate
            </Link>
            <button
              type="button"
              onClick={toggleMenu}
              className="p-2 text-navy-900 rounded-md hover:bg-sky-50 transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden border-t border-gray-200 bg-white shadow-xl animate-slide-down"
            role="navigation"
            aria-label="Mobile menu"
          >
            <div className="max-w-[1170px] mx-auto px-4 pt-6 pb-5 space-y-4">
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
                        "py-3 px-2 font-display text-[15px] font-semibold flex items-center justify-between transition-colors",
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

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <Link
                  href="/donate"
                  onClick={closeMenu}
                  className="btn-trust-primary text-center py-2.5 text-sm"
                >
                  Donate Now
                </Link>
                <Link
                  href="/sponsor-family"
                  onClick={closeMenu}
                  className="btn-trust-sky text-center py-2.5 text-sm"
                >
                  Sponsor Family
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100 text-xs text-gray-600">
                <Link
                  href="/track"
                  onClick={closeMenu}
                  className="font-semibold text-navy-900 hover:text-sky-600 inline-flex items-center gap-1.5"
                >
                  <SearchCheck className="w-4 h-4 text-sky-500" />
                  Track Donation
                </Link>
                <Link
                  href="/volunteer"
                  onClick={closeMenu}
                  className="font-semibold text-navy-900 hover:text-sky-600 inline-flex items-center gap-1.5"
                >
                  <Users className="w-4 h-4 text-sky-500" />
                  Become a Volunteer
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
          <div className="bg-trust-bar h-[36px]" />
          <div className="bg-white border-b border-gray-200 h-[74px] lg:h-[82px]" />
        </div>
      }
    >
      <HeaderInner />
    </React.Suspense>
  );
}
