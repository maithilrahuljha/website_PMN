"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";

export function Header({ checkoutUrl }: { checkoutUrl: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Subtle elevation once the page scrolls under the sticky bar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? "border-slate-200 shadow-md shadow-slate-900/5" : "border-slate-200/80"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Paramount Merchant Navy home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/Logo.png" alt="" width={40} height={40} className="h-10 w-10 rounded-lg object-contain" />
          <span className="leading-none">
            <span className="block text-lg font-black tracking-tight text-navy">PARAMOUNT</span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-gold">
              Merchant Navy Institute
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  active ? "text-gold" : "text-navy hover:text-gold"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={checkoutUrl}
            className="btn-shimmer rounded-full bg-navy px-5 py-2 text-sm font-bold text-white transition hover:bg-navy-800"
          >
            Enroll Now
          </a>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-navy md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 md:hidden" aria-label="Mobile">
          <ul className="flex flex-col gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-navy hover:bg-slate-50"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={checkoutUrl}
                className="btn-shimmer mt-1 block rounded-full bg-navy px-5 py-2.5 text-center text-sm font-bold text-white"
                onClick={() => setOpen(false)}
              >
                Enroll Now
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
