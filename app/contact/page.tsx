import type { Metadata } from "next";
import {
  ADDRESS,
  EMAIL,
  HOURS,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_URL,
} from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { Chip } from "@/components/SectionHeading";
import { CardSpotlight } from "@/components/CardSpotlight";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  description:
    "Speak with a Paramount maritime counselor — admissions helpline, WhatsApp desk, email, Jaipur campus address, and a free 1-on-1 counseling request.",
};

const CHANNELS = [
  {
    label: "Admission Helpline",
    value: PHONE_DISPLAY,
    href: PHONE_HREF,
    external: false,
  },
  {
    label: "WhatsApp Desk",
    value: "Chat Instantly on WhatsApp",
    href: WHATSAPP_URL,
    external: true,
  },
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    external: false,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <Chip>Get in Touch</Chip>
            <h1 className="mt-4 max-w-3xl text-3xl font-black tracking-tight text-navy sm:text-5xl">
              Speak With a <span className="text-gold-gradient">Maritime Counselor</span>
            </h1>
            <p className="mt-4 max-w-2xl text-slate-600">
              Have questions about IMU-CET, DNS company sponsorships, or DG Shipping eyesight &amp; medical
              norms? Reach out directly to our maritime counselors.
            </p>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Direct channels */}
          <div>
            <h2 className="text-xl font-extrabold text-ink">Direct Channels</h2>
            <p className="mt-1 text-sm text-slate-600">
              Get verified guidance on eligibility, batch schedules, and shipping company sponsorship
              requirements.
            </p>

            <ul className="mt-6 space-y-4">
              {CHANNELS.map((channel, i) => (
                <Reveal key={channel.label} as="li" delay={i * 80}>
                <CardSpotlight className="rounded-xl border border-slate-200 p-5 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gold">
                    {channel.label}
                  </p>
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="mt-1 block break-words text-base font-bold text-navy hover:text-gold"
                  >
                    {channel.value}
                  </a>
                </CardSpotlight>
                </Reveal>
              ))}
              <Reveal as="li" delay={CHANNELS.length * 80}>
                <CardSpotlight className="rounded-xl border border-slate-200 p-5">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gold">Main Campus</p>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-navy">{ADDRESS}</p>
                </CardSpotlight>
              </Reveal>
              <Reveal as="li" delay={(CHANNELS.length + 1) * 80}>
                <CardSpotlight className="rounded-xl border border-slate-200 p-5">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gold">
                    Counseling Hours
                  </p>
                  <p className="mt-1 text-sm font-semibold text-navy">{HOURS}</p>
                </CardSpotlight>
              </Reveal>
            </ul>

            <p className="mt-5 rounded-lg bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-600">
              100% DG Shipping Compliant Guidance • Zero Agents
            </p>
          </div>

          {/* Form → WhatsApp handoff, nothing stored */}
          <Reveal delay={150} className="h-full">
          <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-ink">Book Your Free 1-on-1 Counseling Call</h2>
            <p className="mt-1 text-sm text-slate-600">
              Fill in your details and continue on WhatsApp — our admissions desk replies within 15
              minutes during counseling hours.
            </p>
            <p className="mt-2 text-xs text-slate-400">
              🔒 Your details open directly in WhatsApp and are never stored on this website.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
