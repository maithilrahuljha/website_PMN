import type { Metadata } from "next";
import { CourseCard } from "@/components/CourseCard";
import { EnrollButton } from "@/components/EnrollButton";
import { Chip } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { COURSE_DETAILS, PROGRAMS } from "@/lib/content";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Courses",
  alternates: { canonical: "/courses" },
  description:
    "DNS company sponsorship + IMU-CET, B.Sc. Nautical Science, Marine Engineering & GME, GP Rating pre-sea, sponsorship mastery drills, and all-India IMU-CET test series.",
};

const courseLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Merchant Navy Courses",
  itemListElement: COURSE_DETAILS.map((course, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Course",
      name: course.title,
      description: course.shortSummary,
      url: `${SITE_URL}/courses`,
      provider: { "@type": "EducationalOrganization", name: SITE_NAME, url: SITE_URL },
    },
  })),
};

export default function CoursesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseLd) }}
      />
      <section className="border-b border-slate-200 bg-slate-50/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <Chip>Maritime Training Programs</Chip>
            <h1 className="mt-4 max-w-2xl text-3xl font-black tracking-tight text-navy sm:text-5xl">
              Courses We <span className="text-gold-gradient">Offer</span>
            </h1>
            <p className="mt-4 max-w-2xl text-slate-600">
              From Class 10th GP Rating to Captain-level sponsorship preparation — every program is taught
              by serving and former merchant navy officers.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Program cards */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((program, i) => (
              <Reveal key={program.id} delay={(i % 3) * 90} className="h-full">
                <CourseCard program={program} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed tracks */}
      <section className="section-rule bg-slate-50/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="accent-underline inline-block text-2xl font-black tracking-tight text-navy sm:text-3xl">
              Detailed Program <span className="text-gold-gradient">Roadmaps</span>
            </h2>
          </Reveal>

          <div className="mt-8 space-y-6">
            {COURSE_DETAILS.map((course, i) => (
              <Reveal key={course.id} delay={(i % 2) * 100}>
              <article
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-slate-300 hover:shadow-sm sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="rounded-full bg-navy px-3 py-1 text-[10px] font-black uppercase tracking-widest text-gold">
                      {course.badge}
                    </span>
                    <h3 className="mt-3 text-xl font-extrabold text-ink sm:text-2xl">{course.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-gold">{course.targetRole}</p>
                  </div>
                  <EnrollButton />
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600">
                  {course.description}
                </p>

                <dl className="mt-5 grid gap-3 rounded-xl bg-slate-50 p-4 text-xs sm:grid-cols-3">
                  <div>
                    <dt className="font-bold text-ink">Duration</dt>
                    <dd className="mt-0.5 text-slate-600">{course.duration}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Eligibility</dt>
                    <dd className="mt-0.5 text-slate-600">{course.eligibility}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Mode</dt>
                    <dd className="mt-0.5 text-slate-600">{course.mode}</dd>
                  </div>
                </dl>

                <div className="mt-5 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">
                      Key Highlights
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-slate-700">
                      {course.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="mt-0.5 shrink-0 text-gold" aria-hidden="true">
                            <path d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="leading-snug">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">
                      Curriculum Snapshot
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-slate-700">
                      {course.curriculum.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="mt-0.5 shrink-0 text-gold" aria-hidden="true">
                            <path d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="leading-snug">{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
