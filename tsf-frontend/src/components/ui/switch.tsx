"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "size"> {
  label?: string;
  description?: string;
  error?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  size?: "sm" | "md" | "lg";
}

const SwitchPrimitive = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ checked, onCheckedChange, className, size, label, description, error, ...props }, ref) => (
    <input
      ref={ref}
      type="checkbox"
      role="switch"
      checked={checked}
      onChange={(e) => onCheckedChange?.(e.target.checked)}
      className={cn(
        "peer sr-only focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2",
        className
      )}
      {...props}
    />
  )
);
SwitchPrimitive.displayName = "SwitchPrimitive";

const sizeClasses = {
  sm: { track: "w-8 h-4", thumb: "w-3.5 h-3.5 translate-x-0 data-[state=checked]:translate-x-[1.25rem]" },
  md: { track: "w-11 h-6", thumb: "w-5 h-5 translate-x-0 data-[state=checked]:translate-x-[1.5rem]" },
  lg: { track: "w-14 h-7", thumb: "w-6 h-6 translate-x-0 data-[state=checked]:translate-x-[2rem]" },
};

export const Switch = React.forwardRef<HTMLDivElement, SwitchProps>(
  (
    {
      label,
      description,
      error,
      className,
      size = "md",
      id,
      disabled,
      required,
      ...props
    },
    ref
  ) => {
    const switchId = id || React.useId();
    const errorId = error ? `${switchId}-error` : undefined;
    const descriptionId = description ? `${switchId}-description` : undefined;

    const describedBy = [errorId, descriptionId].filter(Boolean).join(" ") || undefined;
    const sizes = sizeClasses[size];

    return (
      <div
        ref={ref}
        className={cn("flex items-center gap-3", className)}
      >
        <label
          htmlFor={switchId}
          className="flex items-center gap-3 cursor-pointer select-none"
        >
          <div className="relative flex-shrink-0">
            <SwitchPrimitive
              id={switchId}
              disabled={disabled}
              required={required}
              aria-invalid={error ? "true" : "false"}
              aria-describedby={describedBy}
              {...props}
            />
            <div
              className={cn(
                "relative inline-flex shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200",
                "peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-teal-600 peer-focus-visible:ring-offset-2",
                "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
                "data-[state=checked]:bg-teal-600 data-[state=unchecked]:bg-muted",
                sizes.track
              )}
              aria-hidden="true"
            >
              <div
                className={cn(
                  "pointer-events-none block rounded-full bg-white shadow-lg ring-0 transition-transform duration-200 ease-in-out",
                  "data-[state=checked]:translate-x-full data-[state=unchecked]:translate-x-0",
                  sizes.thumb
                )}
                data-state={props.checked ? "checked" : "unchecked"}
              />
            </div>
          </div>
          {(label || description || error) && (
            <div className="flex-1 min-w-0">
              {label && (
                <span className="text-sm font-medium text-charcoal-800">
                  {label}
                  {required && <span className="text-red-500 ml-1" aria-hidden="true">*</span>}
                </span>
              )}
              {description && !error && (
                <p
                  id={descriptionId}
                  className="mt-0.5 text-sm text-muted-foreground"
                >
                  {description}
                </p>
              )}
              {error && (
                <p
                  id={errorId}
                  className="mt-0.5 text-sm text-red-600 flex items-center gap-1"
                  role="alert"
                >
                  <span className="w-3 h-3" aria-hidden="true">⚠</span>
                  {error}
                </p>
              )}
            </div>
          )}
        </label>
      </div>
    );
  }
);
Switch.displayName = "Switch";