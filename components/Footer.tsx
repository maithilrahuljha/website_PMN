import Link from "next/link";
import {
  ADDRESS,
  CHECKOUT_URL,
  EMAIL,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_URL,
} from "@/lib/site";

const EXPLORE = [
  { label: "About Us", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Eligibility", href: "/eligibility" },
  { label: "Maritime Updates", href: "/updates" },
  { label: "Blogs & Insights", href: "/blogs" },
  { label: "Contact & Centers", href: "/contact" },
];

const PROGRAMS = [
  "DNS Sponsorship + IMU-CET Batch",
  "B.Sc. Nautical Science Entrance",
  "Marine Engineering (B.Tech / GME)",
  "GP Rating Pre-Sea (After 10th)",
  "Company Sponsorship Mastery Drill",
  "All-India IMU-CET CBT Test Series",
];

export function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/Logo.png" alt="" width={44} height={44} className="h-11 w-11 rounded-lg bg-white object-contain p-1" />
              <span className="leading-none">
                <span className="block text-xl font-black tracking-tight text-white">PARAMOUNT</span>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-gold">
                  Merchant Navy Institute
                </span>
              </span>
            </div>
            <p className="mb-5 text-sm leading-relaxed">
              India&apos;s top IMU-CET coaching institute providing comprehensive courses, computer-based mock
              test series, and personalized company sponsorship mentorship by Master Mariners.
            </p>
            <a
              href={CHECKOUT_URL}
              className="btn-shimmer inline-block rounded-full bg-gold px-5 py-2.5 text-xs font-bold text-navy transition hover:bg-gold-light"
            >
              Book Free Profile Consultation
            </a>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-black uppercase tracking-widest text-gold">Explore</h2>
            <ul className="space-y-2.5 text-sm">
              {EXPLORE.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-black uppercase tracking-widest text-gold">Our Programs</h2>
            <ul className="space-y-2.5 text-sm">
              {PROGRAMS.map((name) => (
                <li key={name}>
                  <Link href="/courses" className="transition hover:text-white">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-black uppercase tracking-widest text-gold">Admissions Desk</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={PHONE_HREF} className="transition hover:text-white">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  WhatsApp Admission Desk
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="break-all transition hover:text-white">
                  {EMAIL}
                </a>
              </li>
              <li className="leading-snug">{ADDRESS}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 Paramount Merchant Navy. All rights reserved.</p>
          <p className="flex items-center gap-3">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <span aria-hidden="true">•</span>
            <Link href="/terms" className="transition hover:text-white">
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
