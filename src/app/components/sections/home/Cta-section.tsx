"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function CTASection() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.3 });

  return (
    <section ref={sectionRef} className="bg-white px-6 py-20 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={
            shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
          }
          animate={
            shouldReduceMotion || isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 40 }
          }
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative overflow-hidden rounded-[32px] border border-[#102B69]/30 bg-[#102B69] px-6 py-20 text-center sm:px-12 sm:py-24 lg:px-24">
          {/* Background Decoration */}
          <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#2563EB]/30 blur-[100px]" />

          <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-[#F5C542]/10 blur-[110px]" />

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-4xl">
            {/* Heading */}
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your Next Chapter Starts With{" "}
              <span className="text-[#F5C542]">One Step.</span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-7 max-w-3xl text-sm leading-7 text-blue-100/80 sm:text-lg sm:leading-8">
              Your dream career doesn&apos;t happen overnight. Start building
              your future with the right guidance, professional preparation, and
              support from First Step Journey.
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/service"
                className="group inline-flex items-center gap-3 rounded-full bg-[#F5C542] px-8 py-4 text-sm font-bold text-[#102B69] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-black/10">
                Start Your Journey
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#F5C542] hover:text-[#F5C542]">
                Talk to Us
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
