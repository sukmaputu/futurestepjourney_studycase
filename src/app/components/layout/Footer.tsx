import Link from "next/link";
import { ArrowUpRight, Camera, Mail, ArrowRight } from "lucide-react";

const exploreLinks = [
  { name: "Home", href: "/" },
  { name: "Our Services", href: "/service" },
  { name: "Contact", href: "/contact" },
];

const serviceLinks = [
  { name: "Career Mentoring", href: "/service" },
  { name: "CV & LinkedIn Review", href: "/service" },
  { name: "Talent Assessment", href: "/service" },
  { name: "Career Preparation", href: "/service" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#102B69] text-white">
      {/* Yellow Accent */}
      <div className="absolute left-0 top-0 h-1 w-full bg-[#F5C542]" />

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#2563EB]/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-8 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5C542] transition-transform duration-300 group-hover:-rotate-6">
                <span className="text-xl font-extrabold text-[#102B69]">
                  FS
                </span>
              </div>

              <div>
                <h2 className="text-xl font-extrabold tracking-tight">
                  FirstStep
                </h2>
                <p className="text-[9px] font-bold tracking-[0.2em] text-blue-200">
                  YOUR CAREER JOURNEY
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-blue-100/75">
              Your future starts with one step. Discover your potential, build
              your confidence, and prepare for the career you&apos;ve always
              wanted.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/firststep_journey/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#102B69]">
                <Camera size={18} />
              </a>

              <a
                href="mailto:firststepjourney12@gmail.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-[#F5C542] hover:bg-[#F5C542] hover:text-[#102B69]">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-[#F5C542]">
              Explore
            </h3>

            <ul className="space-y-4">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-blue-100/75 transition-colors duration-200 hover:text-[#F5C542]">
                    <span className="h-1 w-1 rounded-full bg-[#F5C542] opacity-0 transition-opacity group-hover:opacity-100" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-[#F5C542]">
              Our Services
            </h3>

            <ul className="space-y-4">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-blue-100/75 transition-colors duration-200 hover:text-[#F5C542]">
                    <span className="h-1 w-1 rounded-full bg-[#F5C542] opacity-0 transition-opacity group-hover:opacity-100" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-[#F5C542]">
              Let&apos;s Connect
            </h3>

            <p className="mb-5 text-sm leading-7 text-blue-100/75">
              Have questions about your career journey? We&apos;d love to hear
              from you.
            </p>

            <a
              href="mailto:firststepjourney12@gmail.com"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#F5C542]">
              Get in Touch
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-bold text-white">
                Ready for your next step?
              </p>

              <Link
                href="/service"
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5C542] px-4 py-3 text-sm font-bold text-[#102B69] transition-all duration-300 hover:bg-white">
                Explore Services
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-16 border-t border-white/15 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-blue-100/60">
              &copy; 2026 First Step Journey. All rights reserved.
            </p>

            <p className="text-sm font-extrabold tracking-wide text-[#F5C542]">
              #FirstStepMatters
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
