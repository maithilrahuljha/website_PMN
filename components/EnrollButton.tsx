import { CHECKOUT_URL } from "@/lib/site";

/**
 * Course purchase CTA. Every purchase action on the site redirects to the
 * client's existing payment gateway (Razorpay) — no payment flow is built here.
 */
export function EnrollButton({
  label = "Enroll Now",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={CHECKOUT_URL}
      className={`btn-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-800 ${className}`}
    >
      {label}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}
