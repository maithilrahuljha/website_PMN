import { CHECKOUT_URL } from "@/lib/site";

/**
 * Course purchase CTA. Every purchase action on the site redirects to the
 * client's existing payment gateway (Razorpay) — no payment flow is built here.
 * `variant="gold"` uses the live site's gold-gradient button style.
 */
export function EnrollButton({
  label = "Enroll Now",
  variant = "navy",
  className = "",
}: {
  label?: string;
  variant?: "navy" | "gold";
  className?: string;
}) {
  const variantClass =
    variant === "gold"
      ? "gold-gradient text-gray-900 hover:shadow-xl hover:shadow-gold/30"
      : "bg-navy text-white hover:bg-navy-800";
  return (
    <a
      href={CHECKOUT_URL}
      className={`btn-shimmer inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition ${variantClass} ${className}`}
    >
      {label}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}
