/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-expressions */

import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-navy-900 text-white overflow-x-clip">
      <section
        className="relative py-20 lg:py-32 px-4 max-w-[920px] w-full text-center"
        aria-label="404 - Page Not Found"
      >
        {/* Not Found Illustration / Icon */}
        <div className="w-32 h-32 mx-auto mb-10 rounded-2xl bg-navy-800 flex items-center justify-center mx-auto">
          <Image
            src="/images/logo/TSF-LOGO.png"
            alt="Tarannum Saeed Foundation"
            width={64}
            height={42}
            className="h-12 w-auto"
          />
        </div>

        {/* Heading */}
        <h1
          className="font-display text-4xl sm:text-5xl lg:text-[36px] font-bold text-white leading-[1.2] mb-4"
        >
          Oops! Page Not Found
        </h1>

        {/* Description */}
        <p
          className="font-sans text-lg sm:text-base text-sky-100/90 max-w-xl mx-auto mb-10 leading-relaxed"
        >
          We're sorry, but the page you're looking for doesn't exist or may have been moved.
        </p>

        {/* Navigation Links */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-10 animate-slide-up">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[6px] bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm tracking-wide shadow-lg shadow-sky-500/30 transition-all duration-300 hover:-translate-y-0.5"
          >
            Return to Home
          </Link>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[6px] bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-display font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5"
          >
            About TSF
          </Link>

          <Link
            href="/impact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[6px] bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-display font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5"
          >
            Impact Dashboard
          </Link>
        </div>

        {/* Footer reference */}
        <p
          className="mt-10 text-sm text-sky-200/80 leading-relaxed"
        >
          © 2026 Tarannum Saeed Foundation. All rights reserved.
        </p>
      </section>
    </div>
  );
}