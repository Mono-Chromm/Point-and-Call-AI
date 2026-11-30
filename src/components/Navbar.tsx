import React from "react";

interface NavbarProps {
  onNewReport: () => void;
}

export function Navbar({ onNewReport }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#D8E3D6] bg-[#F6F8F5]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:h-16 sm:px-6">
        <a
          href="#inspect"
          className="font-display text-xl font-bold tracking-tight text-[#14231A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
        >
          Point&amp;Call
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#46594D]"
        >
          <a
            href="#inspect"
            className="hover:text-[#14231A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Inspect
          </a>
          <a
            href="#samples"
            className="hover:text-[#14231A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Sample Cases
          </a>
          <a
            href="#reports"
            className="hover:text-[#14231A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Recent Reports
          </a>
          <a
            href="#guide"
            className="hover:text-[#14231A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Triage Guide
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onNewReport}
            className="min-h-[40px] rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 cursor-pointer"
          >
            New Report
          </button>
        </div>
      </div>
    </header>
  );
}
