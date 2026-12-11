"use client";

import * as React from "react";
import { Mail, ShieldCheck, CheckCircle2 } from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { SmartImage } from "@/components/ui/smart-image";
import { LANDING_IMAGES } from "@/lib/landing-images";

interface TeamMember {
  name: string;
  initials: string;
  role: string;
  department: string;
  image?: string;
  bio: string;
  email: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Najam Saeed",
    initials: "NS",
    role: "Founder & Settlor",
    department: "Trust Governance & Strategy",
    image: LANDING_IMAGES.founderPortrait,
    bio: "Karachi entrepreneur who established Tarannum Saeed Foundation to combine human dignity with public, rupee-by-rupee accountability.",
    email: "najam@tarannumsaeedfoundation.org",
  },
  {
    name: "Ayesha Khan",
    initials: "AK",
    role: "Programme Director",
    department: "Dastarkhwan, Ration & Taleem",
    bio: "Leads door-to-door household verification, kitchen quality standards, and direct university fee challan disbursements across Karachi.",
    email: "ayesha@tarannumsaeedfoundation.org",
  },
  {
    name: "Farhan Ahmed",
    initials: "FA",
    role: "Hunar Programme Lead",
    department: "Skills Training & Income Linkage",
    bio: "Directs 3-month vocational cohorts, starter toolkit distribution, and 90-day employment & micro-enterprise tracking for graduates.",
    email: "farhan@tarannumsaeedfoundation.org",
  },
];

function AboutTeamContent() {
  return (
    <section
      className="bg-white py-16 lg:py-20"
      aria-labelledby="about-team-heading"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <SectionRibbon
          id="about-team-heading"
          prefix="Board of"
          emphasis="Trustees & Leadership"
          subtitle="Real names, clear responsibilities, and open accountability — because donor trust starts with knowing who runs the trust."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.name} variant="fade-up" delay={idx * 90} className="h-full">
              <article className="h-full bg-white rounded-xl border border-gray-200 hover:border-sky-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-7 flex flex-col items-center text-center">
                {/* Properly positioned circular avatar */}
                <div className="relative w-28 h-28 mb-5">
                  <div
                    className={`relative w-full h-full rounded-full overflow-hidden border-4 border-sky-100 shadow-md flex items-center justify-center ${
                      member.image ? "bg-white" : "bg-navy-900"
                    }`}
                  >
                    {member.image ? (
                      <SmartImage
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <span className="font-display text-2xl font-bold text-sky-200 tracking-wide">
                        {member.initials}
                      </span>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-sky-500 border-2 border-white flex items-center justify-center text-white shadow-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                <span className="px-3 py-0.5 rounded-full bg-sky-50 border border-sky-200 font-display text-[10.5px] font-bold uppercase tracking-wider text-sky-700 mb-2.5">
                  {member.department}
                </span>

                <h3 className="font-display text-lg font-bold text-navy-900">
                  {member.name}
                </h3>
                <p className="text-xs font-display font-semibold text-sky-600 mb-3">
                  {member.role}
                </p>

                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {member.bio}
                </p>

                <a
                  href={`mailto:${member.email}`}
                  className="mt-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface hover:bg-navy-900 text-navy-900 hover:text-white border border-gray-200 hover:border-navy-900 font-display text-xs font-semibold transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  Contact Office
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Governance Verification Bar */}
        <Reveal variant="fade-up" delay={180} className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-4 rounded-xl bg-surface border border-navy-100 text-xs sm:text-sm text-navy-900 font-medium">
            <span className="inline-flex items-center gap-2 font-bold">
              <ShieldCheck className="w-4 h-4 text-sky-600" aria-hidden="true" />
              Trust Governance Standards:
            </span>
            <span className="text-gray-600">Registered Trust Deed</span>
            <span className="hidden sm:inline text-gray-300">&bull;</span>
            <span className="text-gray-600">NTN Verified</span>
            <span className="hidden sm:inline text-gray-300">&bull;</span>
            <span className="text-gray-600">Separate Zakat &amp; Sadqa Accounts</span>
            <span className="hidden sm:inline text-gray-300">&bull;</span>
            <span className="text-gray-600">Independent Audit In Process</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function AboutTeam() {
  return (
    <ErrorBoundary fallback={null}>
      <AboutTeamContent />
    </ErrorBoundary>
  );
}
