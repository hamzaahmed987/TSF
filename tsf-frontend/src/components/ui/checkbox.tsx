"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label?: string;
  description?: string;
  error?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  indeterminate?: boolean;
}

const CheckboxPrimitive = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ checked, onCheckedChange, className, indeterminate, ...props }, ref) => {
    const inputRef = React.useRef<HTMLInputElement>(null);

    React.useImperativeHandle(ref, () => inputRef.current!, []);

    React.useEffect(() => {
      if (inputRef.current && indeterminate !== undefined) {
        inputRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    return (
      <input
        ref={inputRef}
        type="checkbox"
        checked={checked}
        onChange={(e) => onCheckedChange?.(e.target.checked)}
        className={cn(
          "peer sr-only focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2",
          className
        )}
        {...props}
      />
    );
  }
);
CheckboxPrimitive.displayName = "CheckboxPrimitive";

export interface CheckboxIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  checked?: boolean;
  indeterminate?: boolean;
}

export const CheckboxIndicator = React.forwardRef<
  HTMLDivElement,
  CheckboxIndicatorProps
>(({ checked, indeterminate, className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative flex h-5 w-5 items-center justify-center rounded border-2 transition-colors",
      "peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-teal-600 peer-focus-visible:ring-offset-2",
      "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
      indeterminate
        ? "bg-teal-600 border-teal-600 text-white"
        : checked
        ? "bg-teal-600 border-teal-600 text-white"
        : "border-border bg-white hover:border-teal-400",
      className
    )}
    data-state={indeterminate ? "indeterminate" : checked ? "checked" : "unchecked"}
    {...props}
  >
    {indeterminate ? (
      <div className="h-0.5 w-2.5 bg-current rounded" />
    ) : checked ? (
      <Check className="h-3.5 w-3.5" />
    ) : null}
  </div>
));
CheckboxIndicator.displayName = "CheckboxIndicator";

export const Checkbox = React.forwardRef<HTMLDivElement, CheckboxProps>(
  ({ label, description, error, className, id, disabled, required, ...props }, ref) => {
    const checkboxId = id || React.useId();
    const errorId = error ? `${checkboxId}-error` : undefined;
    const descriptionId = description ? `${checkboxId}-description` : undefined;

    const describedBy = [errorId, descriptionId].filter(Boolean).join(" ") || undefined;

    return (
      <div
        ref={ref}
        className={cn("flex items-start gap-3", className)}
      >
        <CheckboxPrimitive
          id={checkboxId}
          disabled={disabled}
          required={required}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={describedBy}
          {...props}
        />
        <CheckboxIndicator
          checked={props.checked}
          indeterminate={props.indeterminate}
          aria-hidden="true"
        />
        {(label || description || error) && (
          <div className="flex-1 min-w-0 pt-0.5">
            {label && (
              <label
                htmlFor={checkboxId}
                className="text-sm font-medium text-charcoal-800 cursor-pointer select-none"
              >
                {label}
                {required && <span className="text-red-500 ml-1" aria-hidden="true">*</span>}
              </label>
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
      </div>
    );
  }
);
Checkbox.displayName = "Checkbox";