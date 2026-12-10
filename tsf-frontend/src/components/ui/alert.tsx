"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { AlertCircle, CheckCircle, Info, AlertTriangle } from "lucide-react";

export interface AlertProps
  extends React.ComponentPropsWithoutRef<"div"> {
  variant?: "default" | "destructive" | "success" | "warning" | "info";
  title?: string;
  description?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant = "default", title, description, dismissible, onDismiss, children, ...props }, ref) => {
    const icons = {
      default: <Info className="h-4 w-4" />,
      destructive: <AlertCircle className="h-4 w-4" />,
      success: <CheckCircle className="h-4 w-4" />,
      warning: <AlertTriangle className="h-4 w-4" />,
      info: <Info className="h-4 w-4" />,
    };

    const variantClasses = {
      default: "border-teal-200 bg-teal-50 text-teal-800",
      destructive: "border-red-200 bg-red-50 text-red-800",
      success: "border-green-200 bg-green-50 text-green-800",
      warning: "border-amber-200 bg-amber-50 text-amber-800",
      info: "border-blue-200 bg-blue-50 text-blue-800",
    };

    const iconColors = {
      default: "text-teal-600",
      destructive: "text-red-600",
      success: "text-green-600",
      warning: "text-amber-600",
      info: "text-blue-600",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-xl border p-4 flex gap-3",
          variantClasses[variant],
          className
        )}
        role="alert"
        {...props}
      >
        <span className={cn("flex-shrink-0", iconColors[variant])}>
          {icons[variant]}
        </span>
        <div className="flex-1 min-w-0">
          {(title || children) && (
            <div className="flex items-start gap-2">
              <h5 className="font-semibold tracking-tight flex-1">
                {title ?? children}
              </h5>
              {dismissible && onDismiss && (
                <button
                  type="button"
                  onClick={onDismiss}
                  className="flex-shrink-0 p-1 rounded hover:bg-black/10 transition-colors"
                  aria-label="Dismiss"
                >
                  <span className="text-lg leading-none">×</span>
                </button>
              )}
            </div>
          )}
          {description && <p className="mt-1 text-sm leading-relaxed">{description}</p>}
          {!title && !description && children && <div>{children}</div>}
        </div>
      </div>
    );
  }
);
Alert.displayName = "Alert";