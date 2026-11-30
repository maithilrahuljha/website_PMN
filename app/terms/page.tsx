import type { Metadata } from "next";
import Link from "next/link";
import { CHECKOUT_URL, EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
  description: "Terms of use for the Paramount Merchant Navy website and course enrollment.",
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <span className="inline-block rounded-full border border-gold/40 px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-gold">Legal</span>
      <h1 className="mt-2 text-3xl font-black tracking-tight text-navy sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: November 2026</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="mb-2 text-base font-extrabold text-ink">1. Using this website</h2>
          <p>
            This site provides information about Paramount Merchant Navy&apos;s courses and coaching
            programs. By using it you agree not to misuse the site, attempt unauthorized access, or
            use its content for unlawful purposes.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-extrabold text-ink">2. Course enrollment &amp; payments</h2>
          <p>
            All course purchases are completed on our course platform. Prices, offers, installment
            options, and refund terms are governed by the terms shown at checkout on that platform. In
            case of conflict between this website&apos;s information and the course platform, the course
            platform prevails.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-extrabold text-ink">3. Outcomes &amp; disclosures</h2>
          <p>
            Success rates, placement figures, and testimonials describe past cohorts. Results vary by
            individual effort, eligibility, and company requirements; they do not guarantee admission,
            sponsorship, or employment. Eligibility criteria follow DG Shipping and IMU norms, which
            may change.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-extrabold text-ink">4. Intellectual property</h2>
          <p>
            Course material, videos, logos, and text on this site belong to Paramount Merchant Navy or
            its licensors and may not be reproduced without permission.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-extrabold text-ink">5. Liability</h2>
          <p>
            To the extent permitted by law, the site is provided &ldquo;as is&rdquo; without warranties
            of any kind, and we are not liable for indirect or consequential losses arising from use of
            this site.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-extrabold text-ink">6. Contact</h2>
          <p>
            Questions about these terms:{" "}
            <a href={`mailto:${EMAIL}`} className="font-bold text-navy underline">
              {EMAIL}
            </a>
            . Course purchases:{" "}
            <a href={CHECKOUT_URL} className="font-bold text-navy underline">
              course platform
            </a>
            .
          </p>
        </section>
      </div>

      <p className="mt-10">
        <Link
          href="/"
          className="rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white transition hover:bg-navy-800"
        >
          Return to Homepage
        </Link>
      </p>
    </section>
  );
}
