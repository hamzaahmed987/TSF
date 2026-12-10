"use client";

import { ErrorBoundary } from "@/components/ui/error-boundary";
import { Phone, Mail, MapPin, Send, Clock } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { cn } from "@/lib/utils";

function ContactInfoContent() {
  const contactItems = [
    {
      icon: Phone,
      title: "Phone",
      value: CONTACT.phone,
      href: `tel:${CONTACT.phoneRaw}`,
      description: "Call us during office hours",
    },
    {
      icon: Send,
      title: "WhatsApp",
      value: CONTACT.whatsapp,
      href: `https://wa.me/${CONTACT.whatsapp.replace("+", "")}`,
      description: "Message us on WhatsApp",
    },
    {
      icon: Mail,
      title: "Email",
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
      description: "Email us anytime",
    },
    {
      icon: MapPin,
      title: "Address",
      value: CONTACT.address.full,
      href: CONTACT.mapUrl,
      description: "Visit our office",
    },
    {
      icon: Clock,
      title: "Office Hours",
      value: CONTACT.officeHours,
      href: "#",
      description: "Mon–Sat, closed Sundays",
    },
  ];

  return (
    <section className="relative bg-white overflow-hidden" aria-labelledby="contact-info-heading">
      {/* Decorative elements */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-navy-100/30 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "3s" }} />
      </div>

      <div className="relative z-10 container-trust mx-auto px-4 py-12 lg:py-20 xl:py-24">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16 animate-fade-in">
          <span className="badge-trust-inverse inline-block px-5 py-2 text-sm font-bold">
            Contact Information
          </span>
          <h2 id="contact-info-heading" className="heading-2 text-navy-900 font-black tracking-tight mb-4">
            Reach Us Any Way You Like
          </h2>
          <p className="body-lg text-navy-600 max-w-2xl mx-auto">
            Whether you want to donate, volunteer, apply for help, or just ask
            a question — we're here to listen.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {contactItems.map((item, index) => (
            <article
              key={item.title}
              className={cn(
                "p-6 lg:p-8 rounded-2xl border border-navy-200 bg-white flex flex-col items-start text-left transition-all hover:border-sky-500/50 hover:shadow-navy-lg",
                "animate-slide-up",
                { style: { animationDelay: `${index * 150}ms` } }
              )}
            >
              <div className="w-12 h-12 rounded-xl bg-sky-500/20 flex items-center justify-center mb-6 border border-sky-500/30">
                <item.icon className="w-7 h-7 text-sky-500" aria-hidden="true" />
              </div>
              <h3 className="heading-4 text-navy-900 font-bold mb-2">
                {item.title}
              </h3>
              <a
                href={item.href}
                className="block text-sm text-navy-500 font-mono hover:text-sky-500 transition-colors"
              >
                {item.value}
              </a>
              <p className="text-xs text-navy-500/70 mt-2">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactInfo() {
  return (
    <ErrorBoundary
      fallback={
        <section className="py-12 lg:py-16 bg-white" role="region" aria-label="Contact info section">
          <div className="container-trust mx-auto px-4 text-center animate-pulse space-y-6">
            <div className="h-6 w-48 bg-navy-200 rounded mx-auto" />
            <div className="h-12 w-full bg-navy-200 rounded" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="space-y-4 p-6 h-64 bg-navy-50 rounded-2xl border border-navy-200">
                  <div className="h-16 w-16 bg-navy-200 rounded-xl mx-auto" />
                  <div className="h-5 w-3/4 bg-navy-200 rounded mx-auto" />
                  <div className="h-4 w-full bg-navy-200 rounded mx-auto" />
                  <div className="h-10 bg-navy-200 rounded-full mt-4" />
                </div>
              ))}
            </div>
          </div>
        </section>
      }
    >
      <ContactInfoContent />
    </ErrorBoundary>
  );
}
