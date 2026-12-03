"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const slides = [
  {
    number: "01",
    label: "CAREER MENTORING",
    featureTitle: "Career Mentoring",
    featureSubtitle: "Find your direction",
    title: "Your Future Starts With One Step.",
    description:
      "Discover your potential, build your confidence, and take the first step toward your dream career.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902",
    cta: "Explore Services",
    href: "/services",
  },
  {
    number: "02",
    label: "CV & LINKEDIN REVIEW",
    featureTitle: "CV & LinkedIn Review",
    featureSubtitle: "Build your profile",
    title: "Make Your Profile Stand Out.",
    description:
      "Get expert feedback on your CV and LinkedIn profile to present your strengths with confidence.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    cta: "Review Your Profile",
    href: "/services",
  },
  {
    number: "03",
    label: "CAREER PREPARATION",
    featureTitle: "Career Preparation",
    featureSubtitle: "Prepare for success",
    title: "Be Ready for Your Next Opportunity.",
    description:
      "Build your professional profile, improve your skills, and prepare for the working world.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    cta: "Start Preparing",
    href: "/services",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full">
      {/* Main Hero */}
      <div className="group relative flex min-h-[calc(100svh-5rem)] flex-col overflow-hidden bg-[#102B69]">
        {/* Background Images */}
        {slides.map((slide, index) => (
          <div
            key={slide.label}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              active === index ? "opacity-100" : "opacity-0"
            }`}>
            <Image
              alt=""
              className="object-cover object-center"
              fill
              loading={index === active ? "eager" : "lazy"}
              sizes="100vw"
              src={`${slide.image}?auto=format&fit=crop&w=2000&q=85`}
              unoptimized
            />
          </div>
        ))}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071A42]/95 via-[#102B69]/70 to-[#102B69]/20" />

        {/* Decorative Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#071A42]/60 via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-10 grid w-full flex-1 items-center gap-8 px-5 py-10 sm:gap-10 sm:px-10 sm:py-12 lg:grid-cols-[1fr_1fr] lg:gap-12 lg:px-16 lg:py-14">
          {/* Left Content */}
          <div className="max-w-xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#F5C542]" />
              <span className="text-xs font-bold tracking-[0.15em] text-white">
                {slides[active].label}
              </span>
            </div>

            <div key={active}>
              <h1 className="max-w-lg text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {slides[active].title}
              </h1>

              <p className="mt-6 max-w-md text-sm leading-7 text-blue-100 sm:text-base">
                {slides[active].description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href={slides[active].href}
                  className="group/btn inline-flex items-center gap-3 rounded-full bg-[#F5C542] px-7 py-4 text-sm font-bold text-[#102B69] transition-all duration-300 hover:-translate-y-1 hover:bg-white">
                  {slides[active].cta}
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                  />
                </Link>

                <Link
                  href="/about"
                  className="text-sm font-semibold text-white transition-colors hover:text-[#F5C542]">
                  Discover FSJ
                </Link>
              </div>
            </div>
          </div>

          {/* Right Cards */}
          <div className="flex items-end justify-center gap-3 lg:justify-end lg:gap-4">
            {slides.map((slide, index) => (
              <button
                key={slide.number}
                onClick={() => setActive(index)}
                className={`group/card relative min-w-0 flex-1 overflow-hidden rounded-2xl text-left transition-all duration-500 ${
                  active === index
                    ? "h-[154px] -translate-y-2 border-2 border-[#F5C542] sm:h-[200px] lg:h-[230px] lg:-translate-y-4"
                    : "h-[134px] border border-white/30 opacity-75 hover:-translate-y-1 hover:opacity-100 sm:h-[170px] lg:h-[190px] lg:hover:-translate-y-2"
                }`}>
                <div className="absolute inset-0 transition-transform duration-700 group-hover/card:scale-110">
                  <Image
                    alt=""
                    className="object-cover object-center"
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 33vw, 25vw"
                    src={`${slide.image}?auto=format&fit=crop&w=500&q=80`}
                    unoptimized
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#071A42] via-[#071A42]/20 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-4">
                  <span className="text-xs font-bold text-[#F5C542]">
                    {slide.number}
                  </span>

                  <h3 className="mt-1.5 text-xs font-bold leading-tight text-white sm:mt-2 sm:text-base">
                    {slide.featureTitle}
                  </h3>

                  <p className="mt-1 hidden text-xs text-blue-100 sm:block">
                    {slide.featureSubtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="relative z-20 mt-auto flex w-full justify-center pb-5 sm:pb-7 lg:pb-8">
          <div
            role="group"
            aria-label="Hero slides"
            className="flex items-center justify-center gap-1.5 sm:gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.number}
                onClick={() => setActive(index)}
                aria-label={`Go to slide ${index + 1}: ${slide.featureTitle}`}
                aria-current={active === index ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active === index
                    ? "w-6 bg-[#F5C542] sm:w-10"
                    : "w-2 bg-white/40 hover:bg-white sm:w-4"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
