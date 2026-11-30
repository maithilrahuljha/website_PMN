import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — IMU-CET Coaching & Merchant Navy Courses`,
    short_name: SITE_NAME,
    description:
      "India's most trusted coaching for IMU-CET with a 95% first-attempt success rate. DNS sponsorship, B.Sc. Nautical Science, Marine Engineering & GP Rating preparation.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0e2442",
    icons: [
      { src: "/app-icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/app-icon.png", sizes: "1024x1024", type: "image/png", purpose: "maskable" },
    ],
  };
}
