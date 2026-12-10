"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SmartImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}

/**
 * Renders a crisp photo from public/images/... and catches both live errors
 * and pre-hydration 404s so broken image icons never appear on screen.
 */
export function SmartImage({
  src,
  fallbackSrc,
  alt,
  className,
  loading = "lazy",
}: SmartImageProps) {
  const imgRef = React.useRef<HTMLImageElement>(null);
  const [currentSrc, setCurrentSrc] = React.useState(src);
  const [hasFailedAll, setHasFailedAll] = React.useState(false);

  const handleFailure = React.useCallback(() => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setHasFailedAll(true);
    }
  }, [fallbackSrc, currentSrc]);

  React.useEffect(() => {
    setCurrentSrc(src);
    setHasFailedAll(false);
  }, [src]);

  React.useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      handleFailure();
    }
  }, [currentSrc, handleFailure]);

  if (hasFailedAll) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700",
          className
        )}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imgRef}
      src={currentSrc}
      alt={alt}
      loading={loading}
      onError={handleFailure}
      className={className}
    />
  );
}
