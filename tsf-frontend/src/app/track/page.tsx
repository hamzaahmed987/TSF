import type { Metadata } from "next";
import { TrackPortal } from "@/components/sections/track/track-portal";

export const metadata: Metadata = {
  title: "Track Your Donation",
  description:
    "Enter your TSF Donation ID (TSF-YYYYMMDD-XXXX) to verify separate ledger allocation, distribution milestones, and sanitized field proof.",
};

export default function TrackPage() {
  return <TrackPortal />;
}
