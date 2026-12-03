"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Compass,
  FileUser,
  BriefcaseBusiness,
  ArrowUpRight,
} from "lucide-react";

const challenges = [
  {
    title: "Find Your Direction?",
    description:
      "Discover your strengths and interests to find a career path that suits you.",
    icon: Compass,
    label: "Career Discovery",
  },
  {
    title: "Build Your Profile?",
    description: "Build a standout CV, LinkedIn profile, and personal brand.",
    icon: FileUser,
    label: "Personal Branding",
  },
  {
    title: "Ready for the Real World?",
    description:
      "Build confidence for interviews, workplace challenges, and new opportunities.",
    icon: BriefcaseBusiness,
    label: "Career Preparation",
  },
];

export default function CareerChallenges() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[calc(100svh-81px)] items-center overflow-hidden bg-[#102B69] px-4 py-3 sm:px-6 sm:py-8 lg:px-8 lg:py-12">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#2563EB]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#F5C542]/10 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={
            shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto mb-5 max-w-4xl text-center sm:mb-8">
          <h2 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            The Key to Unlocking Your{" "}
            <span className="text-[#F5C542]">Career Potential</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-blue-100/75 sm:mt-4 sm:text-base sm:leading-7">
            Starting a career can be challenging. Discover what it takes to
            stand out, build confidence, and prepare for your future.
          </p>
        </motion.div>

        {/* Challenge Cards */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-5">
          {challenges.map((challenge, index) => {
            const Icon = challenge.icon;

            return (
              <motion.div
                key={challenge.title}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 50 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 0.7,
                  delay: shouldReduceMotion ? 0 : index * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={shouldReduceMotion ? {} : { y: -10 }}
                className="group relative flex min-h-[132px] items-center overflow-hidden rounded-2xl border border-white/10 bg-[#0B214F]/70 p-3 text-left backdrop-blur-sm transition-colors duration-300 hover:border-[#F5C542]/50 hover:bg-[#0B214F] md:min-h-[240px] md:flex-col md:rounded-3xl md:p-6 md:text-center">
                {/* Icon */}
                <div className="mr-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/10 transition-all duration-500 group-hover:scale-110 group-hover:border-[#F5C542]/40 group-hover:bg-[#F5C542]/10 md:mb-5 md:mr-0 md:h-16 md:w-16 md:rounded-2xl">
                  <Icon
                    size={24}
                    strokeWidth={1.7}
                    className="text-[#F5C542] transition-colors duration-300 group-hover:text-[#F5C542] md:size-[34px]"
                  />
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1 md:flex md:flex-1 md:flex-col md:items-center">
                  <span className="mb-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#60A5FA] md:mb-2 md:text-[10px] md:tracking-[0.2em]">
                    {challenge.label}
                  </span>

                  <h3 className="mb-1 text-lg font-bold tracking-tight text-white md:mb-3 md:text-xl">
                    {challenge.title}
                  </h3>

                  <p className="text-xs leading-5 text-blue-100/70 sm:text-sm md:max-w-sm md:leading-6">
                    {challenge.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
