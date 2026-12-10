import type { Metadata } from "next";
import { ContactHero } from "@/components/sections/contact/contact-hero";
import { ContactForm } from "@/components/sections/contact/contact-form";
import { ContactMap } from "@/components/sections/contact/contact-map";
import { ContactCTA } from "@/components/sections/contact/contact-cta";

export const metadata: Metadata = {
  title: "Contact Us — Tarannum Saeed Foundation",
  description:
    "Reach Tarannum Saeed Foundation in Bahadurabad, Karachi via phone, WhatsApp, email, or direct message to donate, volunteer, schedule a visit, or apply for help.",
};

export default function Contact() {
  return (
    <div className="flex flex-col">
      {/* 1. Full-Bleed Contact Hero + Overlapping 4-Channel Quick Strip */}
      <ContactHero />

      {/* 2. Split Interactive Contact Form (with Topic Chips) + Quick Answers FAQ */}
      <ContactForm />

      {/* 3. Bahadurabad Karachi Live Google Map & Donor Visit Guide */}
      <ContactMap />

      {/* 4. Rounded Institutional Conversion CTA */}
      <ContactCTA />
    </div>
  );
}
