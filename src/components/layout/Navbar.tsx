"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3 text-white">
          <div className="h-9 w-9 rounded-2xl bg-[#FFC801]" />
          <span className="font-mono text-lg font-semibold uppercase tracking-[0.35em]">
            Armory
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-white/80 md:flex">
          <Link href="#features" className="transition hover:text-white">
            Features
          </Link>
          <Link href="#pricing" className="transition hover:text-white">
            Pricing
          </Link>
          <Link href="#trust" className="transition hover:text-white">
            Trust
          </Link>
          <Link href="#contact" className="transition hover:text-white">
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="#contact"
            className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Book demo
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/90 transition hover:bg-white/10 md:hidden"
        >
          {isOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="M3 6h18" />
              <path d="M3 12h18" />
              <path d="M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-white/10 bg-slate-950/95 px-6 py-4 backdrop-blur-xl">
          <nav className="flex flex-col gap-3 text-sm text-white/80">
            <Link href="#features" className="rounded-3xl px-4 py-3 transition hover:bg-white/10">
              Features
            </Link>
            <Link href="#pricing" className="rounded-3xl px-4 py-3 transition hover:bg-white/10">
              Pricing
            </Link>
            <Link href="#trust" className="rounded-3xl px-4 py-3 transition hover:bg-white/10">
              Trust
            </Link>
            <Link href="#contact" className="rounded-3xl px-4 py-3 transition hover:bg-white/10">
              Contact
            </Link>
          </nav>
          <Link
            href="#contact"
            className="mt-4 block rounded-full bg-white px-4 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
          >
            Book demo
          </Link>
        </div>
      )}
    </header>
  );
}
