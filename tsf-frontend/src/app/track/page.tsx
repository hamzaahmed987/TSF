import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyMobileBar } from "@/components/layout/sticky-mobile-bar";
import { TrackPortal } from "@/components/sections/track/track-portal";

export const metadata: Metadata = {
  title: "Track Your Donation | Tarannum Saeed Foundation",
  description:
    "Enter your TSF Donation ID (TSF-YYYYMMDD-XXXX) to verify separate ledger allocation, distribution milestones, and sanitized field proof.",
};

export default function TrackPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main id="main-content" className="flex-1">
        <TrackPortal />
      </main>
      <Footer />
      <StickyMobileBar />
    </div>
  );
}
