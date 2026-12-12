"use client";

import * as React from "react";
import Link from "next/link";
import { Calendar, Clock, Play, ArrowRight } from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { SmartImage } from "@/components/ui/smart-image";
import { LANDING_IMAGES } from "@/lib/landing-images";

interface MediaUpdate {
  id: string;
  type: "news" | "blog" | "video";
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  href: string;
  category: string;
  image: string;
  fallback: string;
}

const MEDIA_UPDATES: MediaUpdate[] = [
  {
    id: "m1",
    type: "news",
    title: "TSF Community Kitchen Serves Daily Hot Meals in Lyari",
    excerpt:
      "Our flagship Dastarkhwan kitchen is serving fresh, nutritious meals daily with dignity — every meal batch photographed and logged transparently.",
    date: "Dec 10, 2026",
    readTime: "3 min read",
    href: "/programmes/dastarkhwan",
    category: "Dastarkhwan",
    image: LANDING_IMAGES.newsLyariKitchen,
    fallback: "/images/programmes/DASTARKHWAAN.jpg",
  },
  {
    id: "m2",
    type: "blog",
    title: "Why Direct University Fee Payment Builds Donor Trust",
    excerpt:
      "How wiring Taleem fees directly to colleges and publishing every paid bank challan removes intermediaries and keeps students in class.",
    date: "Dec 04, 2026",
    readTime: "4 min read",
    href: "/programmes/taleem",
    category: "Taleem Model",
    image: LANDING_IMAGES.newsTaleemFees,
    fallback: "/images/programmes/taleem.jpg",
  },
  {
    id: "m3",
    type: "video",
    title: "Hunar Batch 3 Graduates: From Training to Monthly Income",
    excerpt:
      "Meet our Korangi tailoring and IT trainees who received complete toolkits and are now earning steady monthly incomes from home.",
    date: "Nov 22, 2026",
    readTime: "4 min watch",
    href: "/programmes/hunar",
    category: "Impact Story",
    image: LANDING_IMAGES.newsHunarGraduation,
    fallback: "/images/programmes/hunar.jpg",
  },
];

function NewsSectionContent() {
  return (
    <section
      className="bg-surface py-12 lg:py-20 border-t border-gray-200/70"
      aria-labelledby="news-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <SectionRibbon
          id="news-heading"
          prefix="Media"
          emphasis="Updates"
          subtitle="Field dispatches, graduation stories, and verified updates from our welfare operations across Karachi."
        />

        {/* Horizontal swipe cards on mobile; 3-column grid on md+ */}
        <div className="flex overflow-x-auto snap-x snap-mandatory scroll-px-4 gap-4 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-3 md:gap-6 lg:gap-7 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {MEDIA_UPDATES.map((item, idx) => (
            <Reveal key={item.id} variant="fade-up" delay={idx * 80} className="h-full shrink-0 w-[82vw] max-w-[330px] md:w-auto md:max-w-none snap-start">
              <article className="group h-full flex flex-col bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-sky-300 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                {/* Media Photo */}
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
                  <SmartImage
                    src={item.image}
                    fallbackSrc={item.fallback}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-navy-900/90 text-white font-display text-[10px] font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                  {item.type === "video" && (
                    <span
                      aria-label="Video story"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="w-12 h-12 rounded-full bg-white/95 text-navy-900 flex items-center justify-center shadow-lg group-hover:bg-sky-500 group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-3 font-medium">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                      {item.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                      {item.readTime}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-navy-900 leading-snug mb-2.5 line-clamp-2 group-hover:text-sky-700 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 mb-5">
                    {item.excerpt}
                  </p>

                  <Link
                    href={item.href}
                    className="mt-auto inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-navy-900 hover:text-sky-600 transition-colors group/link"
                  >
                    Read Full Update
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* View All Updates CTA */}
        <Reveal variant="fade-up" delay={140} className="mt-10 text-center">
          <Link href="/impact" className="btn-trust-outline px-7 py-2.5 text-sm">
            View All Reports &amp; Field Updates
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function NewsSection() {
  return (
    <ErrorBoundary fallback={null}>
      <NewsSectionContent />
    </ErrorBoundary>
  );
}
