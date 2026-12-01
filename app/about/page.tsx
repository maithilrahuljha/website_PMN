import type { Metadata } from "next";
import { EnrollButton } from "@/components/EnrollButton";
import { Reveal } from "@/components/Reveal";
import { AnimatedStat } from "@/components/AnimatedStat";
import { Chip } from "@/components/SectionHeading";
import { CardSpotlight } from "@/components/CardSpotlight";
import { CO_FOUNDERS, FOUNDER, LADDER, STATS } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description:
    "Meet the founders and sailing officers behind Paramount Merchant Navy — 95% success rate, 1000+ cadets placed, and 8+ years of excellence in IMU-CET coaching.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-slate-50/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <Chip>About Us</Chip>
            <h1 className="mt-4 max-w-3xl text-3xl font-black tracking-tight text-navy sm:text-5xl">
              India&apos;s <span className="text-gold-gradient">No.1</span> Merchant Navy Community
            </h1>
            <p className="mt-4 max-w-2xl text-slate-600">
              We are here to help aspiring seafarers take their first confident steps towards a career at
              sea.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Ladder of command */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <Chip>Our Goal</Chip>
            <h2 className="accent-underline mt-4 text-3xl font-black tracking-tight text-navy sm:text-4xl">
              The Ladder of <span className="text-gold-gradient">Command</span>
            </h2>
            <p className="mt-3 text-slate-600">To see you reach the peak.</p>
          </Reveal>

          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {LADDER.map((rung, i) => (
              <Reveal key={rung.level} as="li" delay={i * 90} className="h-full">
                <CardSpotlight className="relative h-full rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-sm">
                <span className="text-xs font-black tracking-widest text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-base font-extrabold leading-snug text-ink">{rung.level}</h3>
                <p className="mt-1 text-sm font-semibold text-navy">{rung.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{rung.detail}</p>
                </CardSpotlight>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Mission + founder */}
      <section className="section-rule bg-slate-50/60">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[300px_1fr] lg:px-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={FOUNDER.image}
            alt={`${FOUNDER.name} — ${FOUNDER.role}`}
            className="mx-auto w-52 rounded-2xl object-cover sm:w-60 lg:w-full"
            loading="lazy"
          />
          <div>
            <Reveal>
              <Chip>Our Mission</Chip>
              <h2 className="accent-underline mt-4 text-3xl font-black tracking-tight text-navy sm:text-4xl">
                What We <span className="text-gold-gradient">Believe In</span>
              </h2>
            </Reveal>
            <blockquote className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              {FOUNDER.quote}
            </blockquote>
            <p className="mt-6 text-sm">
              <span className="font-extrabold text-ink">{FOUNDER.name}</span>
              <span className="text-slate-500"> — {FOUNDER.role}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy bg-pan text-white" aria-label="Track record">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-4 py-12 sm:px-6 lg:px-8">
          {STATS.slice(0, 3).map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className="text-center">
              <AnimatedStat value={s.value} label={s.label} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Co-founders */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <Chip>Leadership &amp; Mentorship</Chip>
            <h2 className="accent-underline mt-4 text-3xl font-black tracking-tight text-navy sm:text-4xl">
              Meet Our <span className="text-gold-gradient">Co-Founders</span>
            </h2>
          </Reveal>
          <p className="mt-3 max-w-2xl text-slate-600">
            Experienced sailing officers putting student growth, discipline, and ethics at the heart of
            everything we do.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {CO_FOUNDERS.map((person, i) => (
              <Reveal key={person.name} delay={i * 120}>
              <CardSpotlight className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-sm">
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={person.image}
                    alt={person.name}
                    className="h-20 w-20 rounded-xl object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gold">
                      {person.experience}
                    </p>
                    <h3 className="text-base font-extrabold text-ink">{person.name}</h3>
                    <p className="text-xs font-semibold text-slate-500">{person.role}</p>
                  </div>
                </div>
                <blockquote className="mt-4 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600">
                  &ldquo;{person.quote}&rdquo;
                </blockquote>
              </CardSpotlight>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-50 p-6">
            <p className="text-sm font-semibold text-navy">
              Your Dream. Our Guidance. Your Journey to the Sea.
            </p>
            <EnrollButton label="Book Free Counseling" href="/contact" />
          </div>
        </div>
      </section>
    </>
  );
}
