"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/service" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() =>
      closeButtonRef.current?.focus(),
    );

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements =
        drawerRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        );
      const firstElement = focusableElements?.[0];
      const lastElement = focusableElements?.[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", handleKeyDown);
      if (window.matchMedia("(max-width: 767px)").matches) {
        menuButton?.focus();
      }
    };
  }, [isOpen]);

  useEffect(() => {
    const desktopViewport = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    desktopViewport.addEventListener("change", closeOnDesktop);
    return () =>
      desktopViewport.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102B69] transition-transform duration-300 group-hover:rotate-[-6deg]">
            <span className="text-lg font-extrabold tracking-tight text-[#F5C542]">
              FS
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-lg font-extrabold leading-tight tracking-tight text-[#102B69]">
              FirstStep
            </span>
            <span className="text-[9px] font-bold tracking-[0.2em] text-[#64748B]">
              YOUR CAREER JOURNEY
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative py-2 text-sm font-semibold text-slate-600 transition-colors duration-200 hover:text-[#2563EB]">
              {link.name}

              <span className="absolute bottom-0 left-0 h-0.5 w-0 rounded-full bg-[#F5C542] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Link
            href="/service"
            className="group inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-md shadow-blue-200/50 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#102B69] hover:shadow-lg">
            Get Started
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-drawer"
          className="rounded-xl p-2 text-[#102B69] transition-colors hover:bg-[#EAF1FF] md:hidden">
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>
      </header>

      <button
        aria-label="Close mobile navigation"
        className={`fixed inset-0 z-[60] bg-slate-950/45 transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        disabled={!isOpen}
        onClick={() => setIsOpen(false)}
        tabIndex={isOpen ? 0 : -1}
        type="button"
      />

      <aside
        ref={drawerRef}
        id="mobile-navigation-drawer"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        aria-modal="true"
        className={`fixed inset-y-0 right-0 z-[70] flex h-dvh w-80 max-w-[85vw] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out will-change-transform md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        inert={!isOpen}
        role="dialog">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5">
          <Link
            href="/"
            className="group flex items-center gap-3"
            onClick={() => setIsOpen(false)}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#102B69]">
              <span className="text-sm font-extrabold tracking-tight text-[#F5C542]">
                FS
              </span>
            </div>
            <span className="text-base font-extrabold tracking-tight text-[#102B69]">
              FirstStep
            </span>
          </Link>
          <button
            ref={closeButtonRef}
            aria-label="Close mobile navigation"
            className="rounded-xl p-2 text-[#102B69] transition-colors hover:bg-[#EAF1FF]"
            onClick={() => setIsOpen(false)}
            type="button">
            <X size={22} />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 space-y-2 overflow-y-auto p-5">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-[#EAF1FF] hover:text-[#2563EB]">
              {link.name}
            </Link>
          ))}

          <Link
            href="/service"
            onClick={() => setIsOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#102B69]">
            Get Started
            <ArrowUpRight size={17} />
          </Link>
        </nav>

        <div className="border-t border-slate-100 px-6 py-4">
          <p className="text-center text-xs font-bold tracking-widest text-slate-400">
            #FIRSTSTEPMATTERS
          </p>
        </div>
      </aside>
    </>
  );
}
