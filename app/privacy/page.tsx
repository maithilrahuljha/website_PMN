import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL, PHONE_DISPLAY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
  description:
    "How Paramount Merchant Navy handles your personal information, in line with India's Digital Personal Data Protection Act, 2023.",
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <span className="inline-block rounded-full border border-gold/40 px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-gold">Legal</span>
      <h1 className="mt-2 text-3xl font-black tracking-tight text-navy sm:text-4xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: November 2026</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="mb-2 text-base font-extrabold text-ink">
            1. What this website collects
          </h2>
          <p>
            This website is an informational site. <strong>It does not collect, transmit, or store any
            personal data.</strong> The counseling form on our Contact page composes a WhatsApp message
            on your own device — your name, phone number, and other details go directly to our
            admissions desk through WhatsApp and are never sent to or retained by this website.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-extrabold text-ink">2. What we receive directly</h2>
          <p>
            When you call, email, or message us, we receive the information you choose to share (name,
            contact details, academic background, course interest) to respond to your inquiry and
            provide counseling. We use it only for that purpose.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-extrabold text-ink">3. Payments</h2>
          <p>
            Course purchases are completed on our existing course platform, which handles payment
            processing (Razorpay). This website never sees or stores your payment card details.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-extrabold text-ink">4. Cookies &amp; analytics</h2>
          <p>
            This website sets no advertising or tracking cookies and embeds no third-party analytics
            or advertising scripts.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-extrabold text-ink">5. Your rights (DPDP Act, 2023)</h2>
          <p>
            Under India&apos;s Digital Personal Data Protection Act, 2023 you may ask us what personal
            data we hold about you, correct it, or request its deletion. Write to us at{" "}
            <a href={`mailto:${EMAIL}`} className="font-bold text-navy underline">
              {EMAIL}
            </a>{" "}
            or call{" "}
            <a href="tel:+919829012345" className="font-bold text-navy underline">
              {PHONE_DISPLAY}
            </a>{" "}
            and we will respond within a reasonable time.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-extrabold text-ink">6. Contact</h2>
          <p>
            Paramount Maritime House, Central Spine, Vidhyadhar Nagar, Jaipur, Rajasthan. For any
            privacy question, contact the admissions desk using the details above.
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
