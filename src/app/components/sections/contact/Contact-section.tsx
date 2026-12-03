"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Mail, Camera, Send, CheckCircle2 } from "lucide-react";
import { createContactMessage } from "@/data/contact-messages";

export default function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [submissionError, setSubmissionError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    consent: false,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const name = form.name.trim();
    const message = form.message.trim();
    if (!name || !message) {
      setSubmissionMessage("");
      setSubmissionError("Enter your name and a message before submitting.");
      return;
    }

    try {
      createContactMessage({
        name,
        email: form.email.trim().toLowerCase(),
        subject: form.subject,
        message,
      });
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
        consent: false,
      });
      setSubmissionError("");
      setSubmissionMessage(
        "Message saved. The admin can now view it in the dashboard. No email was sent.",
      );
    } catch (error) {
      setSubmissionMessage("");
      setSubmissionError(
        error instanceof Error
          ? error.message
          : "We could not save your message. Please try again.",
      );
    }
  };

  const animation = {
    initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: false, amount: 0.2 },
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#102B69] px-6 py-24 sm:px-10 lg:px-16">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#2563EB]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#F5C542]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Main Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">
          {/* LEFT SIDE */}
          <motion.div {...animation} className="pt-4 lg:pt-10">
            <h1 className="mt-8 max-w-xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              We&apos;re ready to{" "}
              <span className="text-[#F5C542]">assist!</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-blue-100/75">
              Taking the first step toward your dream career can be challenging.
              Whether you need career guidance, CV reviews, or professional
              preparation, we&apos;re here to help. Let&apos;s build your future
              together.
            </p>

            {/* Contact Information */}
            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <Mail size={21} className="text-[#F5C542]" />
                </div>

                <div>
                  <h3 className="font-bold text-white">Email Us</h3>
                  <a
                    href="mailto:firststepjourney12@gmail.com"
                    className="mt-1 block text-sm text-blue-200 transition-colors hover:text-[#F5C542]">
                    firststepjourney12@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <Camera size={21} className="text-[#F5C542]" />
                </div>

                <div>
                  <h3 className="font-bold text-white">Follow Our Journey</h3>
                  <a
                    href="https://www.instagram.com/firststep_journey/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm text-blue-200 transition-colors hover:text-[#F5C542]">
                    @firststep_journey
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Note */}
            <div className="mt-12 border-l-2 border-[#F5C542] pl-5">
              <p className="text-sm italic leading-7 text-blue-100/70">
                &quot;Every great career begins with a single step.&quot;
              </p>
              <p className="mt-2 text-xs font-bold tracking-widest text-[#F5C542]">
                #FIRSTSTEPMATTERS
              </p>
            </div>
          </motion.div>

          {/* RIGHT SIDE - FORM */}
          <motion.div
            {...animation}
            transition={{
              ...animation.transition,
              delay: shouldReduceMotion ? 0 : 0.2,
            }}
            className="rounded-3xl border border-white/10 bg-[#0B214F]/80 p-6 shadow-2xl shadow-black/10 backdrop-blur-xl sm:p-9">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white">
                Send us a message
              </h2>
              <p className="mt-2 text-sm text-blue-100/60">
                We&apos;d love to hear from you. Fill out the form below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-white">
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  required
                  maxLength={100}
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-[#102B69] outline-none transition-all placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/20"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-white">
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  required
                  maxLength={254}
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-[#102B69] outline-none transition-all placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/20"
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-white">
                  Subject
                </label>

                <select
                  id="subject"
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-[#102B69] outline-none transition-all focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/20">
                  <option value="" disabled>
                    Select a subject
                  </option>
                  <option value="Career Mentoring">Career Mentoring</option>
                  <option value="CV & LinkedIn Review">
                    CV & LinkedIn Review
                  </option>
                  <option value="Interest & Talent Test">
                    Interest & Talent Test
                  </option>
                  <option value="Career Preparation">Career Preparation</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Partnership">Partnership</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-white">
                  Your Message
                </label>

                <textarea
                  id="message"
                  required
                  rows={5}
                  maxLength={2000}
                  placeholder="Tell us how we can help you..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-[#102B69] outline-none transition-all placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/20"
                />
              </div>

              {/* Privacy Consent */}
              <div className="flex items-start gap-3">
                <input
                  id="consent"
                  type="checkbox"
                  required
                  checked={form.consent}
                  onChange={(e) =>
                    setForm({ ...form, consent: e.target.checked })
                  }
                  className="mt-1 h-4 w-4 shrink-0 accent-[#F5C542]"
                />

                <label
                  htmlFor="consent"
                  className="text-xs leading-6 text-blue-100/70">
                  I agree to share this information with the admin to respond
                  to my inquiry. This demo stores messages in this browser.
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#F5C542] px-6 py-4 text-sm font-bold text-[#102B69] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-black/10">
                Send Message
                <Send
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              {submissionError && (
                <p
                  aria-live="assertive"
                  className="rounded-xl bg-red-500/15 px-4 py-3 text-sm text-red-100">
                  {submissionError}
                </p>
              )}
              {submissionMessage && (
                <p
                  aria-live="polite"
                  className="flex items-start gap-2 rounded-xl bg-emerald-500/15 px-4 py-3 text-sm leading-6 text-emerald-100">
                  <CheckCircle2 className="mt-0.5 shrink-0" size={18} />
                  {submissionMessage}
                </p>
              )}

              <p className="text-center text-xs text-blue-100/60">
                Messages are saved locally and visible on the admin dashboard.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
