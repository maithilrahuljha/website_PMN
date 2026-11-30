/** Site-wide constants. Public info only — no secrets ever live here. */

/** All course purchases redirect to the client's existing payment gateway. */
export const CHECKOUT_URL =
  "https://paramountmerchantnavy.akamai.net.in/new-courses/17-paramount-marine-echo-batch-imucet-2027-sponsorship";

export const PHONE_DISPLAY = "+91 98290 12345 / 46";
export const PHONE_HREF = "tel:+919829012345";
export const WHATSAPP_URL =
  "https://wa.me/919829012345?text=" +
  encodeURIComponent(
    "Hello Paramount, I want details for Merchant Navy IMU-CET coaching"
  );
export const EMAIL = "admissions@paramountmerchantnavy.com";
export const ADDRESS =
  "Paramount Maritime House, Central Spine, Vidhyadhar Nagar, Jaipur, Rajasthan";
export const HOURS = "Monday – Sunday: 9:00 AM – 8:00 PM IST";
export const SITE_NAME = "Paramount Merchant Navy";
export const SITE_URL = "https://paramountmerchantnavy.com";

export const NAV = [
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Eligibility", href: "/eligibility" },
  { label: "Updates", href: "/updates" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
] as const;
