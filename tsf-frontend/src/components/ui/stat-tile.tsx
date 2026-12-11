"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";
import { SmartImage } from "@/components/ui/smart-image";

interface StatTileProps {
  /** Lucide icon component (already imported as JSX) */
  icon: React.ReactNode;
  /** Display label, e.g. "Meals Served" */
  label: string;
  /** The number to count up to */
  value: number;
  /** Optional period / timeframe */
  period?: string;
  /** Optional trend arrow info */
  trend?: { value: number; direction: "up" | "down" | "neutral"; label?: string };
  /** Optional verification badge info */
  verification?: { status: "verified" | "pending"; authority: string; date: string };
  /** Figma/Sketch design reference: controls stagger delay via IntersectionObserver offset */
  staggerIndex?: number;
  /** Optional href to make the whole tile clickable */
  href?: string;
  /** Optional CSS className */
  className?: string;
  /** Fallback image if icon is image-based */
  fallbackImage?: string;
}

export function StatTile({
  icon,
  label,
  value,
  period,
  trend,
  verification,
  staggerIndex = 0,
  href,
  fallbackImage,
  className,
}: StatTileProps) {
  return (
    <Reveal
      variant="fade-up"
      className={cn(
        "h-full flex flex-col items-center justify-center px-4 text-center",
        staggerIndex > 0 && `--stagger-index: ${staggerIndex};`
      )}
    >
      {href ? (
        <a
          href={href}
          className="relative w-full group"
          style={{}}
        >
          <StatTileInner
            icon={icon}
            label={label}
            value={value}
            period={period}
            trend={trend}
            verification={verification}
            staggerIndex={staggerIndex}
            fallbackImage={fallbackImage}
          />
        </a>
      ) : (
        <StatTileInner
          icon={icon}
          label={label}
          value={value}
          period={period}
          trend={trend}
          verification={verification}
          staggerIndex={staggerIndex}
          fallbackImage={fallbackImage}
        />
      )}
    </Reveal>
  );
}

function StatTileInner({
  icon,
  label,
  value,
  period,
  trend,
  verification,
  staggerIndex,
  fallbackImage,
  href,
}: Omit<StatTileProps, "className">) {
  return (
    <div
      className={cn(
        "relative w-full max-w-[200px] group",
        href && "cursor-pointer"
      )}
    >
      {/* Icon + Accent Frame */}
      <div className="w-14 h-14 rounded-lg bg-navy-900 mx-auto mb-5 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-navy-900 transition-colors duration-300">
        {icon}
      </div>

      {/* Count-Up Number */}
      <CountUp
        target={value}
        className="font-mono text-3xl sm:text-[36px] font-bold text-sky-300 tracking-tight drop-shadow-sm mt-2 transition-[transform] group-hover:scale-105 transition-all duration-300"
      />
      <span className="mt-1 text-xs font-medium text-sky-600 uppercase tracking-wider">
        {period || "Dec 2026"}
      </span>

      {/* Label */}
      <h3
        className="font-display text-sm sm:text-base font-bold text-white mt-3 line-clamp-2"
      >
        {label}
      </h3>

      {/* Verification Badge (if provided) */}
      {verification && (
        <div
          className="mt-3 text-xs flex items-center gap-1.5 text-sky-200/80 justify-center"
        >
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
              verification.status === "verified" ? "bg-sky-100 text-sky-700" : "bg-navy-100 text-navy-600"
            }`}
          >
            <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-sky-300" />
            {verification.authority}
          </span>
          <span className="hidden sm:inline block mx-1">•</span>
          <span className="text-[10px] font-normal text-sky-300">{verification.date}</span>
        </div>
      )}

      {/* Trend Arrow (if provided) */}
      {trend && (
        <div
          className={`mt-2 text-[11px] font-semibold uppercase tracking-wider ${
            trend.direction === "up"
              ? "text-sky-400"
              : trend.direction === "down"
                ? "text-error"
                : "text-gray-400"
          }`}
        >
          {trend.label || ""}
          {trend.direction === "up" && (
            <span className="inline-flex items-center gap-1">
              <span className="w-0.5 h-0.5 bg-sky-300" aria-hidden="true" />
            </span>
          )}
        </div>
      )}

      {/* Optional CTA arrow on hover */}
      {href && (
        <div
          className="absolute top-2 right-2 hidden group-hover:block opacity-0 transition-opacity duration-200 text-[10px] font-semibold uppercase tracking-wider text-sky-400"
        >
          View Details
          <svg
            className="w-2.5 h-2.5"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M5 12h14M12 5l7 7-7 7"
            />
          </svg>
        </div>
      )}
    </div>
  );
}