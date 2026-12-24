"use client";

import { useState } from "react";
import { XIcon } from "@/app/components/BrandIcons";
import { DrawnCheck } from "@/app/components/DrawnCheck";
import { OfficeMap } from "@/app/components/OfficeMap";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Phone, Instagram, Facebook, Linkedin, Send, ChevronDown, ArrowRight, MapPin } from "lucide-react";

const contactDetails = [
  { icon: Phone, label: "Phone", value: "+250 791 507 709", href: "tel:+250791507709" },
  { icon: Instagram, label: "Instagram", value: "@cpsar_rwanda", href: "https://instagram.com/cpsar_rwanda" },
  { icon: XIcon, label: "X", value: "@cpsarwanda", href: "https://x.com/cpsarwanda" },
];

const socials = [
  { icon: XIcon, href: "https://x.com/cpsarwanda", label: "X" },
  { icon: Instagram, href: "https://instagram.com/cpsar_rwanda", label: "Instagram" },
  { icon: Facebook, href: "https://www.facebook.com/cpsarwanda", label: "Facebook" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/cpsarwanda", label: "LinkedIn" },
];

const faqs = [
  {
    q: "How can I learn about joining CPSAR?",
    a: "Contact CPSAR to confirm current eligibility, membership fees, and the application process. Visit the Membership page for an overview and the latest contact options.",
  },
  {
    q: "Where can I find CPSAR programmes?",
    a: "Visit the Programmes page to explore published programme information. You can also contact CPSAR if you have a question about a specific activity.",
  },
  {
    q: "Where can I find upcoming events?",
    a: "The Events page lists published upcoming and past activities. Check the event details there for current information.",
  },
  {
    q: "Where can I find reports and other documents?",
    a: "Browse the Resources library for documents published by CPSAR. Contact the team if you cannot find a resource you need.",
  },
];

const subjects = [
  "General Enquiry",
  "Membership",
  "Programmes & Events",
  "Research Collaboration",
  "Partnerships & Sponsorship",
  "Media & Press",
  "Other",
];

type FormState = { name: string; email: string; subject: string; message: string };

function FormField({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-[#14365F]"
       >
        {label}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  );
}

export function Contact({ initialSubject = subjects[0] }: { initialSubject?: string }) {
  const reduceMotion = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: initialSubject, message: "" });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = (): boolean => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "A valid email is required.";
    if (!form.message.trim() || form.message.trim().length < 10) e.message = "Please write at least 10 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");
    try {
      const data = new FormData(e.currentTarget);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website: data.get("website") }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your message.");
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Unable to send your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = "min-h-12 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#24578E] focus:outline-none focus:ring-2 focus:ring-[#24578E]/20";
  const errorInputClass = "border-red-300 focus:border-red-400";

  return (
    <main className="overflow-x-clip text-slate-900 [--cpsar-navy:#14365F] [--cpsar-blue:#5BC0DE]">

      <PublicPageHeader
        title="Contact CPSAR"
        description="Ask about membership, programmes, research or working together."
        imageSrc="/images/cpsar-outdoor-discussion.jpg"
        imageAlt="CPSAR members talking outdoors"
      />

      <div className="bg-[#edf6fa]">

        {/* Contact details strip */}
        <div className="bg-[#edf6fa] pt-[var(--cpsar-space-stack)]">
          <div className="cpsar-container">
            <div className="grid gap-3 md:grid-cols-3">
              {contactDetails.map((c, i) => (
                <motion.a
                  key={i}
                  href={c.href}
                  target={c.href.startsWith("https://") ? "_blank" : undefined}
                  rel={c.href.startsWith("https://") ? "noreferrer" : undefined}
                  transition={{ delay: reduceMotion ? 0 : i * 0.07, duration: reduceMotion ? 0 : 0.35 }}
                  className="group flex min-h-20 items-center gap-3 rounded-2xl border border-[#c7dce9] bg-white p-4 lg:gap-4 lg:px-5 transition-colors duration-200 hover:border-[#5BC0DE] hover:bg-[#f8fcfe] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14365F]"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#eaf4f9] transition-colors group-hover:bg-[#d9f2fa]">
                    <c.icon aria-hidden="true" className="size-5 text-[#14365F]" />
                  </div>
                  <div>
                    <div className="mb-1 text-sm font-semibold text-slate-600"
                     >
                      {c.label}
                    </div>
                    <div className="whitespace-nowrap text-[0.9375rem] font-semibold text-[#14365F] transition-colors group-hover:text-[#24578E]"
                     >
                      {c.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Form + Map */}
        <div className="cpsar-container cpsar-page-header-space">
          <div className="grid items-start gap-[var(--cpsar-space-split)] lg:grid-cols-[1.08fr_.92fr]">

            {/* Left: Form */}
            <motion.div transition={{ duration: reduceMotion ? 0 : 0.45 }} className="rounded-2xl border border-[#d7e8f0] bg-white cpsar-pad shadow-sm shadow-[#14365F]/5">
              <h2 className="cpsar-type-section mb-2 font-bold text-[#14365F] "
                style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>
                Send a message
              </h2>
              <p className="mb-6 leading-7 text-slate-600">Use the form below and the CPSAR team will follow up with you.</p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    role="status"
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: reduceMotion ? 0 : 0.25 }}
                    className="rounded-2xl border border-[#5BC0DE]/40 bg-[#edf8fc] p-8 text-center sm:p-10"
                  >
                    <DrawnCheck className="mx-auto mb-5 size-14 text-[#24578E]" />
                    <h3 className="cpsar-type-card mb-2 font-bold text-[#14365F]"
                     >
                      Message received!
                    </h3>
                    <p className="mb-6 text-base leading-7 text-slate-600">
                      Thank you, {form.name.split(" ")[0]}. Your message has been sent. CPSAR will follow up at {form.email}.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: subjects[0], message: "" }); }}
                      className="rounded-sm text-sm font-semibold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F]"
                     
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                    <motion.form key="form" onSubmit={handleSubmit} noValidate id="contact-form" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.3 }} className="space-y-5">
                    <div className="absolute h-px w-px overflow-hidden" aria-hidden="true">
                      <label htmlFor="contact-website">Leave this field empty</label>
                      <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <FormField id="contact-name" label="Full name" error={errors.name}>
                        <input
                          id="contact-name"
                          name="name"
                          autoComplete="name"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                          placeholder="Jean Baptiste Nkurunziza"
                          maxLength={120}
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className={`${inputClass} ${errors.name ? errorInputClass : ""}`}
                        />
                      </FormField>
                      <FormField id="contact-email" label="Email address" error={errors.email}>
                        <input
                          id="contact-email"
                          name="email"
                          autoComplete="email"
                          type="email"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "contact-email-error" : undefined}
                          placeholder="jean@example.com"
                          maxLength={254}
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className={`${inputClass} ${errors.email ? errorInputClass : ""}`}
                        />
                      </FormField>
                    </div>

                    <FormField id="contact-subject" label="Subject">
                      <select
                        id="contact-subject"
                        name="subject"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className={`${inputClass} cursor-pointer`}
                      >
                        {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </FormField>

                    <FormField id="contact-message" label="Message" error={errors.message}>
                      <textarea
                        id="contact-message"
                        name="message"
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "contact-message-error" : "contact-message-count"}
                        rows={6}
                        placeholder="Tell us how we can help..."
                        value={form.message}
                        maxLength={500}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className={`${inputClass} resize-none ${errors.message ? errorInputClass : ""}`}
                      />
                      <div className="flex justify-between mt-1">
                        
                        <span id="contact-message-count" className="ml-auto text-xs text-slate-500">{form.message.length}/500</span>
                      </div>
                    </FormField>

                    {submitError && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">{submitError}</p>}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#14365F] py-3.5 text-base font-bold text-white transition-colors hover:bg-[#173a60] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E] disabled:cursor-wait disabled:opacity-70"
                     
                    >
                      {isSubmitting ? "Sending…" : "Send message"}
                      <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Right: Map + Social */}
            <motion.div transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.08 }}>
              <h2 className="cpsar-type-section mb-2 font-bold text-[#14365F] "
                style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>
                Connect with CPSAR
              </h2>
              <p className="mb-6 max-w-lg leading-7 text-slate-600">Choose an official social channel to keep up with CPSAR and get in touch with the team.</p>

              {/* Social links */}
              <div className="rounded-2xl border border-[#d7e8f0] bg-white p-5 shadow-sm shadow-[#14365F]/5 sm:p-7">
                <p className="mb-4 text-sm font-semibold text-slate-600"
                 >Follow CPSAR</p>
                <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
                  {socials.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-12 min-w-0 items-center gap-2 rounded-xl border border-[#d7e8f0] bg-[#f7fbfd] px-3 text-sm font-semibold text-[#14365F] transition duration-200 hover:-translate-y-0.5 hover:border-[#5BC0DE] hover:bg-[#edf8fc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14365F] sm:gap-3 sm:px-4"
                    >
                      <Icon aria-hidden="true" className="size-4 text-[#24578E]" />
                      {label}
                    </a>
                  ))}
                </div>
              </div>

              <section aria-labelledby="contact-map-title" className="mt-5 overflow-hidden rounded-2xl border border-[#d7e8f0] bg-white shadow-sm shadow-[#14365F]/5">
                <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="flex items-start gap-3">
                    <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f9] text-[#14365F]"><MapPin className="size-5" /></span>
                    <div>
                      <p className="text-sm font-semibold text-[#24578E]">CPSAR office</p>
                      <h3 id="contact-map-title" className="cpsar-type-card mt-1 font-bold text-[#14365F]">University of Rwanda, Huye Campus</h3>
                      <p className="mt-1 text-xs leading-5 text-slate-600">RN1, Butare, Rwanda</p>
                    </div>
                  </div>
                  <a href="https://www.google.com/maps/dir/?api=1&destination=University%20of%20Rwanda%20Huye%20Campus%2C%20RN1%2C%20Butare%2C%20Rwanda" target="_blank" rel="noreferrer" className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14365F] sm:self-center">
                    Get directions <ArrowRight aria-hidden="true" className="size-4" />
                  </a>
                </div>
                <OfficeMap />
              </section>
            </motion.div>
          </div>
        </div>

        {/* FAQ */}
        <section className="border-t border-[#d7e8f0] bg-white cpsar-section-space">
          <div className="cpsar-container">
          <div className="mx-auto max-w-4xl">
          <motion.div transition={{ duration: reduceMotion ? 0 : 0.35 }} className="mb-8 sm:mb-10">
              <h2 className="cpsar-type-section font-bold text-[#14365F]"
                style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>
                Frequently asked questions
              </h2>
            </motion.div>

            <div className="divide-y divide-[#d7e8f0] overflow-hidden rounded-2xl border border-[#d7e8f0] bg-[#f7fbfd] px-5 sm:px-7">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  transition={{ delay: reduceMotion ? 0 : i * 0.05, duration: reduceMotion ? 0 : 0.3 }}
                >
                  <button
                    className="group flex min-h-14 w-full items-start justify-between gap-6 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                    aria-controls={`contact-faq-answer-${i}`}
                  >
                    <span
                      className={`text-base font-semibold leading-snug transition-colors ${openFaq === i ? "text-[#24578E]" : "text-[#14365F] group-hover:text-[#24578E]"}`}
                     
                    >
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 flex-shrink-0 mt-0.5 transition-all duration-200 ${openFaq === i ? "rotate-180 text-[#24578E]" : "text-slate-400"}`}
                    />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        id={`contact-faq-answer-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-8 leading-7 text-slate-600">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="cpsar-page-header-space bg-[#14365F] text-white">
          <div className="cpsar-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="cpsar-type-card mb-1 font-bold"
                style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.01em" }}>
                Ready to take part in CPSAR?
              </p>
              <p className="leading-7 text-blue-100">Explore membership and find the latest steps for getting involved.</p>
            </div>
            <a
              href="/membership"
              className="cpsar-btn cpsar-btn-accent shrink-0 self-start md:self-auto"
             
            >
              Join CPSAR <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
