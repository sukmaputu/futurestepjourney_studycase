import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | First Step Journey",
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="relative flex min-h-[calc(100svh-10rem)] items-center justify-center overflow-hidden bg-[#F8FAFC] px-6 py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-[#F5C542]/20 blur-[110px]"
      />

      <div className="relative mx-auto max-w-2xl text-center">
        <p className="text-8xl font-extrabold tracking-tight text-[#2563EB] sm:text-9xl">
          404
        </p>
        <h1
          className="mt-4 text-3xl font-extrabold tracking-tight text-[#102B69] sm:text-4xl"
          id="not-found-title">
          This page took a wrong turn.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
          We couldn&apos;t find the page you were looking for. It may have moved
          or the address may be incorrect.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#102B69]"
            href="/">
            <ArrowLeft size={17} />
            Back to home
          </Link>
          <Link
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-[#102B69] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
            href="/service">
            Explore services
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
