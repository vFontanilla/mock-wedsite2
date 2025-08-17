"use client";

import { Instagram } from "lucide-react";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#events", label: "Our Events" },
  { href: "#party", label: "Wedding Party" },
  { href: "#story", label: "Our Story" },
  { href: "#photos", label: "Photos" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-black">
      <div className="shadow-lg shadow-black/10">
        {/* <div className="mx-auto max-w-7xl flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8 md:py-6"> */}
        <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8 md:py-6 md:px-0 md:gap-16">
          {/* Left: Logo */}
          <a
            href="#home"
            className={`text-xl font-extrabold tracking-tight text-white/95 hover:text-white sm:text-2xl focus:outline-none focus:ring-2 focus:ring-white/50 rounded-lg px-1`}
          >
            John & Dowy
          </a>

          {/* Center: Nav */}
          <nav className="hidden md:flex">
            <ul className="flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`text-white/80 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white/40 rounded-lg px-1 py-0.5`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-4">
            {/* Instagram icon button */}
            <a
              href="#instagram"
              aria-label="Instagram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40 transition"
            >
              <Instagram className="h-5 w-5" />
            </a>

            {/* Divider (only show on md+ when nav is visible) */}
            <div className="hidden h-6 w-px bg-white/20 md:block" />

            {/* CTA */}
            <a
              href="#rsvp"
              className={`rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 shadow-sm hover:bg-white/15 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/40 transition`}
            >
              RSVP
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
