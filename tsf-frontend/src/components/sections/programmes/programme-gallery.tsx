"use client";

import * as React from "react";
import { MapPin, Camera } from "lucide-react";
import { PROGRAMMES } from "@/lib/constants";
import { LANDING_IMAGES } from "@/lib/landing-images";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { SmartImage } from "@/components/ui/smart-image";

interface GalleryCard {
  src: string;
  caption: string;
  location: string;
}

const GALLERY_DATA: Record<string, GalleryCard[]> = {
  dastarkhwan: [
    {
      src: LANDING_IMAGES.impactMeals,
      caption: "Daily hot meals served cleanly at the Lyari Dastarkhwan sitting",
      location: "Lyari, Karachi",
    },
    {
      src: LANDING_IMAGES.impactCommunityKitchen,
      caption: "Fresh ingredients prepared each morning under hygiene supervision",
      location: "TSF Community Kitchen",
    },
    {
      src: LANDING_IMAGES.impactRation,
      caption: "Connecting daily diners to long-term monthly household ration support",
      location: "Karachi Field Operations",
    },
  ],
  ration: [
    {
      src: LANDING_IMAGES.impactRation,
      caption: "Complete 30-day family ration bags packed with 15+ household essentials",
      location: "Bahadurabad Packing Hub",
    },
    {
      src: LANDING_IMAGES.impactFamilySupport,
      caption: "Discreet doorstep deliveries to verified Karachi households",
      location: "Ibrahim Hyderi & Korangi",
    },
    {
      src: LANDING_IMAGES.impactMeals,
      caption: "Coordinated food-security safety net alongside TSF Dastarkhwan",
      location: "Karachi, Pakistan",
    },
  ],
  taleem: [
    {
      src: LANDING_IMAGES.impactTaleem,
      caption: "Supporting deserving university and college scholars across Karachi",
      location: "Partner Institutions, Karachi",
    },
    {
      src: LANDING_IMAGES.impactPartnerUniversities,
      caption: "Direct institution-to-institution fee transfers with published challans",
      location: "Verified Academic Partners",
    },
    {
      src: LANDING_IMAGES.impactHunar,
      caption: "Bridging academic scholars with digital and practical career skills",
      location: "TSF Learning Network",
    },
  ],
  hunar: [
    {
      src: LANDING_IMAGES.impactHunar,
      caption: "Hands-on 3-month vocational training cohorts led by certified instructors",
      location: "Korangi Training Center",
    },
    {
      src: LANDING_IMAGES.impactGraduatesEarning,
      caption: "Graduates equipped with sewing machines and starter toolkits to earn",
      location: "Karachi Micro-Enterprises",
    },
    {
      src: LANDING_IMAGES.impactTaleem,
      caption: "Career mentorship and market linkage for sustainable monthly income",
      location: "TSF Hunar Network",
    },
  ],
};

function ProgrammeGalleryContent({ programmeId }: { programmeId: string }) {
  const programme = PROGRAMMES.find((p) => p.id === programmeId);
  const items = GALLERY_DATA[programmeId];

  if (!programme || !items) return null;

  return (
    <section
      className="bg-surface py-16 lg:py-20 border-t border-gray-200/70"
      aria-labelledby="programme-gallery-heading"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <SectionRibbon
          id="programme-gallery-heading"
          prefix="Field"
          emphasis="Gallery"
          subtitle="Real documentary photography from our Karachi operations — zero stock poverty imagery."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <Reveal key={item.caption} variant="fade-up" delay={idx * 80} className="h-full">
              <figure className="group h-full flex flex-col bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-sky-300 transition-all duration-300">
                <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
                  <SmartImage
                    src={item.src}
                    fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
                    alt={item.caption}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-navy-900/90 text-white font-display text-[10px] font-bold uppercase tracking-wider">
                    <Camera className="w-3 h-3 text-sky-300" aria-hidden="true" />
                    Field Log
                  </span>
                </div>

                <figcaption className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <p className="text-sm font-medium text-navy-900 leading-snug mb-3">
                    {item.caption}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                    <MapPin className="w-3.5 h-3.5 text-sky-500 shrink-0" aria-hidden="true" />
                    {item.location}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProgrammeGallery({ programmeId }: { programmeId: string }) {
  return (
    <ErrorBoundary fallback={null}>
      <ProgrammeGalleryContent programmeId={programmeId} />
    </ErrorBoundary>
  );
}
