"use client";

import * as React from "react";
import { CheckCircle2, Send, ChevronDown, HelpCircle, MessageSquare } from "lucide-react";
import { FAQS } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { useToast } from "@/components/ui/toast";
import { api, getErrorMessage, type LiveContactPayload } from "@/lib/api";
import { cn } from "@/lib/utils";

const TOPIC_TO_SUBJECT: Record<string, LiveContactPayload["subject"]> = {
  "Donation & Receipt": "donations",
  "Sponsor a Family": "programmes",
  "Apply for Help": "apply",
  Volunteer: "volunteer",
  "Schedule a Visit": "general",
  "General Inquiry": "general",
};

const TOPIC_OPTIONS = [
  "Donation & Receipt",
  "Sponsor a Family",
  "Apply for Help",
  "Volunteer",
  "Schedule a Visit",
  "General Inquiry",
] as const;

function ContactFormContent() {
  const toast = useToast();
  const [topic, setTopic] = React.useState<string>(TOPIC_OPTIONS[0]);
  const [formData, setFormData] = React.useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [referenceId, setReferenceId] = React.useState<string | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = React.useState<number | null>(0);
  const [faqs, setFaqs] = React.useState<Array<{ question: string; answer: string }>>([...FAQS]);

  React.useEffect(() => {
    let active = true;
    api
      .getFAQs()
      .then((liveFaqs) => {
        if (active && Array.isArray(liveFaqs) && liveFaqs.length > 0) {
          setFaqs(liveFaqs.map((f) => ({ question: f.question, answer: f.answer })));
        }
      })
      .catch(() => {
        // Keep static FAQs if backend is offline
      });
    return () => {
      active = false;
    };
  }, []);

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) {
      toast.error("Required Fields", "Please enter your name and message.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await api.submitContact({
        name: formData.name.trim(),
        phone: formData.phone.trim() || undefined,
        email: formData.email.trim() || undefined,
        subject: TOPIC_TO_SUBJECT[topic] ?? "general",
        message: formData.message.trim(),
      });
      setReferenceId(result.id);
      setFormData({ name: "", phone: "", email: "", message: "" });
      toast.success("Message Saved", `Reference ${result.id} — our team replies within 24 hours.`);
    } catch (error) {
      toast.error("Could Not Send Message", getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="bg-white py-12 lg:py-16"
      aria-labelledby="contact-form-heading"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <SectionRibbon
          id="contact-form-heading"
          prefix="Send a"
          emphasis="Direct Message"
          subtitle="Pick a topic and message our Karachi team — or browse quick answers to common donor and beneficiary questions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Contact Form (7 cols) */}
          <Reveal variant="fade-left" className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-10 h-10 rounded-xl bg-navy-900 text-sky-300 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-navy-900">
                    Write to Tarannum Saeed Foundation
                  </h3>
                  <p className="text-xs text-gray-500">
                    Average response time: under 24 hours (Mon–Sat)
                  </p>
                </div>
              </div>

              {referenceId && (
                <div className="mb-6 p-4 rounded-xl bg-sky-50 border border-sky-200 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-display font-bold text-navy-900">
                      Message Received ({referenceId})
                    </p>
                    <p className="text-xs text-gray-600 mt-0.5">
                      Thank you for reaching out about <strong>{topic}</strong>. Our
                      Karachi desk will contact you shortly.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Topic Selector Chips */}
                <div>
                  <span className="block label-trust mb-2">How can we help?</span>
                  <div className="flex flex-wrap gap-2">
                    {TOPIC_OPTIONS.map((opt) => {
                      const active = topic === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setTopic(opt)}
                          className={cn(
                            "px-3.5 py-1.5 rounded-full font-display text-xs font-semibold border transition-all cursor-pointer",
                            active
                              ? "bg-navy-900 text-white border-navy-900 shadow-xs"
                              : "bg-surface text-navy-800 border-gray-200 hover:border-sky-400 hover:bg-sky-50"
                          )}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Fields */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block label-trust mb-1.5">
                      Full Name <span className="text-sky-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Amir Hassan"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className="w-full h-11 px-3.5 rounded-md border border-gray-300 bg-white text-sm text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block label-trust mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+92 300 1234567"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="w-full h-11 px-3.5 rounded-md border border-gray-300 bg-white text-sm text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="block label-trust mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="w-full h-11 px-3.5 rounded-md border border-gray-300 bg-white text-sm text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block label-trust mb-1.5">
                    Your Message <span className="text-sky-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell us how we can assist you..."
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className="w-full p-3.5 rounded-md border border-gray-300 bg-white text-sm text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-[6px] bg-navy-900 hover:bg-sky-600 text-white font-display font-bold text-sm sm:text-base shadow-sm transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {isSubmitting ? "Sending Message..." : "Send Message"}
                </button>
              </form>
            </div>
          </Reveal>

          {/* Right: Interactive Quick Answers FAQ Accordion (5 cols) */}
          <Reveal variant="fade-right" delay={100} className="lg:col-span-5">
            <div className="p-6 sm:p-7 rounded-2xl bg-surface border border-gray-200">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-10 h-10 rounded-xl bg-sky-100 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-navy-900">
                    Quick Answers
                  </h3>
                  <p className="text-xs text-gray-500">
                    Common questions from donors &amp; families
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-xl bg-white border border-gray-200 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-sky-50/50 transition-colors"
                      >
                        <span className="font-display text-xs sm:text-[13.5px] font-bold text-navy-900 leading-snug">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 text-sky-600 shrink-0 transition-transform duration-200",
                            isOpen && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 pt-1 text-xs sm:text-[13px] text-gray-600 leading-relaxed border-t border-gray-100 animate-fade-in">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ContactForm() {
  return (
    <ErrorBoundary fallback={null}>
      <ContactFormContent />
    </ErrorBoundary>
  );
}
