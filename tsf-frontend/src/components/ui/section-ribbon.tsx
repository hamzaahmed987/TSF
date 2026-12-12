"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

interface SectionRibbonProps {
  prefix: string;
  emphasis: string;
  subtitle?: string;
  id?: string;
  className?: string;
}

/**
 * Signature JDC-style centered institutional ribbon header
 * translated into TSF Classic Trust Navy-to-Sky gradient.
 */
export function SectionRibbon({
  prefix,
  emphasis,
  subtitle,
  id,
  className,
}: SectionRibbonProps) {
  return (
    <Reveal variant="fade-up" className={cn("text-center mb-8 sm:mb-10 lg:mb-12", className)}>
      <div className="inline-flex flex-col items-center max-w-full">
        <div className="relative bg-trust-ribbon px-5 sm:px-10 py-2.5 sm:py-3 rounded-lg border border-white/10 shadow-navy overflow-hidden max-w-full">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[2.5px] bg-gradient-to-r from-sky-400/15 via-sky-300/90 to-sky-400/15"
          />
          <h2
            id={id}
            className="font-display text-lg sm:text-xl lg:text-[24px] text-white tracking-[-0.01em] leading-tight"
          >
            <span className="font-normal text-sky-100/90">{prefix}</span>{" "}
            <span className="font-bold text-white">{emphasis}</span>
          </h2>
        </div>
        {subtitle && (
          <p className="mt-3 sm:mt-4 text-sm sm:text-[15.5px] text-gray-600 max-w-2xl mx-auto leading-relaxed px-2">
            {subtitle}
          </p>
        )}
      </div>
    </Reveal>
  );
}