import Link from "next/link";

type Props = {
  title: string;
  subtitle: string;
  quote: string;
  author: string;
  eta: string;
};

/** Shared template for the three not-yet-launched sections (blogs, updates, eligibility). */
export function ComingSoon({ title, subtitle, quote, author, eta }: Props) {
  return (
    <section className="flex items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-[11px] font-black uppercase tracking-widest text-slate-500">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" aria-hidden="true" />
          Currently Charting This Course
        </span>

        <h1 className="mt-6 text-4xl font-black tracking-tight text-navy sm:text-5xl">{title}</h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">{subtitle}</p>

        <figure className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-left sm:p-8">
          <figcaption className="text-[10px] font-black uppercase tracking-widest text-gold">
            Maritime Wisdom
          </figcaption>
          <blockquote className="mt-3 text-lg font-bold leading-snug text-navy sm:text-xl">
            &ldquo;{quote}&rdquo;
          </blockquote>
          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-xs font-semibold text-slate-500">
            <span>— {author}</span>
            <span className="text-emerald-600">Launching Soon</span>
          </div>
        </figure>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-full bg-navy px-7 py-3 text-sm font-bold text-white transition hover:bg-navy-800"
          >
            Return to Homepage
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-slate-300 px-7 py-3 text-sm font-bold text-navy transition hover:bg-slate-50"
          >
            Contact Admissions Desk
          </Link>
        </div>

        <p className="mt-6 text-xs text-slate-400">{eta}</p>
      </div>
    </section>
  );
}
