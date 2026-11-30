import type { Program } from "@/lib/content";
import { EnrollButton } from "./EnrollButton";
import { CardSpotlight } from "./CardSpotlight";

export function CourseCard({ program }: { program: Program }) {
  return (
    <CardSpotlight className="h-full rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md">
      <article className="flex h-full flex-col p-6">
      <span className="mb-3 w-fit rounded-full bg-navy px-3 py-1 text-[10px] font-black uppercase tracking-widest text-gold">
        {program.badge}
      </span>
      <h3 className="text-lg font-extrabold leading-snug text-ink">{program.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{program.subtitle}</p>

      <dl className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs">
        <div className="flex gap-2">
          <dt className="font-bold text-ink">Duration:</dt>
          <dd className="text-slate-600">{program.duration}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-bold text-ink">Eligibility:</dt>
          <dd className="text-slate-600">{program.eligibility}</dd>
        </div>
      </dl>

      <ul className="mt-4 flex-1 space-y-2 text-sm text-slate-700">
        {program.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="mt-0.5 shrink-0 text-gold" aria-hidden="true">
              <path d="M5 13l4 4L19 7" />
            </svg>
            <span className="leading-snug">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <EnrollButton className="w-full" />
      </div>
      </article>
    </CardSpotlight>
  );
}
