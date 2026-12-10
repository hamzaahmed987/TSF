"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circular" | "rectangular" | "card";
  lines?: number;
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = "text", lines, ...props }, ref) => {
    const baseClasses = "animate-pulse bg-muted rounded";

    const variantClasses = {
      text: "h-4 w-full",
      circular: "rounded-full",
      rectangular: "rounded-lg",
      card: "rounded-xl",
    };

    if (variant === "text" && lines && lines > 1) {
      return (
        <div ref={ref} className={cn("space-y-2", className)} {...props}>
          {Array.from({ length: lines }).map((_, i) => (
            <div
              key={i}
              className={cn(
                baseClasses,
                variantClasses.text,
                i === lines - 1 && "w-3/4"
              )}
            />
          ))}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(baseClasses, variantClasses[variant], className)}
        {...props}
      />
    );
  }
);
Skeleton.displayName = "Skeleton";

// Pre-built skeleton components for common patterns
export const SkeletonCard = () => (
  <div className="rounded-2xl border border-border bg-card p-6 space-y-4 animate-pulse">
    <Skeleton className="h-6 w-3/4" />
    <Skeleton className="h-4 w-1/2" />
    <Skeleton className="h-4 w-5/6" />
    <Skeleton className="h-32 w-full rounded-lg" variant="rectangular" />
  </div>
);

export const SkeletonHero = () => (
  <div className="grid lg:grid-cols-2 gap-12 items-center animate-pulse space-y-6">
    <div className="space-y-4">
      <Skeleton className="h-6 w-48" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-5/6" />
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-6 w-1/2" />
    </div>
    <Skeleton className="aspect-[4/3] w-full rounded-2xl" variant="card" />
  </div>
);

export const SkeletonStats = (count = 4) => (
  <div className="flex flex-wrap justify-center gap-8 items-center animate-pulse">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="text-center flex flex-col items-center gap-2">
        <Skeleton className="h-8 w-16 rounded" />
        <Skeleton className="h-4 w-24 rounded" />
      </div>
    ))}
  </div>
);

export const SkeletonJourney = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
    {Array.from({ length: 4 }).map((_, i) => (
      <div key={i} className="p-8 rounded-2xl border border-border bg-white">
        <Skeleton className="h-12 w-12 rounded-xl mx-auto mb-6" variant="circular" />
        <Skeleton className="h-6 w-3/4 mx-auto mb-2" />
        <Skeleton className="h-4 w-full" />
      </div>
    ))}
  </div>
);

export const SkeletonCampaign = () => (
  <div className="grid lg:grid-cols-2 gap-12 items-center animate-pulse">
    <div className="space-y-4">
      <Skeleton className="h-10 w-3/4" />
      <Skeleton className="h-6 w-full" />
      <Skeleton className="h-6 w-full" />
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex justify-between">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-1/4" />
          </div>
        ))}
      </div>
      <Skeleton className="h-3 w-full rounded-full" />
      <Skeleton className="h-12 w-full" variant="rectangular" />
    </div>
    <Skeleton className="aspect-[4/3] w-full rounded-2xl" variant="card" />
  </div>
);

export const SkeletonStory = () => (
  <div className="bg-white rounded-2xl border border-border p-8 animate-pulse">
    <div className="grid lg:grid-cols-2 gap-12">
      <Skeleton className="aspect-video w-full rounded-xl" variant="card" />
      <div className="space-y-4">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <div className="space-y-3">
          <div>
            <Skeleton className="h-3 w-1/4 mb-1" />
            <Skeleton className="h-4 w-full" />
          </div>
          <div>
            <Skeleton className="h-3 w-1/4 mb-1" />
            <Skeleton className="h-4 w-full" />
          </div>
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    </div>
  </div>
);