"use client";

import * as React from "react";
import { MapPin, Clock, Phone, ExternalLink, CheckCircle2 } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";

const VISITABLE_SITES = [
  "Bahadurabad Head Office & Ration Packing Desk",
  "Lyari Dastarkhwan Community Kitchen (1:00 PM meal service)",
  "Korangi Hunar Skill Training Center (by appointment)",
] as const;

function ContactMapContent() {
  return (
    <section
      id="office-map"
      className="bg-surface py-16 lg:py-20 border-y border-gray-200/70"
      aria-labelledby="contact-map-heading"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <SectionRibbon
          id="contact-map-heading"
          prefix="Visit"
          emphasis="Our Karachi Office"
          subtitle="Seeing is believing — schedule a visit to meet our team or tour our Dastarkhwan kitchen and Hunar center in person."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Real Embedded Google Map for Bahadurabad, Karachi (7 cols) */}
          <Reveal variant="fade-left" className="lg:col-span-7">
            <div className="h-full min-h-[340px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-navy-900">
              <iframe
                title="Tarannum Saeed Foundation Office — Bahadurabad Chowrangi, Karachi"
                src="https://www.google.com/maps?q=Bahadurabad+Chowrangi+Karachi+Pakistan&output=embed"
                className="w-full h-full min-h-[340px] lg:min-h-[420px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          {/* Right: Office Details & Donor Visit Guide (5 cols) */}
          <Reveal variant="fade-right" delay={100} className="lg:col-span-5">
            <div className="h-full p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div>
                  <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-600 block mb-1">
                    Karachi Headquarters
                  </span>
                  <h3 className="font-display text-xl font-bold text-navy-900">
                    Tarannum Saeed Foundation Office
                  </h3>
                </div>

                <div className="space-y-3.5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <span className="block font-display text-xs font-bold text-navy-900">
                        Street Address
                      </span>
                      <span className="text-gray-600">{CONTACT.address.full}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-sky-600 shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <span className="block font-display text-xs font-bold text-navy-900">
                        Visiting Hours
                      </span>
                      <span className="text-gray-600">
                        {CONTACT.officeHours} (Closed Sundays &amp; public holidays)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sites You Can Visit */}
                <div className="pt-4 border-t border-gray-100">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-navy-900 mb-3">
                    Field Sites Open for Donor Visits
                  </p>
                  <ul className="space-y-2 text-xs sm:text-[13px] text-gray-600">
                    {VISITABLE_SITES.map((site) => (
                      <li key={site} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-sky-500 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{site}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Bahadurabad+Chowrangi+Karachi+Pakistan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[5px] bg-navy-900 hover:bg-sky-600 text-white font-display text-xs font-bold transition-colors"
                >
                  Open in Maps
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[5px] bg-surface hover:bg-sky-50 text-navy-900 border border-gray-300 hover:border-sky-400 font-display text-xs font-bold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                  Schedule Visit
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ContactMap() {
  return (
    <ErrorBoundary fallback={null}>
      <ContactMapContent />
    </ErrorBoundary>
  );
}
