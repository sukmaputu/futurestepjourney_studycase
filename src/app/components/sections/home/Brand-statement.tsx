"use client";

import { motion, useReducedMotion } from "motion/react";

export default function BrandStatement() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-white px-6 py-28 sm:py-36">
      <motion.div
        initial={
          shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{
          once: false,
          amount: 0.5,
        }}
        transition={{
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mx-auto max-w-6xl text-center">
        {/* Label */}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-8 block text-xs font-bold uppercase tracking-[0.3em] text-[#2563EB] sm:text-sm">
          The First Step Journey
        </motion.span>

        {/* Main Statement */}
        <h2 className="text-3xl font-medium leading-[1.35] tracking-tight text-[#102B69] sm:text-4xl md:text-5xl lg:text-[56px]">
          Building your future takes more than just ambition. It takes{" "}
          <span className="font-bold text-[#2563EB]">
            the right guidance, preparation, and confidence
          </span>{" "}
          to turn your potential into real opportunities.
        </h2>

        {/* Bottom Accent */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: 64, opacity: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{
            duration: 0.8,
            delay: 0.3,
            ease: "easeOut",
          }}
          className="mx-auto mt-10 h-1 rounded-full bg-[#F5C542]"
        />

        <p className="mt-5 text-xs font-bold tracking-[0.2em] text-[#64748B]">
          #FIRSTSTEPMATTERS
        </p>
      </motion.div>
    </section>
  );
}
