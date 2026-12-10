"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from "lucide-react";
import type { Toast } from "@/types";

interface ToastProps extends Toast {
  onClose: (id: string) => void;
}

const toastIcons = {
  success: <CheckCircle className="h-5 w-5 text-green-600" />,
  error: <AlertCircle className="h-5 w-5 text-red-600" />,
  warning: <AlertTriangle className="h-5 w-5 text-amber-600" />,
  info: <Info className="h-5 w-5 text-teal-600" />,
};

const toastStyles = {
  success: "border-green-200 bg-green-50",
  error: "border-red-200 bg-red-50",
  warning: "border-amber-200 bg-amber-50",
  info: "border-teal-200 bg-teal-50",
};

export function ToastComponent({ id, type, title, message, duration, action, onClose }: ToastProps) {
  const [isVisible, setIsVisible] = React.useState(true);

  React.useEffect(() => {
    if (duration !== 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => onClose(id), 300);
      }, duration ?? 5000);
      return () => clearTimeout(timer);
    }
  }, [id, duration, onClose]);

  if (!isVisible) return null;

  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 z-[300] max-w-sm w-full animate-in slide-in-from-bottom-4",
        "flex items-start gap-3 p-4 rounded-xl border shadow-lg",
        toastStyles[type]
      )}
      role="alert"
      aria-live="polite"
    >
      <div className="flex-shrink-0 mt-0.5">{toastIcons[type]}</div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-charcoal-800">{title}</h4>
        {message && <p className="mt-1 text-sm text-muted-foreground">{message}</p>}
        {action && (
          <button
            onClick={() => {
              action.onClick();
              setIsVisible(false);
              setTimeout(() => onClose(id), 300);
            }}
            className="mt-2 text-sm font-medium text-teal-600 hover:underline"
          >
            {action.label}
          </button>
        )}
      </div>
      <button
        onClick={() => {
          setIsVisible(false);
          setTimeout(() => onClose(id), 300);
        }}
        className="flex-shrink-0 text-muted-foreground hover:text-charcoal-800 transition-colors p-1"
        aria-label="Dismiss"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

interface ToastProviderProps {
  children: React.ReactNode;
}

interface ToastContextValue {
  success: (title: string, message?: string, options?: Partial<Toast>) => string;
  error: (title: string, message?: string, options?: Partial<Toast>) => string;
  warning: (title: string, message?: string, options?: Partial<Toast>) => string;
  info: (title: string, message?: string, options?: Partial<Toast>) => string;
  dismiss: (id: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  const addToast = React.useCallback((toast: Omit<Toast, "id">) => {
    const id = Math.random().toString(36).slice(2, 9);
    const newToast: Toast = { ...toast, id };
    setToasts((prev) => [...prev, newToast]);
    return id;
  }, []);

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toastApi = React.useMemo<ToastContextValue>(
    () => ({
      success: (title: string, message?: string, options?: Partial<Toast>) =>
        addToast({ type: "success", title, message, ...options }),
      error: (title: string, message?: string, options?: Partial<Toast>) =>
        addToast({ type: "error", title, message, ...options }),
      warning: (title: string, message?: string, options?: Partial<Toast>) =>
        addToast({ type: "warning", title, message, ...options }),
      info: (title: string, message?: string, options?: Partial<Toast>) =>
        addToast({ type: "info", title, message, ...options }),
      dismiss: removeToast,
    }),
    [addToast, removeToast]
  );

  return (
    <ToastContext.Provider value={toastApi}>
      {children}
      <div className="fixed bottom-4 right-4 z-[300] flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <ToastComponent
            key={toast.id}
            {...toast}
            onClose={removeToast}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

// Hook for components that need toast but can't use context
export function createToastHelpers() {
  let toasts: Toast[] = [];
  const listeners = new Set<(toasts: Toast[]) => void>();

  const notify = () => listeners.forEach((l) => l(toasts));

  return {
    subscribe: (listener: (toasts: Toast[]) => void) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getToasts: () => toasts,
    success: (title: string, message?: string, options?: Partial<Toast>) => {
      const id = Math.random().toString(36).slice(2, 9);
      toasts = [...toasts, { id, type: "success", title, message, ...options }];
      notify();
      if (options?.duration !== 0) {
        setTimeout(() => {
          toasts = toasts.filter((t) => t.id !== id);
          notify();
        }, options?.duration ?? 5000);
      }
      return id;
    },
    error: (title: string, message?: string, options?: Partial<Toast>) => {
      const id = Math.random().toString(36).slice(2, 9);
      toasts = [...toasts, { id, type: "error", title, message, ...options }];
      notify();
      if (options?.duration !== 0) {
        setTimeout(() => {
          toasts = toasts.filter((t) => t.id !== id);
          notify();
        }, options?.duration ?? 5000);
      }
      return id;
    },
    warning: (title: string, message?: string, options?: Partial<Toast>) => {
      const id = Math.random().toString(36).slice(2, 9);
      toasts = [...toasts, { id, type: "warning", title, message, ...options }];
      notify();
      if (options?.duration !== 0) {
        setTimeout(() => {
          toasts = toasts.filter((t) => t.id !== id);
          notify();
        }, options?.duration ?? 5000);
      }
      return id;
    },
    info: (title: string, message?: string, options?: Partial<Toast>) => {
      const id = Math.random().toString(36).slice(2, 9);
      toasts = [...toasts, { id, type: "info", title, message, ...options }];
      notify();
      if (options?.duration !== 0) {
        setTimeout(() => {
          toasts = toasts.filter((t) => t.id !== id);
          notify();
        }, options?.duration ?? 5000);
      }
      return id;
    },
    dismiss: (id: string) => {
      toasts = toasts.filter((t) => t.id !== id);
      notify();
    },
  };
}