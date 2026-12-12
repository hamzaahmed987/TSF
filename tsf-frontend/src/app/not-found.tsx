import Image from "next/image";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-trust-ribbon text-white overflow-x-clip px-4 sm:px-6">
      <section
        className="relative py-16 lg:py-24 max-w-[720px] w-full text-center"
        aria-label="404 - Page Not Found"
      >
        <div className="w-24 h-24 mx-auto mb-8 rounded-2xl bg-white shadow-navy flex items-center justify-center p-3">
          <Image
            src="/images/logo/TSF-LOGO.png"
            alt="Tarannum Saeed Foundation"
            width={72}
            height={48}
            className="w-full h-auto object-contain"
          />
        </div>

        <span className="inline-block font-mono text-xs font-bold uppercase tracking-[0.16em] text-sky-300 mb-3">
          404 &bull; Page Not Found
        </span>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
          We Couldn&apos;t Find That Page
        </h1>

        <p className="font-sans text-sm sm:text-base text-sky-100/85 max-w-lg mx-auto mb-8 leading-relaxed">
          The page you are looking for may have moved or does not exist. Explore
          our verified programmes or return to the homepage below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 animate-slide-up">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-display font-semibold text-sm shadow-md transition-all duration-200 hover:-translate-y-0.5"
          >
            Return to Home
          </Link>

          <Link
            href="/programmes"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-display font-semibold text-sm transition-all duration-200"
          >
            Our Programmes
          </Link>

          <Link
            href="/impact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-display font-semibold text-sm transition-all duration-200"
          >
            Impact Dashboard
          </Link>
        </div>
      </section>
    </div>
  );
}