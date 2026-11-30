import Link from "next/link";
import { CourseCard } from "@/components/CourseCard";
import { EnrollButton } from "@/components/EnrollButton";
import { FaqSection } from "@/components/FaqSection";
import {
  COMPANY_LOGOS,
  FAQS,
  FOUNDER,
  PREPARE_POINTS,
  PROGRAMS,
  STAR_CADETS,
  STATS,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:pb-24 lg:pt-20">
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-gold">
              India&apos;s most trusted coaching for IMU-CET
            </p>
            <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-6xl">
              Sail Towards
              <span className="mt-1 block text-slate-heading">Your Maritime Career</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Proven methodology, and an unmatched{" "}
              <strong className="font-bold text-navy">95% first-attempt success rate.</strong>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <EnrollButton />
              <Link
                href="/contact"
                className="rounded-full border border-slate-300 px-6 py-3 text-sm font-bold text-navy transition hover:border-navy hover:bg-slate-50"
              >
                Book Free Counseling
              </Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-slate-200 pt-6">
              {STATS.slice(0, 3).map((s) => (
                <div key={s.label}>
                  <dt className="text-2xl font-black text-navy">{s.value}</dt>
                  <dd className="mt-0.5 text-xs font-semibold text-slate-500">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute inset-x-6 bottom-0 top-10 rounded-3xl bg-slate-100" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Officer_Hero.png"
              alt="Merchant navy officer in uniform"
              className="relative mx-auto max-h-[460px] w-auto object-contain drop-shadow-xl"
              width={520}
              height={640}
            />
          </div>
        </div>
      </section>

      {/* Trust strip — quiet logo row */}
      <section className="section-rule bg-slate-50/60" aria-label="Shipping company partners">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="mb-5 text-center text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">
            Our cadets are sponsored by
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {COMPANY_LOGOS.map((logo) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={logo.alt}
                src={logo.src}
                alt={logo.alt}
                className="h-7 w-auto opacity-50 grayscale transition hover:opacity-90"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section-rule">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">Why Paramount</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-navy sm:text-4xl">
              We Prepare You For
            </h2>
            <p className="mt-3 text-slate-600">
              We don&apos;t just teach a syllabus. We shape future Captains &amp; Chief Engineers.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PREPARE_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-navy"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="shrink-0 text-gold" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" />
                </svg>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-navy text-white" aria-label="Track record">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-black text-gold sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-slate-300">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Star selections */}
      <section className="section-rule">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">Placement Results</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-navy sm:text-4xl">
                Our Star Selections
              </h2>
            </div>
            <p className="rounded-full border border-slate-200 px-4 py-1.5 text-xs font-bold text-slate-500">
              2025–2026 Placement &amp; Sponsorship Results
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STAR_CADETS.map((cadet) => (
              <figure key={cadet.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cadet.image}
                  alt={cadet.name}
                  className="h-48 w-full object-cover object-top"
                  loading="lazy"
                />
                <figcaption className="p-4">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gold">{cadet.sponsoredBy}</p>
                  <p className="mt-1 text-sm font-extrabold text-ink">{cadet.name}</p>
                  <p className="mt-1 text-xs text-slate-500">{cadet.program}</p>
                  <p className="mt-2 border-t border-slate-100 pt-2 text-xs font-semibold text-navy">
                    {cadet.placed}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Courses preview */}
      <section className="section-rule bg-slate-50/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">
                Maritime Training Programs
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-navy sm:text-4xl">
                Courses We Offer
              </h2>
            </div>
            <Link
              href="/courses"
              className="text-sm font-bold text-navy underline decoration-gold decoration-2 underline-offset-4 hover:text-gold"
            >
              View all courses →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.slice(0, 3).map((program) => (
              <CourseCard key={program.id} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* Founder philosophy */}
      <section className="section-rule">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[320px_1fr] lg:px-8 lg:py-24">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={FOUNDER.image}
            alt={`${FOUNDER.name} — ${FOUNDER.role}`}
            className="mx-auto w-56 rounded-2xl object-cover sm:w-64 lg:w-full"
            loading="lazy"
          />
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">Our Philosophy</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-navy sm:text-4xl">
              We Don&apos;t Just Teach a Syllabus
            </h2>
            <blockquote className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              {FOUNDER.quote}
            </blockquote>
            <p className="mt-6 text-sm">
              <span className="font-extrabold text-ink">{FOUNDER.name}</span>
              <span className="text-slate-500"> — {FOUNDER.role}</span>
            </p>
            <div className="mt-7">
              <EnrollButton label="Start Your Journey" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-rule bg-slate-50/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8 lg:py-24">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">Questions</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-navy sm:text-4xl">FAQs</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Everything you need to know about eligibility, sponsorship, medical standards, and batches —
              answered by our maritime counselors.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-full border border-slate-300 px-5 py-2.5 text-sm font-bold text-navy transition hover:border-navy hover:bg-white"
            >
              Still unsure? Talk to us →
            </Link>
          </div>
          <FaqSection faqs={FAQS} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-navy">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-14 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
            Ready to Begin Your Maritime Career?
          </h2>
          <p className="max-w-lg text-sm text-slate-300">
            Join the next batch of cadets trained by Master Mariners — with company sponsorship guidance
            from day one.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <EnrollButton label="Enroll Now" className="bg-gold text-navy hover:bg-gold-light" />
            <Link
              href="/contact"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Book Free Counseling
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
