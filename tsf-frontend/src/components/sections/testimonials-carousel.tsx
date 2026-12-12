"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Quote, MapPin } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";

function TestimonialsCarouselContent() {
  const trackRef = React.useRef<HTMLDivElement>(null);

  const scrollTrack = (delta: number) => {
    trackRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section
      className="bg-white py-12 lg:py-20 border-t border-gray-200/70"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <SectionRibbon
          id="testimonials-heading"
          prefix="Community"
          emphasis="Voices"
          subtitle="Real feedback from Karachi donors, volunteers, and beneficiary families — built on verifiable trust."
        />

        <Reveal variant="fade-up" delay={80}>
          <div className="relative">
            {/* Cards Track */}
            <div ref={trackRef} className="carousel-track scroll-px-4 -mx-4 px-4 sm:mx-0 sm:px-0 py-2" role="list">
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  role="listitem"
                  className="carousel-slide bg-surface rounded-xl border border-gray-200 p-6 sm:p-7 shadow-xs hover:shadow-md hover:bg-white hover:border-sky-300 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-white border border-sky-200 flex items-center justify-center text-sky-600 shadow-2xs">
                        <Quote className="w-5 h-5" aria-hidden="true" />
                      </div>
                      {item.programme && (
                        <span className="badge-trust text-[11px] uppercase tracking-wider">
                          {item.programme}
                        </span>
                      )}
                    </div>

                    <blockquote className="text-sm sm:text-[15px] text-gray-700 leading-relaxed mb-6">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t border-gray-200/70 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-navy-900 text-sky-200 font-display font-bold text-sm flex items-center justify-center shrink-0">
                      {item.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm text-navy-900 truncate">
                        {item.name}
                      </p>
                      <p className="text-xs font-medium text-sky-700 truncate">
                        {item.role}
                      </p>
                      <p className="text-[11px] text-gray-500 inline-flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-sky-500" aria-hidden="true" />
                        {item.location}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Desktop Prev/Next Controls */}
            <div className="flex items-center justify-center gap-3 mt-7">
              <button
                type="button"
                onClick={() => scrollTrack(-380)}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full bg-white border border-gray-300 text-navy-900 hover:bg-navy-900 hover:text-white hover:border-navy-900 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(380)}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full bg-white border border-gray-300 text-navy-900 hover:bg-navy-900 hover:text-white hover:border-navy-900 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TestimonialsCarousel() {
  return (
    <ErrorBoundary fallback={null}>
      <TestimonialsCarouselContent />
    </ErrorBoundary>
  );
}
