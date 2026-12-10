"use client";

import * as React from "react";
import { ErrorBoundary } from "@/components/ui/error-boundary";

function NewsletterContent() {
  const [email, setEmail] = React.useState("");
  const [isSubscribed, setIsSubscribed] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
  };

  return (
    <section className="relative bg-navy-900 overflow-hidden" aria-labelledby="newsletter-heading">
      {/* Decorative elements */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-navy-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container-trust mx-auto px-4 py-12 lg:py-16 xl:py-20">
        <div className="max-w-2xl mx-auto text-center">
          {/* Header */}
          <div className="animate-fade-in mb-8">
            <span className="badge-trust-inverse mb-3 inline-block px-4 py-2">
              Newsletter
            </span>
            <h2 id="newsletter-heading" className="heading-2 text-white font-bold mb-4">
              Stay Connected
            </h2>
            <p className="body-lg text-sky-300">
              Get monthly impact stories, campaign updates, and transparency reports
              delivered straight to your inbox. No spam, ever.
            </p>
          </div>

          {/* Subscription Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Email or WhatsApp number"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-5 py-3 rounded-xl text-navy-900 placeholder-navy-400 border border-navy-600 bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all"
              />
              <button
                type="submit"
                className="btn-trust-primary px-8 py-3 text-sm font-bold whitespace-nowrap"
              >
                {isSubscribed ? "Subscribed!" : "Subscribe"}
              </button>
            </div>

            {isSubscribed && (
              <div className="mt-4 flex items-center gap-2 text-sky-400 font-medium">
                <span className="w-5 h-5 text-sky-500" aria-hidden="true">✓</span>
                Thanks for subscribing!
              </div>
            )}
          </form>

          {/* Privacy note */}
          <p className="mt-6 text-xs text-sky-300/50">
            We never share your email with anyone. One update per month.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  return (
    <ErrorBoundary
      fallback={
        <section className="py-12 lg:py-16 bg-navy-900" role="region" aria-label="Newsletter section">
          <div className="container-trust mx-auto px-4 text-center animate-pulse space-y-6">
            <div className="h-6 w-32 bg-navy-700 rounded mx-auto" />
            <div className="h-8 w-72 bg-navy-700 rounded mx-auto mt-3" />
            <div className="space-y-4 p-8 h-64 bg-navy-800 rounded-2xl border border-navy-600">
              <div className="h-12 bg-navy-700 rounded mx-auto" />
              <div className="h-12 w-3/4 bg-navy-700 rounded mx-auto" />
              <div className="h-10 bg-navy-700 rounded-full mt-4" />
            </div>
          </div>
        </section>
      }
    >
      <NewsletterContent />
    </ErrorBoundary>
  );
}
