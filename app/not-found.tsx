import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[50vh] items-center justify-center px-4 py-20 text-center">
      <div>
        <span className="inline-block rounded-full border border-gold/40 px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-gold">404</span>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-navy sm:text-4xl">
          This route is off the chart
        </h1>
        <p className="mt-3 text-slate-600">The page you are looking for does not exist.</p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-navy px-7 py-3 text-sm font-bold text-white transition hover:bg-navy-800"
        >
          Return to Homepage
        </Link>
      </div>
    </section>
  );
}
