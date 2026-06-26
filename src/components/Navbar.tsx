"use client";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#172B36]/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-[#FFC801]" />
          <span className="font-mono text-xl font-bold tracking-wider">
            ARMORY
          </span>
        </div>

        <nav className="hidden gap-10 md:flex">
          <a href="#features" className="hover:text-[#FFC801] transition">
            Features
          </a>

          <a href="#pricing" className="hover:text-[#FFC801] transition">
            Pricing
          </a>

          <a href="#cases" className="hover:text-[#FFC801] transition">
            Case Studies
          </a>

          <a href="#contact" className="hover:text-[#FFC801] transition">
            Contact
          </a>
        </nav>

        <button className="rounded-xl border border-[#FFC801] px-5 py-2 hover:bg-[#FFC801] hover:text-black transition">
          Launch
        </button>

        <button className="md:hidden text-3xl">
          ☰
        </button>

      </div>
    </header>
  );
}