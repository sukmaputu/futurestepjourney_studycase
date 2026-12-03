"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Clock3,
  Monitor,
  Quote,
  Sparkles,
  X,
} from "lucide-react";

import {
  services,
  categories,
  formatServicePrice,
  type Service,
} from "@/data/services";
const BookingDialog = dynamic(() => import("./Booking-dialog"), {
  loading: () => (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="status">
      <p className="rounded-xl bg-white px-5 py-4 text-sm font-semibold text-[#102B69]">
        Loading booking form...
      </p>
    </div>
  ),
});

const TYPING_TEXT = "Your Future.";

export default function ServicesContent() {
  const [activeCategory, setActiveCategory] = useState<string>("All Services");
  const [detailService, setDetailService] = useState<Service | null>(null);
  const [bookingService, setBookingService] = useState<Service | null>(null);

  const shouldReduceMotion = useReducedMotion();

  const filteredServices = services.filter((service) => {
    return (
      activeCategory === "All Services" || service.category === activeCategory
    );
  });

  useEffect(() => {
    if (!detailService) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDetailService(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [detailService]);

  const [typedText, setTypedText] = useState("");

  // Jika reduced motion aktif, tampilkan teks penuh tanpa state/effect
  const displayText = shouldReduceMotion ? TYPING_TEXT : typedText;

  useEffect(() => {
    if (shouldReduceMotion) return;

    let index = 0;
    let isDeleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const typingSpeed = 5000 / TYPING_TEXT.length;
    const deletingSpeed = 80;
    const pauseAfterTyping = 2000;
    const pauseAfterDeleting = 600;

    const tick = () => {
      if (!isDeleting) {
        index++;
        setTypedText(TYPING_TEXT.slice(0, index));

        if (index >= TYPING_TEXT.length) {
          isDeleting = true;
          timeout = setTimeout(tick, pauseAfterTyping);
          return;
        }
        timeout = setTimeout(tick, typingSpeed);
      } else {
        index--;
        setTypedText(TYPING_TEXT.slice(0, index));

        if (index <= 0) {
          isDeleting = false;
          timeout = setTimeout(tick, pauseAfterDeleting);
          return;
        }
        timeout = setTimeout(tick, deletingSpeed);
      }
    };

    timeout = setTimeout(tick, typingSpeed);

    return () => clearTimeout(timeout);
  }, [shouldReduceMotion]);

  return (
    <main className="min-h-screen bg-white">
      {/* HEADER */}

      <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-[#F8FAFC] px-6 pb-16 pt-24 sm:pb-20 sm:pt-32">
        {/* Background Image */}
        <Image
          alt=""
          className="absolute inset-0 -z-20 object-cover object-center opacity-70"
          fill
          loading="eager"
          sizes="100vw"
          src="/banner.jpg"
        />

        {/* Black Overlay */}
        <div className="absolute inset-0 -z-10 bg-black/50" />

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-7xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
            <Sparkles size={14} className="text-[#F5C542]" />
            <span className="text-xs font-bold uppercase tracking-widest text-white">
              Explore Our Services
            </span>
          </div>

          <div className="grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Invest in Yourself.
                <br />
                <span className="text-[#F5C542]">
                  Build {displayText}
                  <span className="ml-0.5 inline-block animate-pulse text-white">
                    |
                  </span>
                </span>
              </h1>
            </div>

            <div className="md:pb-2">
              <p className="max-w-lg text-sm leading-8 text-white/80 sm:text-base">
                Discover professional career services designed to help you
                unlock your potential, strengthen your professional profile, and
                take your next step with confidence.
              </p>
            </div>
          </div>

          {/* Small Statistics */}
          <div className="mt-12 flex flex-wrap gap-8 border-t border-white/20 pt-8">
            <div>
              <p className="text-2xl font-extrabold text-white">04</p>
              <p className="mt-1 text-xs text-white/70">Service Categories</p>
            </div>

            <div>
              <p className="text-2xl font-extrabold text-white">01:1</p>
              <p className="mt-1 text-xs text-white/70">Personalized Support</p>
            </div>

            <div>
              <p className="text-2xl font-extrabold text-white">100%</p>
              <p className="mt-1 text-xs text-white/70">Career Focused</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SERVICE CATALOG */}
      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="mb-10 text-center">
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#102B69] sm:text-4xl">
              Explore Our Services
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500">
              Find the right support for every stage of your career journey.
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-10 flex gap-2 overflow-x-auto pb-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full px-5 py-3 text-xs font-bold transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-[#102B69] text-white shadow-lg shadow-blue-900/10"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-[#2563EB] hover:text-[#2563EB]"
                }`}>
                {category}
              </button>
            ))}
          </div>

          {/* Service Cards */}
          <motion.div
            layout
            className={
              activeCategory === "All Services"
                ? "services-scrollbar grid auto-cols-[85%] grid-flow-col gap-6 overflow-x-auto overscroll-x-contain pb-5 snap-x snap-mandatory sm:auto-cols-[45%] lg:auto-cols-[32%]"
                : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            }>
            {filteredServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  layout
                  key={service.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{
                    duration: 0.4,
                    delay: shouldReduceMotion ? 0 : index * 0.07,
                  }}
                  whileHover={shouldReduceMotion ? {} : { y: -7 }}
                  className={`group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-[#2563EB]/40 hover:shadow-xl hover:shadow-blue-900/5 ${
                    activeCategory === "All Services" ? "snap-start" : ""
                  }`}>
                  {/* Card Top */}
                  <div className="mb-6 flex items-start justify-between">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                        service.accent === "blue"
                          ? "bg-[#EAF1FF] text-[#2563EB]"
                          : "bg-[#FFF5D6] text-[#102B69]"
                      }`}>
                      <Icon size={27} strokeWidth={1.8} />
                    </div>

                    {service.featured && (
                      <span className="rounded-full bg-[#FFF5D6] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#102B69]">
                        Popular
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#2563EB]">
                    {service.category}
                  </span>

                  <h3 className="mt-3 text-xl font-bold leading-snug text-[#102B69]">
                    {service.title}
                  </h3>

                  <div className="mt-4">
                    <p className="text-xs font-semibold text-slate-500">
                      Service price
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-[#102B69]">
                      {formatServicePrice(service.price)}
                    </p>
                  </div>

                  {/* Information */}
                  <div className="my-6 space-y-3 border-t border-slate-100 pt-5">
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <Clock3 size={16} className="text-[#2563EB]" />
                      {service.duration}
                    </div>

                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <Monitor size={16} className="text-[#2563EB]" />
                      {service.format}
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => setDetailService(service)}
                    type="button"
                    className="flex items-center justify-between rounded-xl bg-[#EAF1FF] px-5 py-4 text-sm font-bold text-[#102B69] transition-all duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                    View Service Details
                    <ArrowUpRight
                      size={19}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </button>
                </motion.article>
              );
            })}
          </motion.div>

          {/* Empty State */}
          {filteredServices.length === 0 && (
            <div className="py-16 text-center">
              <p className="font-semibold text-[#102B69]">No services found.</p>
            </div>
          )}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden px-6 py-20 sm:py-24">
        <Image
          alt=""
          className="absolute inset-0 -z-20 object-cover object-center opacity-70"
          fill
          loading="lazy"
          sizes="100vw"
          src="/banner1.jpg"
        />
        <div className="absolute inset-0 -z-10 bg-[#102B69]/50" />

        <div className="relative mx-auto w-full max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
              How It Works
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/80">
              Getting started with your career journey is simple. Follow these
              five steps.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                step: "01",
                title: "Product Discovery",
                description:
                  "Explore the catalog and choose the service that matches your needs.",
              },
              {
                step: "02",
                title: "Product Detail",
                description:
                  "Review the service description, benefits, and price.",
              },
              {
                step: "03",
                title: "Booking / Checkout",
                description:
                  "Choose a schedule and enter your contact details.",
              },
              {
                step: "04",
                title: "Payment",
                description:
                  "Complete your payment using the available method.",
              },
              {
                step: "05",
                title: "Confirmation",
                description:
                  "Receive your booking confirmation and next steps.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: shouldReduceMotion ? 0 : index * 0.12,
                }}
                className="relative rounded-2xl border border-white/20 bg-white/10 p-6 shadow-lg shadow-black/10 backdrop-blur-md">
                <span className="text-4xl font-extrabold text-[#F5C542]">
                  {item.step}
                </span>

                <h3 className="mt-5 text-lg font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/80">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#F8FAFC] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-[#102B69] sm:text-4xl">
              Stories from Our Participants
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500">
              Hear from those who have taken the leap and transformed their
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                quote:
                  "The mentoring session helped me get clearer about my career direction and the next steps I can take.",
                name: "Budi Septyan",
                role: "Mahasiswa",
                service: "Career Mentoring",
              },
              {
                quote:
                  "The review gave me a fresh perspective on how to present my experience more clearly on my CV and LinkedIn.",
                name: "Sarah Sekar",
                role: "Mahasiswa",
                service: "CV & LinkedIn Review",
              },
              {
                quote:
                  "The assessment helped me reflect on my strengths and explore career paths that may suit me.",
                name: "Agus Hapsah",
                role: "HR",
                service: "Interest & Talent Test",
              },
            ].map((testimonial, index) => (
              <motion.article
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                key={testimonial.service}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <Quote
                  aria-hidden="true"
                  className="text-[#2563EB]"
                  size={28}
                />
                <p className="mt-5 flex-1 text-sm leading-7 text-slate-600">
                  “{testimonial.quote}”
                </p>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold text-[#102B69]">
                    {testimonial.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {testimonial.role}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {testimonial.service}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#102B69] px-6 py-14 text-center sm:px-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Not Sure Where to Start?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100/70">
            Let us help you find the right path. Reach out to our team and take
            your first step toward a brighter future.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F5C542] px-7 py-4 text-sm font-bold text-[#102B69] transition-all hover:-translate-y-1 hover:bg-white">
            Contact Our Team
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      {detailService && (
        <div
          className="fixed inset-0 z-[50] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setDetailService(null);
            }
          }}>
          <section
            aria-labelledby="service-details-title"
            aria-modal="true"
            className="my-auto w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            role="dialog">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
                  {detailService.category}
                </p>
                <h2
                  className="mt-2 text-2xl font-extrabold text-[#102B69]"
                  id="service-details-title">
                  {detailService.title}
                </h2>
              </div>
              <button
                aria-label="Close service details"
                className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                onClick={() => setDetailService(null)}
                type="button">
                <X size={20} />
              </button>
            </div>

            <p className="text-sm leading-7 text-slate-600">
              {detailService.description}
            </p>

            <div className="mt-6">
              <h3 className="text-sm font-bold text-[#102B69]">
                What you&apos;ll get
              </h3>
              <ul className="mt-3 space-y-3">
                {detailService.benefits.map((benefit) => (
                  <li
                    className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                    key={benefit}>
                    <Check
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-[#2563EB]"
                      size={17}
                    />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="my-6 grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
              <p className="text-slate-600">
                <span className="font-semibold text-[#102B69]">Duration: </span>
                {detailService.duration}
              </p>
              <p className="text-slate-600">
                <span className="font-semibold text-[#102B69]">Format: </span>
                {detailService.format}
              </p>
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <button
                className="flex-1 rounded-xl border border-slate-200 px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                onClick={() => setDetailService(null)}
                type="button">
                Back to services
              </button>
              <button
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#102B69]"
                onClick={() => {
                  setBookingService(detailService);
                  setDetailService(null);
                }}
                type="button">
                Book this service
                <ArrowUpRight size={18} />
              </button>
            </div>
          </section>
        </div>
      )}
      {bookingService && (
        <BookingDialog
          onClose={() => setBookingService(null)}
          service={bookingService}
        />
      )}
    </main>
  );
}
