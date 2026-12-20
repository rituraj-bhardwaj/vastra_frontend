import { useState } from "react";

const NAV_LINKS = [
  { href: "#live-preview", label: "Virtual Try-On" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#all-features", label: "Features" },
  { href: "#privacy-tech", label: "Technology" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950 text-white transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path
                d="M5 5l7 14 7-14"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M9 5h6" strokeLinecap="round" />
            </svg>
          </div>

          <div>
            <span className="block font-serif text-2xl font-semibold leading-none tracking-tight text-neutral-950">
              Vestra
            </span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
              Digital Trial Room
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-2 text-[13px] font-medium tracking-wide text-neutral-600 transition-colors duration-300 hover:text-neutral-950 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-neutral-950 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <span className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-neutral-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            AI Fashion Experience
          </span>

          <a
            href="#live-preview"
            className="group flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-neutral-800 hover:shadow-lg active:scale-95"
          >
            Try It Now
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-900 transition-colors hover:bg-neutral-100 lg:hidden"
        >
          {mobileOpen ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-5 pb-6 pt-5 shadow-xl lg:hidden">
          <nav className="flex flex-col">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-neutral-100 py-4 text-sm font-medium text-neutral-700 transition-colors hover:text-black"
              >
                <span>{link.label}</span>
                <span className="text-xs text-neutral-400">0{index + 1}</span>
              </a>
            ))}
          </nav>

          <a
            href="#live-preview"
            onClick={() => setMobileOpen(false)}
            className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-neutral-950 px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-neutral-800"
          >
            Experience Virtual Try-On
            <span>→</span>
          </a>

          <p className="mt-5 text-center text-[10px] uppercase tracking-[0.2em] text-neutral-400">
            Discover your style · Vestra
          </p>
        </div>
      )}
    </header>
  );
}
