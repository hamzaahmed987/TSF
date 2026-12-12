"use client";

import * as React from "react";
import { Mail, Phone, MapPin, MessageCircle, Clock, CheckCircle2, ShieldAlert } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { Reveal } from "@/components/ui/reveal";
import { useToast } from "@/components/ui/toast";
import { api, getErrorMessage } from "@/lib/api";

function TransparencyContactContent() {
  const toast = useToast();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [ticketId, setTicketId] = React.useState<string | null>(null);

  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, "")}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      toast.error("Details Required", "Please provide a subject and description of your concern.");
      return;
    }

    const lower = `${subject} ${message}`.toLowerCase();
    const category =
      lower.includes("track") || lower.includes("receipt") || lower.includes("tsf-")
        ? "donation_tracking"
        : lower.includes("conduct") || lower.includes("staff") || lower.includes("field")
        ? "field_conduct"
        : lower.includes("fair") || lower.includes("beneficiar")
        ? "beneficiary_fairness"
        : "financial_query";

    const trimmedName = name.trim();
    const trimmedContact = email.trim();
    const isAnonymous = !trimmedName && !trimmedContact;

    setIsSubmitting(true);
    try {
      const result = await api.submitConcern({
        isAnonymous,
        reporterName: trimmedName || undefined,
        reporterContact: trimmedContact || undefined,
        category,
        details: `[${subject.trim()}] ${message.trim()}`,
      });
      setTicketId(result.id);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      toast.success("Concern Logged", `Live Reference ${result.id} saved to TSF governance desk.`);
    } catch (error) {
      toast.error("Could Not Log Concern", getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="relative bg-trust-ribbon py-16 lg:py-20 text-white overflow-hidden"
      aria-labelledby="transparency-contact-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-sky-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="relative z-10 max-w-[1140px] mx-auto px-4">
        <Reveal variant="fade-up" className="text-center mb-10 lg:mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 border border-sky-300/30 font-display text-xs font-semibold uppercase tracking-[0.15em] text-sky-200 mb-3">
            <ShieldAlert className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
            Accountability &amp; Feedback Desk
          </span>
          <h2
            id="transparency-contact-heading"
            className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight mb-3"
          >
            Have a Question or Concern? Tell Us Directly.
          </h2>
          <p className="text-sm sm:text-base text-sky-100/85 max-w-2xl mx-auto">
            You can report any concern — anonymously or by name — regarding fund
            usage, donation receipts, or field conduct. Every inquiry is
            reviewed directly by the Board of Trustees.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left: Interactive Concern Form (8 cols) */}
          <Reveal variant="fade-left" className="lg:col-span-8">
            <div className="p-6 sm:p-8 rounded-2xl bg-white text-navy-900 shadow-2xl">
              <h3 className="font-display text-lg sm:text-xl font-bold text-navy-900 mb-5">
                Submit a Verification Query or Concern
              </h3>

              {ticketId && (
                <div className="mb-6 p-4 rounded-xl bg-sky-50 border border-sky-200 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-display font-bold text-navy-900">
                      Thank you — your report has been logged ({ticketId}).
                    </p>
                    <p className="text-gray-600 text-xs mt-0.5">
                      Our accountability desk reviews all submissions within 48 hours.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="concern-name" className="block label-trust mb-1.5">
                      Your Name (Optional)
                    </label>
                    <input
                      id="concern-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Leave blank to stay anonymous"
                      className="w-full h-11 px-3.5 rounded-md border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="concern-email" className="block label-trust mb-1.5">
                      Email or Phone (Optional)
                    </label>
                    <input
                      id="concern-email"
                      type="text"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="If you would like a reply"
                      className="w-full h-11 px-3.5 rounded-md border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="concern-subject" className="block label-trust mb-1.5">
                    Subject <span className="text-sky-600">*</span>
                  </label>
                  <input
                    id="concern-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Receipt verification, Donation ID inquiry, or field feedback"
                    className="w-full h-11 px-3.5 rounded-md border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <div>
                  <label htmlFor="concern-message" className="block label-trust mb-1.5">
                    Details <span className="text-sky-600">*</span>
                  </label>
                  <textarea
                    id="concern-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Include Donation ID or relevant details if applicable..."
                    className="w-full p-3.5 rounded-md border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-navy-900 hover:bg-sky-600 text-white font-display font-semibold text-sm shadow-sm transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? "Submitting..." : "Submit to Accountability Desk"}
                </button>
              </form>
            </div>
          </Reveal>

          {/* Right: Direct Governance Contact Info (4 cols) */}
          <Reveal variant="fade-right" delay={100} className="lg:col-span-4 space-y-5">
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 space-y-4">
              <h3 className="font-display text-lg font-bold text-white">
                Direct Governance Desk
              </h3>

              <a
                href={`tel:${CONTACT.phoneRaw}`}
                className="flex items-start gap-3 text-sm text-sky-100 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-sky-300 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] font-display font-semibold uppercase tracking-wider text-sky-300">
                    Helpline
                  </span>
                  <span className="font-mono font-bold">{CONTACT.phone}</span>
                </div>
              </a>

              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-start gap-3 text-sm text-sky-100 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-sky-300 shrink-0 mt-1" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block text-[11px] font-display font-semibold uppercase tracking-wider text-sky-300">
                    Email
                  </span>
                  <span className="break-all">{CONTACT.email}</span>
                </div>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm text-sky-100 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-sky-300 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] font-display font-semibold uppercase tracking-wider text-sky-300">
                    WhatsApp
                  </span>
                  <span className="font-mono">{CONTACT.whatsapp}</span>
                </div>
              </a>

              <div className="flex items-start gap-3 text-sm text-sky-100">
                <MapPin className="w-4 h-4 text-sky-300 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] font-display font-semibold uppercase tracking-wider text-sky-300">
                    Head Office
                  </span>
                  <span>{CONTACT.address.full}</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-sky-300" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-white">
                  Donor Visit Hours
                </h3>
              </div>
              <p className="text-sm text-sky-100 font-medium">{CONTACT.officeHours}</p>
              <p className="text-xs text-sky-200/75 mt-1.5">
                Donors are welcome to inspect kitchens, ration packing, or
                training centers by appointment.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function TransparencyContact() {
  return (
    <ErrorBoundary fallback={null}>
      <TransparencyContactContent />
    </ErrorBoundary>
  );
}
